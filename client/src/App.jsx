import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Timeline from './components/Timeline.jsx'
import { useTimeline } from './hooks/useTimeline.js'

export default function App() {
  const { profile, entries, status, error, reload } = useTimeline()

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
      <Hero profile={profile} videoCount={entries.filter((entry) => entry.media).length} />

      <main className="timeline">
        <div className="timeline__inner">
          <Timeline entries={entries} />
        </div>
      </main>

      <Footer profile={profile} />
    </>
  )
}
