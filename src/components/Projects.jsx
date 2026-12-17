import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, Github, Search, ChevronDown, ChevronUp, X, CheckCircle2 } from 'lucide-react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects, categories } from '../data/projects'
import { personalInfo as p } from '../data/personalInfo'
import { useGithubRepos } from '../hooks/useGithubRepos'

export default function Projects() {
  const [cat, setCat] = useState('All')
  const [lang, setLang] = useState('All')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState(null)
  const { status, repos, error } = useGithubRepos(p.githubUser)

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  const shown = projects.filter((x) => cat === 'All' || x.category === cat)
  const languages = useMemo(() => {
    const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))]
    return langs.length > 1 ? ['All', ...langs] : []
  }, [repos])

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase()
    return repos.filter((r) => {
      const langOk = lang === 'All' || r.language === lang
      if (!langOk) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q) ||
        (r.topics || []).some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [repos, lang, query])

  const visibleRepos = showAll ? filteredRepos : filteredRepos.slice(0, 6)

  return (
    <Section id="projects" title="Projects" subtitle="Featured academic, AI/ML, and social-impact projects alongside live GitHub repositories.">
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

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-xl font-semibold">Latest on GitHub</h3>
        <div className="flex flex-wrap items-center gap-3">
          {status === 'ready' && repos.length > 3 && (
            <label className="relative flex items-center">
              <Search size={15} className="pointer-events-none absolute left-3 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter repositories..."
                aria-label="Filter GitHub repositories"
                className="min-h-[38px] w-48 rounded-full border border-accent/25 bg-bg/60 pl-9 pr-3 text-xs text-white placeholder:text-muted focus:border-accent focus:outline-none sm:w-56"
              />
            </label>
          )}
          {languages.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter repositories by language">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`min-h-[36px] rounded-full border px-3.5 text-xs transition ${lang === l ? 'border-accent bg-violet/30 text-white' : 'border-accent/25 text-muted hover:text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {status === 'loading' && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading repositories from GitHub">
          {[0, 1, 2].map((n) => (
            <div key={n} className="glass h-80 animate-pulse overflow-hidden">
              <div className="h-40 bg-violet/15" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-2/3 rounded bg-violet/20" />
                <div className="h-4 w-full rounded bg-violet/10" />
                <div className="h-4 w-4/5 rounded bg-violet/10" />
              </div>
            </div>
          ))}
        </div>
      )}
      {status === 'error' && (
        <p className="glass flex items-start gap-2 p-4 text-sm text-red-300" role="alert">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error} You can still browse all repositories on <a className="text-accent underline" href={`${p.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">GitHub</a>.</span>
        </p>
      )}
      {status === 'ready' && repos.length === 0 && (
        <p className="glass p-5 text-sm text-muted">
          No public repositories found yet — visit{' '}
          <a className="text-accent underline" href={p.github} target="_blank" rel="noopener noreferrer">github.com/{p.githubUser}</a>{' '}
          for updates.
        </p>
      )}
      {status === 'ready' && repos.length > 0 && visibleRepos.length === 0 && (
        <p className="glass p-5 text-sm text-muted">
          No repositories match your current filter.{' '}
          <button type="button" onClick={() => { setLang('All'); setQuery('') }} className="text-accent underline">
            Reset filters
          </button>
        </p>
      )}
      {status === 'ready' && visibleRepos.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepos.map((r) => (
            <ProjectCard
              key={r.id}
              title={r.name}
              description={r.description}
              tech={[r.language, ...(r.topics || [])].filter(Boolean)}
              repo={r.html_url}
              demo={r.homepage || ''}
              stars={r.stargazers_count}
              forks={r.forks_count}
              updatedAt={r.updated_at}
            />
          ))}
        </div>
      )}
      <div className="mt-10 flex flex-wrap gap-4">
        {filteredRepos.length > 6 && (
          <button type="button" onClick={() => setShowAll((s) => !s)} className="btn btn-ghost">
            {showAll ? <><ChevronUp size={18} /> Show fewer</> : <><ChevronDown size={18} /> Show all ({filteredRepos.length})</>}
          </button>
        )}
        <a className="btn btn-primary" href={`${p.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          <Github size={18} /> View All Projects on GitHub
        </a>
      </div>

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
