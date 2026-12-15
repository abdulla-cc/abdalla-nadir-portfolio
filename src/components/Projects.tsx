import { ArrowUpRight, Brain, ExternalLink, FileText, FlaskConical, Github } from 'lucide-react'
import { Reveal } from './Reveal'
import { Eyebrow } from './Eyebrow'
import { ContourPattern } from './ui/contour-pattern'
import { projects, type Project, type ProjectLink } from '../data/projects'
import { asset } from '../lib/asset'
import { trackSpotlight } from '../lib/spotlight'

const linkIcons = {
  github: Github,
  launch: ExternalLink,
  notebook: FlaskConical,
  brain: Brain,
} as const

export function ProjectLinkItem({ link }: { link: ProjectLink }) {
  const Icon = linkIcons[link.icon]
  const base = 'inline-flex items-center gap-1.5 text-[13px] font-semibold transition-all'
  const style = link.primary
    ? `${base} rounded-full bg-accent px-4 py-[7px] font-bold text-on-accent hover:-translate-y-px hover:bg-accent-2 hover:shadow-glow`
    : `${base} text-dim hover:text-accent`
  return (
    <a href={link.href} target="_blank" rel="noopener" className={style}>
      <Icon size={16} /> {link.label}
    </a>
  )
}

export function CaseStudyButton({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  return (
    <button
      onClick={() => onOpen(id)}
      className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-dim transition-colors hover:text-accent"
    >
      <FileText size={16} /> Case Study
    </button>
  )
}

export function ProjectVisual({ project, seed, large }: { project: Project; seed: number; large?: boolean }) {
  const Placeholder = project.placeholderIcon
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-2">
      {project.image ? (
        <img
          src={asset(project.image)}
          alt={`${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <ContourPattern
            seed={seed}
            className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:rotate-2"
          />
          <div className="relative flex h-full w-full items-center justify-center">
            <span className="flex items-center justify-center rounded-full border border-line bg-card/80 p-5 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1">
              <Placeholder size={large ? 56 : 40} className="text-accent" strokeWidth={1.4} />
            </span>
          </div>
        </>
      )}
    </div>
  )
}

function TechChips({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map(t => (
        <li key={t} className="rounded-full border border-line bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-semibold text-accent">
          {t}
        </li>
      ))}
    </ul>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

function FeaturedCard({ project, index, onOpenCaseStudy }: { project: Project; index: number; onOpenCaseStudy: (id: string) => void }) {
  const flip = index % 2 === 1
  return (
    <article
      onPointerMove={trackSpotlight}
      className="group spotlight grid overflow-hidden rounded-[24px] border border-line bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:shadow-theme md:grid-cols-[0.95fr_1.05fr]"
    >
      <div className={`aspect-[16/10] p-3 md:aspect-auto md:min-h-[340px] ${flip ? 'md:order-2' : ''}`}>
        <div className="h-full overflow-hidden rounded-[16px] border border-line-soft">
          <ProjectVisual project={project} seed={index + 1} large />
        </div>
      </div>
      <div className="flex flex-col gap-3.5 p-6 md:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <span className="font-display text-4xl font-semibold leading-none text-sand italic">{pad(index + 1)}</span>
          {project.status && (
            <span className="inline-flex items-center gap-2 rounded-full border border-line-soft px-3 py-1 text-xs font-semibold text-dim">
              <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {project.status}
            </span>
          )}
        </div>
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{project.tag}</span>
        <h3 className="text-[25px] leading-[1.2] font-bold">{project.title}</h3>
        <p className="flex-1 text-[15px] leading-[1.65] text-dim">{project.description}</p>
        {project.tech && <TechChips tech={project.tech} />}
        <div className="mt-2 flex flex-wrap items-center gap-4.5 border-t border-dashed border-line pt-4">
          {project.links.map(link => (
            <ProjectLinkItem key={link.href} link={link} />
          ))}
          <CaseStudyButton id={project.caseStudyId} onOpen={onOpenCaseStudy} />
        </div>
      </div>
    </article>
  )
}

function CompactCard({ project, index, onOpenCaseStudy }: { project: Project; index: number; onOpenCaseStudy: (id: string) => void }) {
  return (
    <article
      onPointerMove={trackSpotlight}
      className="group spotlight flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-line-soft bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent hover:shadow-theme"
    >
      <div className="aspect-[16/10] p-2.5 pb-0">
        <div className="h-full overflow-hidden rounded-[14px]">
          <ProjectVisual project={project} seed={index + 1} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{project.tag}</span>
          <span className="font-display text-lg leading-none font-semibold text-sand italic">{pad(index + 1)}</span>
        </div>
        <h3 className="text-[20px] leading-[1.25] font-bold">{project.title}</h3>
        <p className="flex-1 text-sm leading-[1.6] text-dim">{project.description}</p>
        <div className="mt-2 flex flex-wrap gap-4.5 border-t border-dashed border-line pt-4">
          {project.links.map(link => (
            <ProjectLinkItem key={link.href} link={link} />
          ))}
          <CaseStudyButton id={project.caseStudyId} onOpen={onOpenCaseStudy} />
        </div>
      </div>
    </article>
  )
}

export function Projects({ onOpenCaseStudy }: { onOpenCaseStudy: (id: string) => void }) {
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-12">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="text-[34px] leading-[1.1] font-bold lg:text-[46px]">
              Projects
            </h2>
          </div>
          <a
            href="https://github.com/abdulla-cc"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-bold text-accent transition-all hover:gap-2.5 hover:border-accent"
          >
            See more on GitHub <ArrowUpRight size={18} />
          </a>
        </Reveal>

        <div className="flex flex-col gap-7">
          {featured.map((project, i) => (
            <Reveal key={project.id}>
              <FeaturedCard project={project} index={i} onOpenCaseStudy={onOpenCaseStudy} />
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <>
            <Reveal className="mt-20 mb-8 flex items-center gap-4">
              <h3 className="text-2xl font-bold">More work</h3>
              <span className="h-px flex-1 bg-line" />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((project, i) => (
                <Reveal key={project.id} delay={(i % 3) * 0.08} className="flex">
                  <CompactCard project={project} index={featured.length + i} onOpenCaseStudy={onOpenCaseStudy} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
