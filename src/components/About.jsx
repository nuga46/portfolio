import { useLanguage } from '../i18n'
import Photo from './Photo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index="01" command={t.about.command} title={t.about.title} />

        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <Photo />
          </Reveal>

          <div className="md:col-span-7 lg:col-span-8">
            <div className="space-y-5">
              {t.about.paragraphs.map((text, i) => (
                <Reveal as="p" key={i} delay={i * 0.06} className="text-lg leading-relaxed text-fg/75">
                  {text}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-10">
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                {t.about.facts.map((fact) => (
                  <div key={fact.label} className="bg-panel p-5">
                    <dt className="font-mono text-xs text-accent">{fact.label}</dt>
                    <dd className="mt-2 leading-snug">
                      {fact.value}
                      {fact.note && <span className="mt-1 block text-sm text-muted">{fact.note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
