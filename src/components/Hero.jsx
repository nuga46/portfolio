import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import { ease } from './Reveal'
import Typewriter from './Typewriter'
import Window from './Window'
import { CodeLines, Cm, Kw, Pn, Prop, Str } from './Code'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons'

function StackList({ items }) {
  return items.map((item, i) => (
    <span key={item}>
      <Str>{item}</Str>
      {i < items.length - 1 && <Pn>, </Pn>}
    </span>
  ))
}

function Field({ name, value }) {
  return (
    <>
      {'  '}
      <Prop>{name}</Prop>
      <Pn>:</Pn> <Str>{value}</Str>
      <Pn>,</Pn>
    </>
  )
}

function buildCodeLines(hero) {
  return [
    <Cm>{hero.codeComment}</Cm>,
    <>
      <Kw>const</Kw> fadhil <Pn>=</Pn> <Pn>{'{'}</Pn>
    </>,
    <Field name="role" value={hero.code.role} />,
    <Field name="location" value={hero.code.location} />,
    <Field name="currently" value={hero.code.currently} />,
    <Field name="education" value={hero.code.education} />,
    <>
      {'  '}
      <Prop>stack</Prop>
      <Pn>: [</Pn>
    </>,
    <>
      {'    '}
      <StackList items={profile.heroStack.slice(0, 3)} />
      <Pn>,</Pn>
    </>,
    <>
      {'    '}
      <StackList items={profile.heroStack.slice(3)} />
      <Pn>,</Pn>
    </>,
    <>
      {'  '}
      <Pn>],</Pn>
    </>,
    <Pn>{'}'}</Pn>,
    '',
    <>
      <Kw>export default</Kw> fadhil
    </>,
  ]
}

export default function Hero() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease, delay },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="font-mono text-sm text-accent">
            <span className="text-dim">$</span> whoami
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-5 text-[2.75rem] leading-[1.02] font-bold tracking-tight md:text-7xl"
          >
            Muhamad Fadhil
            <br />
            Nugraha<span className="text-accent">.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-5 h-8 font-mono text-lg text-muted md:text-xl">
            <span className="text-accent">&gt;</span> <Typewriter words={profile.taglines} />
          </motion.p>

          <motion.p {...rise(0.24)} className="mt-6 max-w-xl text-lg leading-relaxed text-fg/75">
            {t.hero.intro}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              {t.hero.seeProjects}
            </a>
            <a href={profile.cv} download={profile.cvFileName} className="btn-ghost">
              <DownloadIcon className="size-4" /> {t.hero.downloadCv}
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub"
            >
              <GitHubIcon className="size-[18px]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="size-[18px]" />
            </a>
          </motion.div>

          <motion.p
            {...rise(0.4)}
            className="mt-10 inline-flex items-center gap-2.5 font-mono text-xs text-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t.hero.currentlyAt} {t.hero.code.currently} · {t.hero.code.location}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, ease, delay: 0.25 }}
          className="lg:col-span-5"
        >
          <Window title="fadhil.ts" bodyClassName="overflow-x-auto">
            <CodeLines lines={buildCodeLines(t.hero)} />
          </Window>
        </motion.div>
      </div>
    </section>
  )
}
