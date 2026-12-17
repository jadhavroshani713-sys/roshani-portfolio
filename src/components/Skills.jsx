import { motion } from 'framer-motion'
import { Code2, Layout, Terminal, Network, GitBranch, Sparkles, BarChart3, Brain } from 'lucide-react'
import Section, { Reveal } from './Section'
import { skills } from '../data/skills'

const icons = { Code2, Layout, Terminal, Network, GitBranch, Sparkles, BarChart3, Brain }

export default function Skills() {
  return (
    <Section id="skills" alt title="Technical skills" subtitle="Programming languages, data analysis tools, AI/ML fundamentals, and what I’m learning next.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = icons[s.icon] || Code2
          const isExploring = s.category === 'Currently Exploring'
          return (
            <Reveal key={s.category} delay={i * 0.05}>
              <motion.div whileHover={{ y: -6 }} className="glass h-full p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/25 text-accent"><Icon size={20} /></span>
                    <h3 className="font-semibold">{s.category}</h3>
                  </div>
                  {isExploring && (
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">
                      Learning
                    </span>
                  )}
                </div>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-accent/25 px-3 py-1 text-sm text-zinc-300 transition-colors hover:border-accent/60 hover:bg-violet/15 hover:text-white"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
