const FILTERS = [
  { id: 'all', label: 'Everything' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'project', label: 'Projects' },
]

export default function TimelineFilters({ active, counts, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter timeline by type">
      {FILTERS.map((filter) => {
        const count = filter.id === 'all' ? counts.all : counts[filter.id] ?? 0

        return (
          <button
            key={filter.id}
            type="button"
            className="filters__chip"
            aria-pressed={active === filter.id}
            disabled={count === 0}
            onClick={() => onChange(filter.id)}
          >
            {filter.label}
            <span className="filters__count">{count}</span>
          </button>
        )
      })}
    </div>
  )
}
