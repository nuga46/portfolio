import { motion, useReducedMotion } from 'motion/react'

export const ease = [0.22, 1, 0.36, 1]

const tags = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
}

// Muncul pelan dari bawah saat masuk layar. Dimatikan kalau pengguna memilih "reduce motion".
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = tags[as] ?? motion.div

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
