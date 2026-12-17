import { useState } from 'react'
import { Github, GitPullRequest, CircleDot, FolderGit2 } from 'lucide-react'
import Section, { Reveal } from './Section'
import { personalInfo as p } from '../data/personalInfo'
import { useGithubRepos } from '../hooks/useGithubRepos'

export default function GitHub() {
  const { status, repos } = useGithubRepos(p.githubUser)
  const [graphFailed, setGraphFailed] = useState(false)
  const u = p.githubUser
  const cards = [
    { Icon: FolderGit2, label: 'Public repositories', href: `${p.github}?tab=repositories`, note: status === 'ready' ? `${repos.length} original repositories` : 'Browse on GitHub' },
    { Icon: GitPullRequest, label: 'Pull requests', href: `https://github.com/pulls?q=is%3Apr+author%3A${u}`, note: 'See my pull requests' },
    { Icon: CircleDot, label: 'Issues', href: `https://github.com/issues?q=is%3Aissue+author%3A${u}`, note: 'See issues I’ve opened' },
  ]
  return (
    <Section id="opensource" alt title="GitHub and open source" subtitle="Live links to my real activity. Nothing here is hand-counted.">
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map(({ Icon, label, href, note }, i) => (
          <Reveal key={label} delay={i * 0.05}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="glass block h-full p-6">
              <Icon className="text-accent" />
              <h3 className="mt-3 font-semibold">{label}</h3>
              <p className="mt-1 text-sm text-muted">{note}</p>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="glass mt-6 p-5 sm:p-6">
        <h3 className="mb-4 font-semibold">Contribution activity</h3>
        {graphFailed ? (
          <p className="text-sm text-muted">The contribution graph couldn’t be loaded. <a className="text-accent underline" href={p.github} target="_blank" rel="noopener noreferrer">View it on GitHub</a>.</p>
        ) : (
          <div className="overflow-x-auto">
            <img src={`https://ghchart.rshah.org/A855F7/${u}`} alt={`GitHub contribution graph for ${u}`} loading="lazy" onError={() => setGraphFailed(true)} className="min-w-[640px]" />
          </div>
        )}
        <p className="mt-3 text-xs text-muted">Graph provided by ghchart.rshah.org from public GitHub data.</p>
      </Reveal>
      <div className="mt-8"><a className="btn btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> Visit my GitHub profile</a></div>
    </Section>
  )
}
