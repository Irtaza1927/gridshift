// thin client around the uk carbon intensity api published by the national energy system operator
// no api key is required, the data is released under the open government licence v3.0
// api docs: https://carbon-intensity.github.io/api-definitions/

const BASE_URL = 'https://api.carbonintensity.org.uk'

// fetches the national 48 hour forward forecast as a flat list of half hour slots
export async function fetchNationalForecast() {
  const from = toApiTime()
  const res = await fetch(`${BASE_URL}/intensity/${from}/fw48h`)
  if (!res.ok) throw new Error(`carbon intensity api error: ${res.status}`)
  const json = await res.json()
  return normalizeSlots(json.data ?? [])
}

// fetches a 48 hour regional forecast for a dno region identifier between 1 and 17
// this is the most reliable regional endpoint, there is no postcode mapping involved
export async function fetchRegionIdForecast(regionId) {
  const from = toApiTime()
  const res = await fetch(`${BASE_URL}/regional/intensity/${from}/fw48h/regionid/${regionId}`)
  if (!res.ok) throw new Error(`carbon intensity api error: ${res.status}`)
  const json = await res.json()
  const slots = json.data?.data ?? []
  return normalizeSlots(slots)
}

// fetches a 48 hour regional forecast for a uk postcode
// accepts either a full postcode such as sw1a 1aa or just the outcode such as sw1a
export async function fetchRegionalForecast(postcode) {
  const from = toApiTime()
  const outcode = toOutcode(postcode)
  const url = `${BASE_URL}/regional/intensity/${from}/fw48h/postcode/${encodeURIComponent(outcode)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`carbon intensity api error: ${res.status}`)
  const json = await res.json()
  const slots = json.data?.data ?? []
  return normalizeSlots(slots)
}

// formats a date as the carbon intensity api expects, iso to the minute in utc
// the api rejects timestamps that include seconds or milliseconds so they are trimmed here
function toApiTime(d = new Date()) {
  const pad = n => n.toString().padStart(2, '0')
  return (
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}Z`
  )
}

// extracts the uk postcode outcode which is the first whitespace separated token
// for example "sw1a 1aa" becomes "SW1A"
function toOutcode(postcode) {
  return postcode.trim().split(/\s+/)[0].toUpperCase()
}

// turns the raw api response into a flat array of slot objects shaped for the ui
function normalizeSlots(slots) {
  return slots.map(slot => ({
    from: slot.from,
    to: slot.to,
    intensity: slot.intensity?.forecast ?? slot.intensity?.actual ?? 0,
    index: slot.intensity?.index ?? 'unknown',
  }))
}
