import { useLanguage } from '../i18n'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Window from './Window'
import { CodeLines, Pn, Prop, Str } from './Code'

function buildLines(skills) {
  return [
    <Pn>{'{'}</Pn>,
    ...skills.map((group, i) => (
      <>
        {'  '}
        <Prop>&quot;{group.key}&quot;</Prop>
        <Pn>: [</Pn>
        {group.items.map((item, j) => (
          <span key={item}>
            <Str q='"'>{item}</Str>
            {j < group.items.length - 1 && <Pn>, </Pn>}
          </span>
        ))}
        <Pn>]{i < skills.length - 1 ? ',' : ''}</Pn>
      </>
    )),
    <Pn>{'}'}</Pn>,
  ]
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="border-t border-line bg-bg-2 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index="04" command={t.skillsSection.command} title={t.skillsSection.title} />

        <Reveal>
          <Window title="skills.json" bodyClassName="overflow-x-auto">
            <CodeLines lines={buildLines(t.skills)} />
          </Window>
        </Reveal>
      </div>
    </section>
  )
}
