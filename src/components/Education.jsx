import { GraduationCap } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'

export default function Education() {
  const e = p.education
  const rows = [
    ['Degree & specialization', e.degree],
    ['Institute & university', e.college],
    ['Current year', e.currentYear],
    ['Core & coursework focus', e.coursework.join(', ')],
  ].filter(([, v]) => Boolean(v))

  return (
    <Section id="education" title="Education & academic background" subtitle="My academic foundation in Artificial Intelligence and Data Science.">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="glass p-6 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/25 text-accent">
              <GraduationCap size={20} />
            </span>
            <h3 className="font-semibold">Academic Details</h3>
          </div>
          <dl className="space-y-4">
            {rows.map(([k, v]) => (
              <div key={k} className="border-b border-accent/10 pb-3 last:border-none last:pb-0">
                <dt className="text-xs uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 font-medium text-zinc-100">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="relative space-y-5 border-l border-accent/30 pl-6">
            {p.timeline.map((t, i) => (
              <li key={t} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_#A855F7]" />
                <span className="text-sm text-muted">Stage {i + 1}</span>
                <p className="font-medium">{t}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
