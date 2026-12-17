import { motion } from 'framer-motion'
import { Github, ExternalLink, Star, GitFork, Info } from 'lucide-react'

function formatUpdated(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function ProjectCard({
  title,
  description,
  tech = [],
  repo,
  demo,
  image,
  stars,
  forks,
  updatedAt,
  badge,
  onDetails,
}) {
  const updated = formatUpdated(updatedAt)

  return (
    <motion.article whileHover={{ y: -6 }} className="glass flex h-full flex-col overflow-hidden">
      {image ? (
        <img src={image} alt={`${title} thumbnail`} loading="lazy" className="h-40 w-full object-cover" />
      ) : (
        <div aria-hidden className="grid h-40 place-items-center" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,.45), rgba(21,16,32,.9))' }}>
          <span className="grad-text font-display text-5xl font-extrabold">{title.slice(0, 2).toUpperCase()}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="break-words font-semibold">{title}</h3>
          <div className="flex shrink-0 items-center gap-2.5 text-sm text-muted">
            {typeof stars === 'number' && stars > 0 && (
              <span className="flex items-center gap-1" title="Stars">
                <Star size={14} className="text-accent" /> {stars}
              </span>
            )}
            {typeof forks === 'number' && forks > 0 && (
              <span className="flex items-center gap-1" title="Forks">
                <GitFork size={14} /> {forks}
              </span>
            )}
          </div>
        </div>
        {(badge || updated) && (
          <p className="mt-1 text-xs text-accent">
            {[badge, updated ? `Updated ${updated}` : ''].filter(Boolean).join(' • ')}
          </p>
        )}
        <p className="mt-2 flex-1 text-sm text-muted">{description || 'Open-source repository on GitHub.'}</p>
        {tech.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full bg-violet/20 px-2.5 py-0.5 text-xs text-zinc-200">{t}</li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {onDetails && (
            <button type="button" onClick={onDetails} className="btn btn-primary !min-h-[40px] !px-4 text-sm">
              <Info size={15} /> Details
            </button>
          )}
          {repo && (
            <a className="btn btn-ghost !min-h-[40px] !px-4 text-sm" href={repo} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          )}
          {demo && (
            <a className="btn btn-primary !min-h-[40px] !px-4 text-sm" href={demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> Live demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
