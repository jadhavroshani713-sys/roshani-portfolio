import { useEffect, useState } from 'react'
import { Github, Menu, X } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { useActiveSection } from '../hooks/useActiveSection'

export const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['achievements', 'Certifications'],
  ['resume', 'Resume'],
  ['contact', 'Contact'],
]
const ids = links.map((l) => l[0])

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [progress, setProgress] = useState(0)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? 'border-b border-accent/20 bg-bg/90 backdrop-blur-lg' : 'bg-transparent'}`}>
      <div
        aria-hidden
        className="h-0.5 bg-gradient-to-r from-violet via-accent to-purple-300 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="grad-text font-display text-2xl font-extrabold" aria-label={`${personalInfo.name} home`}>{personalInfo.initials}</a>
        <ul className="hidden gap-0.5 lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'page' : undefined}
                className={`relative rounded-full px-2.5 py-2 text-sm transition-colors ${active === id ? 'text-white' : 'text-muted hover:text-white'}`}>
                {label}
                {active === id && <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded bg-accent" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub profile (${personalInfo.githubUser})`}
              className="hidden min-h-[38px] items-center gap-2 rounded-full border border-accent/35 bg-card/70 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition hover:border-accent hover:text-white sm:inline-flex"
            >
              <Github size={16} className="text-accent" />
              <span>GitHub</span>
            </a>
          )}
          <button className="grid h-11 w-11 place-items-center rounded-lg lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-accent/20 px-5 pb-4 lg:hidden">
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block py-3 ${active === id ? 'text-accent' : 'text-muted'}`}>{label}</a></li>
          ))}
          {personalInfo.github && (
            <li className="pt-2">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <Github size={16} /> GitHub (@{personalInfo.githubUser})
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  )
}
