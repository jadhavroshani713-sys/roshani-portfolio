import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle, Send, Github, ExternalLink, Copy, Check, Mail } from 'lucide-react'
import Section, { Reveal } from './Section'
import SocialLinks from './SocialLinks'
import { personalInfo as p } from '../data/personalInfo'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errs, setErrs] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [copiedKey, setCopiedKey] = useState('')

  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.value })
    if (errs[k]) setErrs({ ...errs, [k]: '' })
    setStatus('idle')
    setErrorMessage('')
  }

  const copyValue = async (key, text) => {
    if (!text || !navigator.clipboard) return
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 2000)
    } catch {
      // Clipboard access may be blocked; links remain directly clickable.
    }
  }

  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Enter your name.'
    if (!v.email.trim()) e.email = 'Enter your email.'
    else if (!emailRe.test(v.email.trim())) e.email = 'Enter a valid email, like name@example.com.'
    if (!v.subject.trim()) e.subject = 'Enter a subject.'
    if (!v.message.trim()) e.message = 'Write a message.'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErrs(e)
    if (Object.keys(e).length) {
      setStatus('idle')
      return
    }
    if (!p.formEndpoint) {
      setStatus('unconfigured')
      return
    }
    setStatus('loading')
    try {
      const r = await fetch(p.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      const result = await r.json().catch(() => ({}))
      if (!r.ok || result?.ok !== true) {
        throw new Error(result?.error || 'Your message was not sent. Please try again.')
      }
      setStatus('success'); setV(empty)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Your message was not sent. Please try again.')
      setStatus('error')
    }
  }

  const field = (k, label, type = 'text') => (
    <div>
      <label htmlFor={k} className="mb-1 block text-sm text-muted">{label}</label>
      {k === 'message'
        ? <textarea id={k} rows={5} value={v[k]} onChange={set(k)} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `${k}-e` : undefined} className="w-full rounded-xl border border-accent/25 bg-bg/60 p-3 outline-none focus:border-accent" />
        : <input id={k} type={type} value={v[k]} onChange={set(k)} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `${k}-e` : undefined} className="min-h-[44px] w-full rounded-xl border border-accent/25 bg-bg/60 px-3 outline-none focus:border-accent" />}
      {errs[k] && <p id={`${k}-e`} className="mt-1 text-sm text-red-300">{errs[k]}</p>}
    </div>
  )

  return (
    <Section id="contact" alt title="Let’s connect" subtitle="Open to AI & Data Science internships, open-source collaboration, and learning opportunities.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-5">
          <div className="glass space-y-4 p-6">
            <h3 className="font-semibold">Direct Contact</h3>
            {p.email && (
              <div className="flex items-center gap-2 rounded-xl border border-accent/25 bg-bg/60 p-3.5 transition hover:border-accent">
                <a href={`mailto:${p.email}`} className="flex flex-1 items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-3 min-w-0">
                    <Mail size={18} className="shrink-0 text-accent" />
                    <span className="min-w-0">
                      <span className="block font-medium text-white">Gmail</span>
                      <span className="block truncate text-xs text-muted">{p.email}</span>
                    </span>
                  </span>
                  <ExternalLink size={16} className="shrink-0 text-muted" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', p.email)}
                  aria-label="Copy email address"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/25 text-muted transition hover:border-accent hover:text-white"
                  title={copiedKey === 'email' ? 'Copied!' : 'Copy email'}
                >
                  {copiedKey === 'email' ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
                </button>
              </div>
            )}
            {p.github && (
              <div className="flex items-center gap-2 rounded-xl border border-accent/25 bg-bg/60 p-3.5 transition hover:border-accent">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-between gap-3 text-sm"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Github size={18} className="shrink-0 text-accent" />
                    <span className="min-w-0">
                      <span className="block font-medium text-white">GitHub</span>
                      <span className="block truncate text-xs text-muted">github.com/{p.githubUser}</span>
                    </span>
                  </span>
                  <ExternalLink size={16} className="shrink-0 text-muted" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('github', p.github)}
                  aria-label="Copy GitHub profile URL"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/25 text-muted transition hover:border-accent hover:text-white"
                  title={copiedKey === 'github' ? 'Copied!' : 'Copy URL'}
                >
                  {copiedKey === 'github' ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
                </button>
              </div>
            )}
            <SocialLinks showLabels />
          </div>
        </Reveal>
        <Reveal>
          <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
            {field('name', 'Name')}{field('email', 'Email', 'email')}{field('subject', 'Subject')}{field('message', 'Message')}
            <button type="submit" disabled={status === 'loading'} className="btn btn-primary disabled:opacity-60">
              {status === 'loading' ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : <><Send size={18} /> Send message</>}
            </button>
            <div role="status" aria-live="polite">
              {status === 'success' && <p className="flex items-center gap-2 text-green-300"><CheckCircle2 size={18} /> Message sent. Thank you!</p>}
              {status === 'error' && (
                <p className="flex items-start gap-2 text-red-300">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{errorMessage} {p.email && <>You can also <a className="underline" href={`mailto:${p.email}`}>email me directly</a>.</>}</span>
                </p>
              )}
              {status === 'unconfigured' && (
                <p className="flex items-start gap-2 text-amber-200">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>
                    The contact service is not configured yet. Please email me directly at{' '}
                    <a className="text-accent underline" href={`mailto:${p.email}`}>{p.email}</a>.
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
