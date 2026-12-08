import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons'

export default function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(id)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const waLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.contact.whatsappMessage)}`

  const channels = [
    { key: 'email', label: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
    { key: 'whatsapp', label: profile.whatsappLabel, href: waLink, Icon: WhatsAppIcon, external: true },
    { key: 'linkedin', label: profile.linkedinLabel, href: profile.linkedin, Icon: LinkedInIcon, external: true },
    { key: 'github', label: profile.githubLabel, href: profile.github, Icon: GitHubIcon, external: true },
  ]

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line pt-24 pb-10 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container-page relative">
        <SectionHeading
          index="05"
          command={t.contact.command}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <Reveal>
          <ul className="overflow-hidden rounded-xl border border-line bg-panel font-mono text-sm">
            {channels.map(({ key, label, href, Icon, external }) => (
              <li key={key} className="border-b border-line last:border-b-0">
                <div className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-bg-2 md:px-6">
                  <Icon className="size-[18px] shrink-0 text-accent" />
                  <span className="w-20 shrink-0 text-muted md:w-24">{key}</span>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="min-w-0 flex-1 truncate text-fg hover:text-accent hover:underline"
                  >
                    {label}
                  </a>
                  {key === 'email' && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="shrink-0 cursor-pointer rounded-md border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <WhatsAppIcon className="size-4" /> {t.contact.chatWhatsapp}
          </a>
          <a href={profile.cv} download={profile.cvFileName} className="btn-ghost">
            <DownloadIcon className="size-4" /> {t.hero.downloadCv}
          </a>
        </Reveal>

        <footer className="mt-24 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name} · {t.contact.builtWith}
          </span>
          <a href="#top" className="transition-colors hover:text-accent">
            cd ~ ↑
          </a>
        </footer>
      </div>
    </section>
  )
}
