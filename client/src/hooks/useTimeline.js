import { useCallback, useEffect, useState } from 'react'

const initialState = { profile: null, entries: [], status: 'loading', error: null }

/**
 * Fetches the timeline once on mount. Returns a `reload` so an error state can
 * offer a retry without a full page refresh.
 */
export function useTimeline() {
  const [state, setState] = useState(initialState)
  const [attempt, setAttempt] = useState(0)

  const reload = useCallback(() => {
    setState(initialState)
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch('/api/timeline', { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`The server replied with ${response.status}`)
        }

        const data = await response.json()
        setState({
          profile: data.profile ?? null,
          entries: data.entries ?? [],
          status: 'success',
          error: null,
        })
      } catch (error) {
        if (error.name === 'AbortError') return
        setState({
          profile: null,
          entries: [],
          status: 'error',
          error: error.message || 'Could not reach the timeline API',
        })
      }
    }

    load()
    return () => controller.abort()
  }, [attempt])

  return { ...state, reload }
}
