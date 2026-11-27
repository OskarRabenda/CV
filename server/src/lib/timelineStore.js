import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const dataPath = join(here, '..', 'data', 'timeline.json')

const ENTRY_TYPES = ['work', 'education', 'project']
const REQUIRED_FIELDS = ['id', 'type', 'title', 'organisation', 'startDate']
const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}(-[0-9]{2})?$/

/**
 * Fails loudly at startup rather than serving a half-broken payload, so a typo
 * in timeline.json shows up as a clear message instead of a blank page.
 */
function validate(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('timeline.json must contain a JSON object')
  }
  if (!data.profile || typeof data.profile !== 'object') {
    throw new Error('timeline.json is missing a "profile" object')
  }
  const site = data.profile.website
  if (site != null) {
    if (typeof site !== 'string') {
      throw new Error('profile.website must be a string')
    }
    if (!site.startsWith('http://') && !site.startsWith('https://')) {
      throw new Error(
        `profile.website is "${site}", which must start with http:// or https:// -- it is printed as a link on the PDF`
      )
    }
  }
  if (!Array.isArray(data.entries)) {
    throw new Error('timeline.json is missing an "entries" array')
  }

  const seen = new Set()
  for (const [index, entry] of data.entries.entries()) {
    const where = `entries[${index}]`

    for (const field of REQUIRED_FIELDS) {
      if (!entry?.[field]) {
        throw new Error(`${where} is missing the required field "${field}"`)
      }
    }
    if (!ENTRY_TYPES.includes(entry.type)) {
      throw new Error(
        `${where} has type "${entry.type}", expected one of ${ENTRY_TYPES.join(', ')}`
      )
    }
    if (!DATE_PATTERN.test(entry.startDate)) {
      throw new Error(
        `${where} has startDate "${entry.startDate}", expected YYYY-MM or YYYY-MM-DD`
      )
    }
    if (entry.endDate != null && !DATE_PATTERN.test(entry.endDate)) {
      throw new Error(
        `${where} has endDate "${entry.endDate}", expected YYYY-MM, YYYY-MM-DD, or null`
      )
    }
    if (entry.endDate != null && entry.endDate < entry.startDate) {
      throw new Error(`${where} ends (${entry.endDate}) before it starts (${entry.startDate})`)
    }
    if (entry.media != null) {
      const media = entry.media
      if (typeof media !== 'object' || Array.isArray(media)) {
        throw new Error(`${where} has a "media" value that is not an object`)
      }
      if (typeof media.src !== 'string' || media.src.trim() === '') {
        throw new Error(`${where} has "media" but no "src" path`)
      }
      if (media.src[0] !== '/') {
        throw new Error(
          `${where} has media.src "${media.src}", which must start with "/" -- files live in client/public`
        )
      }
      for (const field of ['label', 'caption', 'poster']) {
        if (media[field] != null && typeof media[field] !== 'string') {
          throw new Error(`${where} has a media.${field} that is not a string`)
        }
      }
    }
    if (entry.link != null) {
      const link = entry.link
      if (typeof link !== 'object' || Array.isArray(link)) {
        throw new Error(`${where} has a "link" value that is not an object`)
      }
      if (typeof link.url !== 'string' || !(link.url.startsWith('https://') || link.url.startsWith('http://'))) {
        throw new Error(`${where} has link.url "${link.url}", which must start with http:// or https://`)
      }
      if (typeof link.label !== 'string' || link.label.trim() === '') {
        throw new Error(`${where} has a "link" but no "label" to show`)
      }
    }
    if (entry.shortTitle != null && (typeof entry.shortTitle !== 'string' || entry.shortTitle.trim() === '')) {
      throw new Error(`${where} has a shortTitle that is not a non-empty string`)
    }
    if (entry.image != null) {
      const image = entry.image
      if (typeof image !== 'object' || Array.isArray(image)) {
        throw new Error(`${where} has an "image" value that is not an object`)
      }
      if (typeof image.src !== 'string' || image.src[0] !== '/') {
        throw new Error(`${where} has image.src "${image.src}", which must start with "/" -- files live in client/public`)
      }
      if (typeof image.alt !== 'string' || image.alt.trim() === '') {
        throw new Error(`${where} has an image with no "alt" text describing it`)
      }
      for (const side of ['width', 'height']) {
        if (image[side] != null && !(Number.isInteger(image[side]) && image[side] > 0)) {
          throw new Error(`${where} has an image.${side} that is not a positive whole number`)
        }
      }
    }
    if (seen.has(entry.id)) {
      throw new Error(`${where} repeats the id "${entry.id}", which must be unique`)
    }
    seen.add(entry.id)
  }
}

/** Newest first. Ongoing entries win ties so they surface above finished ones. */
function byMostRecent(a, b) {
  if (a.startDate !== b.startDate) return a.startDate < b.startDate ? 1 : -1
  if (!a.endDate && b.endDate) return -1
  if (a.endDate && !b.endDate) return 1
  return 0
}

function normalise(entry) {
  return {
    ...entry,
    endDate: entry.endDate ?? null,
    location: entry.location ?? '',
    summary: entry.summary ?? '',
    highlights: entry.highlights ?? [],
    tags: entry.tags ?? [],
    media: entry.media ?? null,
    link: entry.link ?? null,
    image: entry.image ?? null,
    shortTitle: entry.shortTitle ?? entry.title,
  }
}

export function loadTimeline() {
  let raw
  try {
    raw = readFileSync(dataPath, 'utf8')
  } catch (cause) {
    throw new Error(`Could not read ${dataPath}`, { cause })
  }

  let data
  try {
    data = JSON.parse(raw)
  } catch (cause) {
    throw new Error(`${dataPath} is not valid JSON`, { cause })
  }

  validate(data)

  return {
    profile: data.profile,
    entries: data.entries.map(normalise).sort(byMostRecent),
  }
}
