import { useState } from 'react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import Window from './Window'

export default function Photo() {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)

  return (
    <Window title="profile.jpg" className="group mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-2">
        {failed ? (
          <div className="flex size-full flex-col items-center justify-center gap-2 font-mono text-muted">
            <span className="text-6xl font-semibold text-dim">MF</span>
            <span className="text-xs">{t.about.photoMissing}</span>
          </div>
        ) : (
          <img
            src={profile.photo}
            alt={t.about.photoAlt}
            className="size-full object-cover object-top grayscale-[35%] transition-[filter,scale] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
            onError={() => setFailed(true)}
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-panel/90 to-transparent"
        />
        <p className="absolute bottom-3 left-4 font-mono text-xs text-fg/80">
          <span className="text-accent">●</span> {t.hero.code.location}
        </p>
      </div>
    </Window>
  )
}
