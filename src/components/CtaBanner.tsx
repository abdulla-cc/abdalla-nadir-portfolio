import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

/** Deep-forest card in both themes, with static contour rings echoing the hero map. */
export function CtaBanner() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 md:px-8 lg:px-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[20px] border border-[rgba(216,193,154,0.25)] bg-gradient-to-br from-[#1c3527] to-[#2f5d3f] px-6 py-11 text-center md:rounded-[28px] md:px-14 md:py-[72px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -top-40 -right-32 h-[460px] w-[460px] opacity-30"
          >
            {[40, 70, 100, 130, 160, 190].map((r, i) => (
              <ellipse
                key={r}
                cx="200"
                cy="200"
                rx={r * 1.08}
                ry={r * 0.92}
                transform={`rotate(${i * 9} 200 200)`}
                fill="none"
                stroke={i % 3 === 2 ? '#d8c19a' : '#b9d9a6'}
                strokeWidth={i % 3 === 2 ? 1.6 : 1}
              />
            ))}
          </svg>
          <h2 className="relative mx-auto mb-4.5 max-w-[720px] text-[clamp(28px,4vw,44px)] font-bold leading-[1.15] text-[#f3ead6]">
            Let's build something intelligent and useful together.
          </h2>
          <p className="relative mx-auto mb-8 max-w-[560px] text-[17px] text-[#cfd9c4]">
            Graduating March 2027 and looking for graduate AI/ML engineering or backend
            engineering roles, with hands-on experience building NLP, LLM, and data systems
            that run in production.
          </p>
          <a
            href="#contact"
            className="relative inline-flex items-center gap-2 rounded-full bg-[#f3ead6] px-6 py-[13px] text-sm font-bold text-[#1c3527] transition-all hover:-translate-y-0.5 hover:bg-[#e6d8b8] hover:shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
          >
            Start a conversation <ArrowRight size={18} />
          </a>
        </div>
      </Reveal>
    </div>
  )
}
