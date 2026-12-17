import { Award, ExternalLink } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'

export default function Achievements() {
  if (p.achievements.length === 0) return null

  return (
    <Section id="achievements" alt title="Certifications and learning" subtitle="Structured coursework, cloud fundamentals, and continuous technical growth.">
      <div className="grid gap-5 sm:grid-cols-2">
        {p.achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.05} className="glass flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                  <Award size={14} /> {a.type}
                </span>
                {a.status && (
                  <span className="rounded-full border border-accent/30 bg-violet/20 px-2.5 py-0.5 text-xs text-zinc-200">
                    {a.status}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 text-lg font-semibold">{a.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{[a.issuer, a.year].filter(Boolean).join(' • ')}</p>
              {a.description && <p className="mt-3 text-sm leading-relaxed text-zinc-300">{a.description}</p>}
            </div>
            {a.url && (
              <a className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent underline" href={a.url} target="_blank" rel="noopener noreferrer">
                View credential <ExternalLink size={14} />
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
