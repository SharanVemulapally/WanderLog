import { useNavigate } from 'react-router-dom'
import { useBucketList } from '../../context/BucketListContext'

function formatPop(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B'
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M'
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K'
  return n?.toString() || '—'
}

export default function CountryCard({ country }) {
  const navigate = useNavigate()
  const { isInBucketList, isVisited, addToBucketList, markVisited, removeFromBucketList, unmarkVisited } = useBucketList()

  const inBucket = isInBucketList(country.cca3)
  const visited = isVisited(country.cca3)

  const handleBucket = (e) => {
    e.stopPropagation()
    if (inBucket) removeFromBucketList(country.cca3)
    else addToBucketList(country)
  }

  const handleVisited = (e) => {
    e.stopPropagation()
    if (visited) unmarkVisited(country.cca3)
    else markVisited(country)
  }

  return (
    <div
      className={`country-card ${visited ? 'visited' : ''}`}
      onClick={() => navigate(`/country/${country.cca3}`)}
    >
      <div className="country-card__flag">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`${country.name?.common} flag`}
          loading="lazy"
        />
        {visited && <span className="visited-badge">✓ Visited</span>}
        {!visited && inBucket && <span className="bucket-badge">♥ Saved</span>}
      </div>
      <div className="country-card__body">
        <h3 className="country-card__name">{country.name?.common}</h3>
        <div className="country-card__meta">
          <span>📍 {country.capital?.[0] || '—'}</span>
          <span>👥 {formatPop(country.population)}</span>
          <span>🌍 {country.region}</span>
        </div>
      </div>
      <div className="country-card__actions">
        <button
          className={`action-btn bucket-btn ${inBucket ? 'active' : ''}`}
          onClick={handleBucket}
          title={inBucket ? 'Remove from bucket list' : 'Add to bucket list'}
        >
          {inBucket ? '♥' : '♡'}
        </button>
        <button
          className={`action-btn visited-btn ${visited ? 'active' : ''}`}
          onClick={handleVisited}
          title={visited ? 'Unmark as visited' : 'Mark as visited'}
        >
          {visited ? '✓' : '○'}
        </button>
      </div>
    </div>
  )
}
