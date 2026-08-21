import { useMemo, useState } from 'react'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Timeline from './components/Timeline.jsx'
import TimelineFilters from './components/TimelineFilters.jsx'
import { useTimeline } from './hooks/useTimeline.js'

export default function App() {
  const { profile, entries, status, error, reload } = useTimeline()
  const [filter, setFilter] = useState('all')

  const counts = useMemo(() => {
    return entries.reduce(
      (acc, entry) => ({ ...acc, [entry.type]: (acc[entry.type] ?? 0) + 1 }),
      { all: entries.length }
    )
  }, [entries])

  const visibleEntries = useMemo(
    () => (filter === 'all' ? entries : entries.filter((entry) => entry.type === filter)),
    [entries, filter]
  )

  if (status === 'loading') {
    return (
      <div className="state" role="status">
        <span className="state__spinner" aria-hidden="true" />
        <p>Loading the timeline…</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="state" role="alert">
        <h1 className="state__title">The timeline could not load</h1>
        <p className="state__detail">{error}</p>
        <button type="button" className="state__retry" onClick={reload}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <>
      <ScrollProgress />
      <Hero profile={profile} />

      <main id="timeline" className="timeline">
        <div className="timeline__inner">
          <div className="timeline__header">
            <h2 className="timeline__title">Experience</h2>
            <TimelineFilters active={filter} counts={counts} onChange={setFilter} />
          </div>

          <Timeline entries={visibleEntries} />
        </div>
      </main>

      <Footer profile={profile} />
    </>
  )
}
