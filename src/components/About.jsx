import { Github, Target, Terminal, Compass } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'

export default function About() {
  return (
    <Section id="about" title="About me" subtitle="Second-year B.Tech AI & Data Science student building practical foundations in AI, ML, and open source.">
      <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-6">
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
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {p.careerGoals.aspirations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl border border-accent/20 bg-bg/50 p-3 text-sm text-zinc-300">
                  <Compass size={16} className="mt-0.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="glass overflow-hidden">
          <div className="flex items-center justify-between border-b border-accent/20 bg-bg/60 px-4 py-3 text-xs text-muted">
            <span className="flex items-center gap-2 font-mono text-zinc-300">
              <Terminal size={14} className="text-accent" /> roshani_profile.py
            </span>
            <div aria-hidden className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
            </div>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-zinc-300 sm:text-sm">
            <code>{`profile = {
  "name": "${p.name}",
  "degree": "B.Tech AI & Data Science (2nd Year)",
  "college": "DYPCOEI, Pune (SPPU)",
  "target_roles": ["AI Engineer", "Data Scientist"],
  "aspirations": [
    "Internships",
    "OpenCV & Open Source",
    "Google Summer of Code (GSoC)",
    "Microsoft",
  ],
  "email": "${p.email}",
  "github": "${p.github}",
}`}</code>
          </pre>
        </Reveal>
      </div>
    </Section>
  )
}
