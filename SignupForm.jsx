const BASE = 'https://restcountries.com/v3.1'

const FIELDS =
  'name,cca3,capital,region,population,flags'

export async function fetchAllCountries() {
  const res = await fetch(`${BASE}/all?fields=${FIELDS}`)

  if (!res.ok) throw new Error('Failed to fetch countries')

  const data = await res.json()

  return data.sort((a, b) =>
    (a.name?.common || '').localeCompare(
      b.name?.common || ''
    )
  )
}

export async function fetchCountryByCode(code) {
  const res = await fetch(
    `${BASE}/alpha/${code}?fields=${FIELDS}`
  )

  if (!res.ok) throw new Error('Country not found')

  const data = await res.json()

  return Array.isArray(data) ? data[0] : data
}