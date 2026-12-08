import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// Mengetik dan menghapus kata bergantian. Tanpa animasi kalau pengguna memilih "reduce motion".
export default function Typewriter({ words, typeMs = 70, deleteMs = 35, holdMs = 1800 }) {
  const reduce = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)

  const word = words[wordIndex % words.length]

  useEffect(() => {
    if (reduce) return

    let delay = deleting ? deleteMs : typeMs
    if (!deleting && length === word.length) delay = holdMs

    const id = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true)
      } else if (deleting && length === 0) {
        setDeleting(false)
        setWordIndex((i) => i + 1)
      } else {
        setLength((n) => n + (deleting ? -1 : 1))
      }
    }, delay)

    return () => clearTimeout(id)
  }, [reduce, deleting, length, word, typeMs, deleteMs, holdMs])

  if (reduce) return <span>{words[0]}</span>

  return (
    <span>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden>
        {word.slice(0, length)}
        <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] animate-blink bg-accent/80" />
      </span>
    </span>
  )
}
