import { useEffect, useState } from 'react'
import { Github, X, CheckCircle2 } from 'lucide-react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects, categories } from '../data/projects'

export default function Projects() {
  const [cat, setCat] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  const shown = projects.filter((x) => cat === 'All' || x.category === cat)

  return (
    <Section id="projects" title="Projects" subtitle="Selected projects with real interface previews and links to their live demos and source code.">
      {projects.length > 0 && (
        <>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter featured projects">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`min-h-[40px] rounded-full border px-4 text-sm transition ${cat === c ? 'border-accent bg-violet/30 text-white' : 'border-accent/25 text-muted hover:text-white'}`}>{c}</button>
            ))}
          </div>

          {shown.length ? (
            <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((x) => (
                <ProjectCard
                  key={x.title}
                  {...x}
                  badge={x.category}
                  onDetails={x.highlights?.length ? () => setSelected(x) : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="mb-14 text-muted">No projects in this category yet.</p>
          )}
        </>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="glass max-h-[85vh] w-full max-w-lg overflow-y-auto p-6 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-accent">{selected.category}</p>
                <h3 id="project-modal-title" className="mt-1 text-2xl font-bold">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/25 text-muted hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-4 leading-relaxed text-zinc-300">{selected.description}</p>
            {selected.highlights?.length > 0 && (
              <div className="mt-5">
                <h4 className="text-sm font-semibold text-white">Key Highlights</h4>
                <ul className="mt-2.5 space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {selected.tech?.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <li key={t} className="rounded-full bg-violet/20 px-3 py-1 text-xs text-zinc-200">{t}</li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {selected.repo && (
                <a className="btn btn-primary !min-h-[40px] !px-4 text-sm" href={selected.repo} target="_blank" rel="noopener noreferrer">
                  <Github size={16} /> View on GitHub
                </a>
              )}
              {selected.demo && (
                <a className="btn btn-ghost !min-h-[40px] !px-4 text-sm" href={selected.demo} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              )}
              <button type="button" onClick={() => setSelected(null)} className="btn btn-ghost !min-h-[40px] !px-4 text-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
