import { Download, Eye, Printer, Mail, Github } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'
import { skills } from '../data/skills'
import { projects } from '../data/projects'
import { useResumeExists } from '../hooks/useResumeExists'

export default function Resume() {
  const exists = useResumeExists(p.resumePath)

  return (
    <Section id="resume" title="Resume" subtitle="Live summary of my education, technical skills, projects, and certifications.">
      <Reveal className="glass p-6 sm:p-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-accent/20 pb-5">
          <div>
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-sm text-muted">{p.role} • {p.goal}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="btn btn-primary !min-h-[40px] !px-4 text-sm">
              <Printer size={16} /> Print / Save PDF
            </button>
            {exists && (
              <>
                <a href={p.resumePath} download="Roshani-Jadhao-Resume.pdf" className="btn btn-ghost !min-h-[40px] !px-4 text-sm">
                  <Download size={16} /> Download PDF
                </a>
                <a href={p.resumePath} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-[40px] !px-4 text-sm">
                  <Eye size={16} /> View PDF
                </a>
              </>
            )}
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-accent/15 pb-4 text-zinc-300">
            {p.email && (
              <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Mail size={15} className="text-accent" /> {p.email}
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                <Github size={15} className="text-accent" /> github.com/{p.githubUser}
              </a>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-semibold text-accent">Education</h4>
              <p className="font-medium text-white">{p.education.degree}</p>
              <p className="text-muted">{p.education.college}</p>
              <p className="mt-1 text-xs text-muted">{p.education.currentYear}</p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-accent">Career Objective</h4>
              <p className="leading-relaxed text-zinc-300">
                Aspiring {p.careerGoals.targetRoles.join(' / ')} seeking internships and open-source opportunities (OpenCV, GSoC) to build practical AI and data-driven solutions.
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-semibold text-accent">Technical Skills</h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {skills.map((s) => (
                <p key={s.category} className="text-zinc-300">
                  <strong className="text-white">{s.category}:</strong> {s.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-semibold text-accent">Featured Projects</h4>
              <ul className="list-disc space-y-1.5 pl-4 text-zinc-300">
                {projects.map((proj) => (
                  <li key={proj.title}>
                    <strong className="text-white">{proj.title}</strong> ({proj.category})
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-accent">Certifications &amp; Learning</h4>
              <ul className="list-disc space-y-1.5 pl-4 text-zinc-300">
                {p.achievements.map((a) => (
                  <li key={a.title}>
                    <strong className="text-white">{a.title}</strong> — {a.issuer} ({a.status})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
