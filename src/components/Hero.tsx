import { ArrowRight, Download, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { TopoBackground, type TopoColors } from './ui/topo-background'
import { useTheme } from '../context/ThemeContext'
import { asset } from '../lib/asset'
import { profileStats } from '../data/profile'

const stats = [
  { n: profileStats.cgpa, label: 'CGPA / 4.0' },
  { n: String(profileStats.projectCount), label: 'Projects' },
  { n: String(profileStats.credentialCount), label: 'Credentials' },
]

// Contour colours per theme: forest-green lines with tan index contours on beige,
// sage lines with sand index contours on deep forest.
const TOPO: Record<'light' | 'dark', TopoColors> = {
  light: { minor: [0.184, 0.365, 0.247], major: [0.663, 0.502, 0.29], minorAlpha: 0.28, majorAlpha: 0.5 },
  dark: { minor: [0.639, 0.788, 0.561], major: [0.847, 0.757, 0.604], minorAlpha: 0.2, majorAlpha: 0.42 },
}

export function Hero() {
  const { theme } = useTheme()

  return (
    <section id="home" className="relative overflow-hidden py-16 lg:pt-24 lg:pb-[110px]">
      <TopoBackground colors={TOPO[theme]} className="pointer-events-none absolute inset-0 z-0 h-full w-full" />

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:px-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-16 lg:px-12">
        <Reveal className="relative z-1 flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-dim backdrop-blur-sm">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Final-year AI student · Multimedia University
          </span>
          <h1 className="mb-6 text-[2.5rem] font-bold leading-[1.05] text-balance md:text-[54px] lg:text-[clamp(46px,4.4vw,62px)]">
            Building <em className="font-semibold text-accent italic">intelligent software</em> from data,
            models &amp; <em className="font-semibold text-sand italic">real&#8209;world problems</em>.
          </h1>
          <p className="mb-9 max-w-[520px] text-lg leading-[1.7] text-dim">
            I'm a final-year AI student at Multimedia University building NLP and LLM-powered
            systems — from a production multilingual sentiment platform for Luhur Asia to a live
            agentic RAG service. Graduating March 2027 and looking for graduate AI/ML engineering or backend engineering roles.
          </p>
          <div className="mb-11 flex flex-wrap justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-[13px] text-sm font-bold text-on-accent transition-all hover:-translate-y-0.5 hover:bg-accent-2 hover:shadow-glow"
            >
              View Projects <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={asset('Abdalla_CV.pdf')}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-6 py-[13px] text-sm font-bold text-text backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
          <dl className="flex w-full min-w-0 max-w-[520px] justify-center divide-x divide-line-soft rounded-2xl border border-line-soft bg-card/70 py-4 backdrop-blur-sm lg:justify-start">
            {stats.map(s => (
              <div key={s.label} className="flex min-w-0 flex-1 flex-col items-center px-2 sm:px-4">
                <dt className="order-2 text-[10px] font-semibold uppercase tracking-[0.06em] text-dim sm:text-[11px] sm:tracking-[0.1em]">{s.label}</dt>
                <dd className="order-1 mb-1 font-display text-3xl font-bold leading-none text-accent">{s.n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="relative z-1 flex min-w-0 items-center justify-center">
          <figure className="relative">
            {/* offset outline frame */}
            <div className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-t-full rounded-b-[28px] border-2 border-sand/60" />
            <div className="relative h-[300px] w-[240px] overflow-hidden rounded-t-full rounded-b-[28px] border-4 border-card bg-surface-2 shadow-theme md:h-[420px] md:w-[330px]">
              <img
                src={asset('profile.webp')}
                alt="Abdalla Nadir"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="absolute -bottom-4 -left-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 font-mono text-[11px] text-dim shadow-theme md:-left-10">
              <MapPin size={13} className="text-accent" />
              2.19°N 102.25°E · Melaka
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
