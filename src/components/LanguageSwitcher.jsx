import { languages, useLanguage } from '../i18n'

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`inline-flex rounded-md border border-line bg-panel p-0.5 font-mono text-xs ${className}`}
    >
      {Object.entries(languages).map(([code, language]) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            lang={language.htmlLang}
            aria-pressed={active}
            title={language.name}
            onClick={() => setLang(code)}
            className={`cursor-pointer rounded px-2.5 py-1.5 transition-colors ${
              active ? 'bg-accent text-bg' : 'text-muted hover:text-fg'
            }`}
          >
            {language.label}
          </button>
        )
      })}
    </div>
  )
}
