const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/** Turns "2025-09" into "Sep 2025". Falls back to the raw value if unparseable. */
export function formatMonth(value) {
  if (!value) return ''
  const [year, month] = value.split('-')
  const index = Number(month) - 1
  if (!year || Number.isNaN(index) || !MONTHS[index]) return value
  return `${MONTHS[index]} ${year}`
}

export function formatRange(startDate, endDate) {
  const start = formatMonth(startDate)
  const end = endDate ? formatMonth(endDate) : 'Present'
  return `${start} — ${end}`
}

function monthsBetween(startDate, endDate) {
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const end = endDate ? endDate.split('-').map(Number) : null
  const now = new Date()
  const endYear = end ? end[0] : now.getFullYear()
  const endMonth = end ? end[1] : now.getMonth() + 1

  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1
}

/** "1 yr 3 mos" — omitted entirely when the dates do not parse. */
export function formatDuration(startDate, endDate) {
  const total = monthsBetween(startDate, endDate)
  if (!Number.isFinite(total) || total <= 0) return ''

  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []

  if (years > 0) parts.push(`${years} yr${years === 1 ? '' : 's'}`)
  if (months > 0) parts.push(`${months} mo${months === 1 ? '' : 's'}`)

  return parts.join(' ')
}
