import { ArrowUp, Github, Mail } from 'lucide-react'
import { personalInfo as p } from '../data/personalInfo'
import { links } from './Navbar'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-accent/20 bg-bg px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">{p.name}</p>
          <p className="mt-1 text-sm text-muted">B.Tech AI &amp; Data Science • DYPCOEI, Pune (SPPU)</p>
          <SocialLinks className="mt-4" />
          <div className="mt-3 flex flex-col gap-1.5 text-sm text-muted">
            {p.github && (
              <a className="inline-flex items-center gap-1.5 hover:text-white" href={p.github} target="_blank" rel="noopener noreferrer">
                <Github size={14} className="text-accent" /> github.com/{p.githubUser}
              </a>
            )}
            {p.email && (
              <a className="inline-flex items-center gap-1.5 hover:text-white" href={`mailto:${p.email}`}>
                <Mail size={14} className="text-accent" /> {p.email}
              </a>
            )}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-muted">
            {links.map(([id, l]) => <li key={id}><a className="hover:text-white" href={`#${id}`}>{l}</a></li>)}
            <li><a className="hover:text-white" href="#opensource">Open Source</a></li>
          </ul>
        </nav>
        <a href="#home" className="btn btn-ghost self-start" aria-label="Back to top"><ArrowUp size={18} /> Back to top</a>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-muted">© {new Date().getFullYear()} {p.name}. All rights reserved.</p>
    </footer>
  )
}
