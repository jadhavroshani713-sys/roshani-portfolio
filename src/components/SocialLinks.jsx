import { Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo as p } from '../data/personalInfo'

export default function SocialLinks({ className = '' }) {
  const items = [
    p.github && { href: p.github, label: 'GitHub', Icon: Github, ext: true },
    p.linkedin && { href: p.linkedin, label: 'LinkedIn', Icon: Linkedin, ext: true },
    p.email && { href: `mailto:${p.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean)
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map(({ href, label, Icon, ext }) => (
        <a key={label} href={href} aria-label={label} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="grid h-11 w-11 place-items-center rounded-full border border-accent/30 text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-white">
          <Icon size={20} />
        </a>
      ))}
    </div>
  )
}
