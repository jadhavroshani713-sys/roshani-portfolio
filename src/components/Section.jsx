import { motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

export default function Section({ id, title, subtitle, children, alt = false }) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-8 ${alt ? 'bg-bg2/60' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 id={`${id}-title`} className="text-3xl font-bold sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 max-w-xl text-muted">{subtitle}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
