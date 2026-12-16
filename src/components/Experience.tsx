import { Building2, CalendarDays, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { Eyebrow } from './Eyebrow'
import { experience } from '../data/experience'
import { trackSpotlight } from '../lib/spotlight'

export function Experience() {
  return (
    <section id="experience" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-12">
        <Reveal className="mb-12">
          <Eyebrow>Experience</Eyebrow>
          <h2 className="text-[34px] leading-[1.1] font-bold lg:text-[46px]">Where I've worked</h2>
        </Reveal>

        <ol className="flex flex-col gap-7">
          {experience.map(job => (
            <li key={`${job.org}-${job.period}`}>
              <Reveal>
                <article
                  onPointerMove={trackSpotlight}
                  className="spotlight grid gap-8 rounded-[24px] border border-line bg-card p-6 transition-all duration-500 hover:border-accent hover:shadow-theme md:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12"
                >
                  <div className="min-w-0">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-line-soft px-3 py-1 text-xs font-semibold text-dim">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                      {job.mode} · Internship
                    </span>
                    <h3 className="mb-2 text-[26px] leading-[1.2] font-bold">{job.role}</h3>
                    <p className="mb-1 font-display text-lg font-semibold text-accent italic">{job.org}</p>
                    <dl className="mt-5 grid gap-2.5 text-sm text-dim">
                      <div className="flex items-start gap-2.5">
                        <dt className="sr-only">Department</dt>
                        <Building2 size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-sand" />
                        <dd>{job.unit}</dd>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <dt className="sr-only">Location</dt>
                        <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-sand" />
                        <dd>{job.location}</dd>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <dt className="sr-only">Dates</dt>
                        <CalendarDays size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-sand" />
                        <dd className="font-mono text-[13px]">{job.period}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="min-w-0 lg:border-l lg:border-dashed lg:border-line lg:pl-12">
                    <p className="mb-5 text-[15.5px] leading-[1.65] text-text">{job.summary}</p>
                    <ul className="mb-6 flex flex-col gap-3">
                      {job.highlights.map(item => (
                        <li key={item} className="flex gap-3 text-[15px] leading-[1.6] text-dim">
                          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul aria-label="Tools used" className="flex flex-wrap gap-1.5">
                      {job.tags.map(t => (
                        <li key={t} className="rounded-full border border-line bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-semibold text-accent">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
