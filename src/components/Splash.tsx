import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '../lib/useReducedMotion'

const RINGS = [34, 46, 58, 70]

/** Loading splash — contour rings draw themselves around the "AN" monogram, then fade. */
export function Splash() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && !reducedMotion && (
        <motion.div
          className="fixed inset-0 z-9999 flex items-center justify-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
          aria-hidden="true"
        >
          <div className="relative flex h-40 w-40 items-center justify-center">
            <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full">
              {RINGS.map((r, i) => (
                <motion.ellipse
                  key={r}
                  cx="80"
                  cy="80"
                  rx={r * 1.06}
                  ry={r * 0.94}
                  transform={`rotate(${i * 14} 80 80)`}
                  fill="none"
                  stroke={i === RINGS.length - 1 ? 'var(--sand)' : 'var(--accent)'}
                  strokeWidth={i === RINGS.length - 1 ? 1.6 : 1}
                  strokeOpacity={0.7 - i * 0.12}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeInOut' }}
                />
              ))}
            </svg>
            <div className="animate-splash flex h-16 w-16 items-center justify-center rounded-full bg-accent font-display text-[24px] font-bold text-on-accent">
              AN
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
