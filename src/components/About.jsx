import { Github, Target, Compass } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'

export default function About() {
  return (
    <Section id="about" title="About me" subtitle="Second-year B.Tech AI & Data Science student building practical foundations in AI, ML, and open source.">
      <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="glass space-y-4 p-6 sm:p-8">
          {p.about.map((t) => (
            <p key={t} className="leading-relaxed text-zinc-300">{t}</p>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#projects" className="btn btn-ghost !min-h-[40px] !px-4 text-sm">View Projects</a>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[40px] !px-4 text-sm">
                <Github size={16} /> Follow on GitHub
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="glass p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/25 text-accent">
              <Target size={20} />
            </span>
            <div>
              <h3 className="font-semibold">Career Goals</h3>
              <p className="text-xs text-muted">Target roles: {p.careerGoals.targetRoles.join(' / ')}</p>
            </div>
          </div>
          <ul className="grid gap-2.5">
            {p.careerGoals.aspirations.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl border border-accent/20 bg-bg/50 p-3 text-sm text-zinc-300">
                <Compass size={16} className="mt-0.5 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
