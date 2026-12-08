import Reveal from './Reveal'

export default function SectionHeading({ index, command, title, subtitle }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="flex items-center gap-3 font-mono text-sm text-muted">
        <span className="text-accent">{index}.</span>
        <span>
          <span className="text-dim">$</span> {command}
        </span>
        <span className="h-px flex-1 bg-line" />
      </p>
      <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-2xl text-muted">{subtitle}</p>}
    </Reveal>
  )
}
