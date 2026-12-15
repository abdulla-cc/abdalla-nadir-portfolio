import { Github, Linkedin, Mail } from 'lucide-react'
import { Reveal } from './Reveal'
import { Eyebrow } from './Eyebrow'
import { TerminalCard } from './TerminalCard'
import { achievements } from '../data/skills'
import { profileStats } from '../data/profile'
import { trackSpotlight } from '../lib/spotlight'

const socials = [
  { href: 'mailto:abdullah130306@gmail.com', label: 'Email Abdalla', icon: Mail },
  { href: 'https://www.linkedin.com/in/abdalla-nadir-a6841532b/', label: 'LinkedIn profile', icon: Linkedin },
  { href: 'https://github.com/abdulla-cc', label: 'GitHub profile', icon: Github },
]

export function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[72px] lg:px-12">
        <Reveal className="relative mx-auto w-full max-w-[320px] lg:max-w-[380px]">
          <TerminalCard />
          <div className="absolute -bottom-5.5 left-1/2 flex -translate-x-1/2 gap-2.5 whitespace-nowrap rounded-full border border-line bg-card px-4 py-2.5 shadow-theme">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener' : undefined}
                aria-label={label}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-surface-2 text-text transition-all hover:-translate-y-[3px] hover:bg-accent hover:text-on-accent"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>About Me</Eyebrow>
          <h2 className="mb-5 text-3xl font-extrabold leading-[1.12] lg:text-[40px]">
            Analytical mind, builder's hands.
          </h2>
          <p className="mb-4 text-base text-dim">
            I'm a final-year Computer Science (AI) student at Multimedia University, Melaka,
            passionate about machine learning, software engineering, data analysis, and AI
            engineering. I enjoy taking ideas from raw data and model experiments through APIs,
            usable interfaces, testing, and deployment.
          </p>
          <p className="mb-4 text-base text-dim">
            With a {profileStats.cgpa} CGPA, Dean's List recognition, and coursework and credentials
            across AI, networking, and analytics, I'm building toward a software engineering career.
            I'm interested in graduate roles where I can develop reliable applications and apply
            AI and machine learning to practical problems.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {achievements.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                onPointerMove={trackSpotlight}
                className="spotlight rounded-[14px] border border-line-soft bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-theme"
              >
                <Icon size={26} className="mb-3 text-accent" />
                <h3 className="mb-1 font-display text-[17px] font-bold">{title}</h3>
                <p className="text-[13.5px] leading-[1.55] text-dim">{description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
