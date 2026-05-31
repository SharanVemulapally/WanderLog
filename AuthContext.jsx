import { useBucketList } from '../../context/BucketListContext'
import { useNavigate } from 'react-router-dom'

function formatPop(n) {
  if (!n) return '—'
  return n.toLocaleString()
}

export default function CountryInfo({ country, borderCountries }) {
  const navigate = useNavigate()
  const {
    isInBucketList, isVisited,
    addToBucketList, removeFromBucketList,
    markVisited, unmarkVisited
  } = useBucketList()

  const inBucket = isInBucketList(country.cca3)
  const visited = isVisited(country.cca3)

  const languages = country.languages ? Object.values(country.languages).join(', ') : '—'
  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || ''})`).join(', ')
    : '—'
  const timezones = country.timezones?.join(', ') || '—'

  return (
    <div className="country-detail fade-up">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="country-detail__flag">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`${country.name?.common} flag`}
        />
      </div>

      <h1 className="country-detail__name">{country.name?.common}</h1>

      {country.capital?.[0] && (
        <p className="country-detail__capital">📍 {country.capital[0]}</p>
      )}

      {country.name?.official && country.name.official !== country.name?.common && (
        <p className="country-detail__official">{country.name.official}</p>
      )}

      <div className="detail-stats">
        <div className="detail-stat">
          <span className="detail-stat__icon">🏛️</span>
          <span className="detail-stat__label">Capital</span>
          <span className="detail-stat__value">{country.capital?.[0] || '—'}</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat__icon">👥</span>
          <span className="detail-stat__label">Population</span>
          <span className="detail-stat__value">{formatPop(country.population)}</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat__icon">🗣️</span>
          <span className="detail-stat__label">Languages</span>
          <span className="detail-stat__value">{languages}</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat__icon">💰</span>
          <span className="detail-stat__label">Currencies</span>
          <span className="detail-stat__value">{currencies}</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat__icon">⏰</span>
          <span className="detail-stat__label">Timezones</span>
          <span className="detail-stat__value">{timezones}</span>
        </div>
        <div className="detail-stat">
          <span className="detail-stat__icon">🌍</span>
          <span className="detail-stat__label">Region</span>
          <span className="detail-stat__value">{country.region}{country.subregion ? ` · ${country.subregion}` : ''}</span>
        </div>
      </div>

      {borderCountries.length > 0 && (
        <div className="border-countries">
          <h3 className="border-countries__title">Neighbouring Countries</h3>
          <div className="border-countries__list">
            {borderCountries.map(b => (
              <button
                key={b.cca3}
                className="border-tag"
                onClick={() => navigate(`/country/${b.cca3}`)}
              >
                {b.name?.common}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="country-detail__actions">
        <button
          className={`btn-coral detail-action-btn ${inBucket ? 'active-bucket' : ''}`}
          onClick={() => inBucket ? removeFromBucketList(country.cca3) : addToBucketList(country)}
        >
          {inBucket ? '♥ Remove from Bucket List' : '♡ Add to Bucket List'}
        </button>
        <button
          className={`btn-primary detail-action-btn ${visited ? 'active-visited' : ''}`}
          onClick={() => visited ? unmarkVisited(country.cca3) : markVisited(country)}
        >
          {visited ? '✓ Visited!' : '○ Mark as Visited'}
        </button>
      </div>
    </div>
  )
}
