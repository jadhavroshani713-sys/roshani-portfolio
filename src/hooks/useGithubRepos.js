import { useEffect, useState } from 'react'

export function useGithubRepos(user) {
  const [state, setState] = useState({ status: 'loading', repos: [], error: '' })
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=30&type=owner`, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status === 403 ? 'GitHub rate limit reached. Try again later.' : `GitHub returned ${r.status}.`); return r.json() })
      .then((data) => setState({ status: 'ready', repos: data.filter((r) => !r.fork), error: '' }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ status: 'error', repos: [], error: e.message || 'Could not load repositories.' }) })
    return () => ctrl.abort()
  }, [user])
  return state
}
