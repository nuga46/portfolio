import { experienceMeta } from '../data/profile'
import { useLanguage } from '../i18n'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Hash pendek yang stabil dari id, hanya untuk tampilan ala `git log`.
function shortHash(text) {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="border-y border-line bg-bg-2 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index="02" command={t.experience.command} title={t.experience.title} />

        <ol className="relative ml-1.5 border-l border-line">
          {experienceMeta.map(({ id, current }) => {
            const job = t.experiences[id]
            return (
              <Reveal as="li" key={id} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
                <span
                  aria-hidden
                  className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 ${
                    current ? 'border-accent bg-accent/30' : 'border-dim bg-bg-2'
                  }`}
                />

                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm">
                  <span className="text-syn-str">{shortHash(id)}</span>
                  {current && (
                    <span className="text-syn-prop">
                      (<span className="text-accent">HEAD</span> -&gt; {t.experience.head})
                    </span>
                  )}
                  <span className="text-muted">{job.period}</span>
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">{job.role}</h3>
                <p className="mt-1 text-accent">@ {job.org}</p>
                <p className="mt-1 text-sm text-muted">{job.unit}</p>

                <ul className="mt-6 max-w-3xl space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-fg/75">
                      <span aria-hidden className="font-mono text-accent">
                        +
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
