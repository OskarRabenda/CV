const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/** Accepts "2024-09" or "2024-09-28". Returns null if it is neither. */
function parse(value) {
  if (typeof value !== 'string') return null
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value)
  if (!match) return null

  const [, year, month, day] = match
  const monthIndex = Number(month) - 1
  if (!MONTHS[monthIndex]) return null

  return {
    year: Number(year),
    month: Number(month),
    day: day ? Number(day) : null,
    monthName: MONTHS[monthIndex],
  }
}

/** "2024-09" -> "Sep 2024"; "2024-09-28" -> "28 Sep 2024". */
export function formatDate(value) {
  const parsed = parse(value)
  if (!parsed) return value ?? ''

  const { year, day, monthName } = parsed
  return day ? `${day} ${monthName} ${year}` : `${monthName} ${year}`
}

export function formatRange(startDate, endDate) {
  return `${formatDate(startDate)} — ${endDate ? formatDate(endDate) : 'Present'}`
}

function countMonths(startDate, endDate) {
  const start = parse(startDate)
  if (!start) return 0

  const now = new Date()
  const end = endDate
    ? parse(endDate)
    : { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
  if (!end) return 0

  const months = (end.year - start.year) * 12 + (end.month - start.month)

  // With day precision, count a month only once its day has come round again.
  // With month precision, both endpoints are inclusive.
  if (start.day !== null && end.day !== null) {
    return months + (end.day >= start.day ? 1 : 0)
  }
  return months + 1
}

/** "1 yr 3 mos" — empty when the dates do not parse or the range is inverted. */
export function formatDuration(startDate, endDate) {
  const total = countMonths(startDate, endDate)
  if (!Number.isFinite(total) || total <= 0) return ''

  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []

  if (years > 0) parts.push(`${years} yr${years === 1 ? '' : 's'}`)
  if (months > 0) parts.push(`${months} mo${months === 1 ? '' : 's'}`)

  return parts.join(' ')
}
