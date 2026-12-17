import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download, Github, ExternalLink } from 'lucide-react'
import { personalInfo as p, personalInfo } from '../data/personalInfo'
import { useGithubRepos } from '../hooks/useGithubRepos'
import { useResumeExists }  from '../hooks/useResumeExists'
import SocialLinks from './SocialLinks'

export default function Hero() {
  const reduce = useReducedMotion()
  const a = (d) => (reduce ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } })
  const av = p.availability
  const resumeExists = useResumeExists(p.resumePath)
  const { profile } = useGithubRepos(p.githubUser)
  const [avatarFailed, setAvatarFailed] = useState(false)

  return (
    <section id="home" className="bg-anim relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-45" />
      <div aria-hidden className="float absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-violet/25 blur-3xl" />
      <div aria-hidden className="float absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" style={{ animationDelay: '-3s' }} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {av.show && (
            <motion.p {...a(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-card/70 px-4 py-1.5 text-sm">
              <span className={`h-2 w-2 rounded-full ${av.status === 'open' ? 'bg-green-400' : av.status === 'busy' ? 'bg-amber-400' : 'bg-zinc-500'}`} />
              {av.labels[av.status]}
            </motion.p>
          )}
          <motion.p {...a(0.05)} className="text-lg text-muted">Hi, I’m</motion.p>
          <motion.h1 {...a(0.12)} className="mt-1 text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">{p.name}</motion.h1>
          <motion.p {...a(0.2)} className="grad-text mt-4 text-xl font-semibold sm:text-2xl">{p.headline}</motion.p>
          <motion.p {...a(0.28)} className="mt-5 max-w-xl text-muted">{p.intro}</motion.p>
          <motion.div {...a(0.36)} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-primary"><ArrowDown size={18} /> Explore My Projects</a>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Github size={18} /> GitHub Profile <ExternalLink size={15} className="opacity-75" />
              </a>
            )}
            {resumeExists ? (
              <a href={p.resumePath} download="Roshani-Jadhao-Resume.pdf" className="btn btn-ghost"><Download size={18} /> Download Resume</a>
            ) : (
              <a href="#resume" className="btn btn-ghost"><Download size={18} /> View Resume</a>
            )}
          </motion.div>
          <motion.div {...a(0.44)} className="mt-8"><SocialLinks showLabels /></motion.div>
        </div>
        <motion.div {...a(0.3)} className="mx-auto flex flex-col items-center gap-4">
          <div className="glass float relative grid h-64 w-64 place-items-center overflow-hidden rounded-[2.5rem] sm:h-80 sm:w-80" style={{ background: 'linear-gradient(145deg, rgba(124,58,237,.35), rgba(23,19,33,.8))' }}>
            {p.profileImage && !avatarFailed ? (
              <img
                src={p.profileImage}
                alt={`${p.name} Profile`}
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span aria-hidden className="grad-text font-display text-8xl font-extrabold">{p.initials}<img src={personalInfo.profileImage} alt={personalInfo.name} className="absolute inset-0 h-full w-full object-cover " /></span>
            )}
          </div>
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-card/75 px-4 py-1.5 text-xs text-muted transition hover:border-accent hover:text-white"
            >
              <Github size={14} className="text-accent" />
              <span>github.com/{p.githubUser}</span>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  )
}
