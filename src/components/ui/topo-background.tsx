import { useEffect, useRef } from 'react'

export interface TopoColors {
  /** Thin contour lines, RGB 0–1. */
  minor: [number, number, number]
  /** Every fifth "index" contour, RGB 0–1. */
  major: [number, number, number]
  minorAlpha: number
  majorAlpha: number
}

/**
 * Animated topographic contour map. A domain-warped fbm height field drifts slowly;
 * contour bands are drawn with screen-space anti-aliasing (fwidth), and the pointer
 * raises a soft hill so the lines bend around the visitor's cursor.
 * Output is premultiplied and transparent, so it sits on either theme's background.
 */
const fragmentSource = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
uniform vec2 pointer;
uniform float pointerStrength;
uniform vec3 minorColor;
uniform vec3 majorColor;
uniform float minorAlpha;
uniform float majorAlpha;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.y;
  float aspect = resolution.x / resolution.y;
  float t = time * 0.04;

  vec2 q = uv * 1.35;
  vec2 warp = vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3) - t));
  float h = fbm(q + 1.7 * warp + vec2(t * 0.6, -t * 0.3));

  vec2 p = pointer * vec2(aspect, 1.0);
  float d = distance(uv, p);
  h += pointerStrength * 0.16 * exp(-d * d * 10.0);

  float bands = h * 24.0;
  float aa = fwidth(bands) * 1.2;
  float minor = 1.0 - smoothstep(0.0, aa, abs(fract(bands + 0.5) - 0.5));
  float major = 1.0 - smoothstep(0.0, aa * 1.6, abs(fract(bands / 5.0 + 0.5) - 0.5) * 5.0);

  // Calmer behind the headline (left) and at the bottom edge.
  vec2 frag = gl_FragCoord.xy / resolution;
  float fade = mix(0.45, 1.0, smoothstep(0.1, 0.8, frag.x)) * smoothstep(0.0, 0.14, frag.y);

  vec3 col = mix(minorColor, majorColor, major);
  float a = max(minor * minorAlpha, major * majorAlpha) * fade;
  O = vec4(col * a, a);
}`

const vertexSource = `#version 300 es
in vec4 position;
void main() { gl_Position = position; }`

class TopoRenderer {
  private gl: WebGL2RenderingContext
  private canvas: HTMLCanvasElement
  private program: WebGLProgram | null = null
  private shaders: WebGLShader[] = []
  private buffer: WebGLBuffer | null = null
  private u: Record<string, WebGLUniformLocation | null> = {}

  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.canvas = canvas
    this.gl = gl
  }

  private compile(type: number, source: string) {
    const gl = this.gl
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('Topographic background unavailable:', gl.getShaderInfoLog(shader))
      gl.deleteShader(shader)
      return null
    }
    this.shaders.push(shader)
    return shader
  }

  init() {
    const gl = this.gl
    this.reset()
    const vs = this.compile(gl.VERTEX_SHADER, vertexSource)
    const fs = this.compile(gl.FRAGMENT_SHADER, fragmentSource)
    this.program = gl.createProgram()
    if (!vs || !fs || !this.program) return this.fail()
    gl.attachShader(this.program, vs)
    gl.attachShader(this.program, fs)
    gl.linkProgram(this.program)
    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.warn('Topographic background unavailable:', gl.getProgramInfoLog(this.program))
      return this.fail()
    }
    this.buffer = gl.createBuffer()
    if (!this.buffer) return this.fail()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(this.program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    for (const name of ['resolution', 'time', 'pointer', 'pointerStrength', 'minorColor', 'majorColor', 'minorAlpha', 'majorAlpha']) {
      this.u[name] = gl.getUniformLocation(this.program, name)
    }
    return true
  }

  private fail() {
    this.reset()
    return false
  }

  resize() {
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  render(elapsed: number, pointer: [number, number], strength: number, colors: TopoColors) {
    if (!this.program) return
    const gl = this.gl
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.useProgram(this.program)
    gl.uniform2f(this.u.resolution, this.canvas.width, this.canvas.height)
    gl.uniform1f(this.u.time, elapsed * 1e-3)
    gl.uniform2f(this.u.pointer, pointer[0], pointer[1])
    gl.uniform1f(this.u.pointerStrength, strength)
    gl.uniform3fv(this.u.minorColor, colors.minor)
    gl.uniform3fv(this.u.majorColor, colors.major)
    gl.uniform1f(this.u.minorAlpha, colors.minorAlpha)
    gl.uniform1f(this.u.majorAlpha, colors.majorAlpha)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  reset() {
    const gl = this.gl
    if (this.buffer) gl.deleteBuffer(this.buffer)
    if (this.program) gl.deleteProgram(this.program)
    for (const shader of this.shaders) gl.deleteShader(shader)
    this.buffer = null
    this.program = null
    this.shaders = []
    this.u = {}
  }
}

export function TopoBackground({ colors, className = '' }: { colors: TopoColors; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const colorsRef = useRef(colors)
  const redrawRef = useRef<() => void>(() => {})

  useEffect(() => {
    colorsRef.current = colors
    redrawRef.current() // Theme switches repaint immediately, even when paused.
  }, [colors])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', { antialias: false, depth: false, premultipliedAlpha: true })
    if (!gl) return // No WebGL2: the section keeps its plain background.

    const renderer = new TopoRenderer(canvas, gl)
    if (!renderer.init()) return
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPreference.matches
    let inView = typeof IntersectionObserver === 'undefined'
    let contextLost = false
    let frame = 0
    let previous: number | null = null
    let elapsed = 0
    // Pointer target (from events) and the eased value the shader actually sees.
    let target: [number, number] = [0.74, 0.58]
    const pointer: [number, number] = [0.74, 0.58]
    let targetStrength = 0.6
    let strength = 0.6

    const draw = () => renderer.render(elapsed, pointer, strength, colorsRef.current)
    redrawRef.current = () => { if (!contextLost) draw() }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      previous = null
    }
    const loop = (now: number) => {
      const dt = previous === null ? 16 : Math.min(64, now - previous)
      previous = now
      elapsed += dt
      const ease = 1 - Math.exp(-dt / 220)
      pointer[0] += (target[0] - pointer[0]) * ease
      pointer[1] += (target[1] - pointer[1]) * ease
      strength += (targetStrength - strength) * ease
      draw()
      frame = requestAnimationFrame(loop)
    }
    const sync = () => {
      stop()
      if (contextLost) return
      if (reducedMotion) draw() // a still map
      else if (inView && !document.hidden) frame = requestAnimationFrame(loop)
    }
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const scale = Math.min(2, Math.max(1, window.devicePixelRatio * 0.75))
      const w = Math.max(1, Math.round(width * scale))
      const h = Math.max(1, Math.round(height * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      if (!contextLost) {
        renderer.resize()
        draw()
      }
    }
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
      if (inside) target = [x, y]
      targetStrength = inside ? 1 : 0.6
    }
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      sync()
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      contextLost = true
      stop()
      renderer.reset()
    }
    const onContextRestored = () => {
      contextLost = !renderer.init()
      if (contextLost) return
      resize()
      sync()
    }

    const io = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting
          sync()
        })
      : null
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    io?.observe(canvas)
    ro?.observe(canvas)
    motionPreference.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)
    window.addEventListener('resize', resize)
    resize()
    sync()

    return () => {
      stop()
      redrawRef.current = () => {}
      io?.disconnect()
      ro?.disconnect()
      motionPreference.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      window.removeEventListener('resize', resize)
      renderer.reset()
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
