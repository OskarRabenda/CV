import { useTimeline } from './hooks/useTimeline.js'

export default function App() {
  const { profile, entries, status, error, reload } = useTimeline()

  if (status === 'loading') {
    return <p role="status">Loading timeline…</p>
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={reload}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <main>
      <h1>{profile.name}</h1>
      <p>{profile.headline}</p>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.startDate} — {entry.title}, {entry.organisation}
          </li>
        ))}
      </ol>
    </main>
  )
}
