import { projectMeta } from '../data/profile'
import { useLanguage } from '../i18n'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { ArrowUpRightIcon, FolderIcon } from './Icons'

export default function Projects() {
  const { t } = useLanguage()
  const section = t.projectsSection

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="03"
          command={section.command}
          title={section.title}
          subtitle={section.subtitle}
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {projectMeta.map((meta, i) => (
            <Reveal as="li" key={meta.id} delay={(i % 2) * 0.08} className="flex">
              <ProjectCard meta={meta} text={t.projects[meta.id]} t={t} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ meta, text, t }) {
  return (
    <article className="group flex w-full flex-col rounded-xl border border-line bg-panel p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent/40 md:p-7">
      <div className="flex items-start justify-between gap-4">
        <FolderIcon className="size-8 text-accent" />
        <span className="font-mono text-xs text-muted">{text.period}</span>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-2xl">
        {text.title}
      </h3>
      <p className="mt-1 font-mono text-xs text-muted">
        {text.role} @ {text.org}
      </p>

      <p className="mt-4 leading-relaxed text-fg/75">{text.summary}</p>

      <ul className="mt-5 space-y-2 text-sm">
        {text.points.map((point) => (
          <li key={point} className="flex gap-3 leading-relaxed text-muted">
            <span aria-hidden className="font-mono text-accent">
              ›
            </span>
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <ul className="flex flex-wrap gap-2" aria-label={t.projectsSection.techLabel}>
          {meta.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {meta.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-5">
            {meta.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-sm text-accent hover:underline"
              >
                {t.linkTypes[link.type] ?? link.type} <ArrowUpRightIcon className="size-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
