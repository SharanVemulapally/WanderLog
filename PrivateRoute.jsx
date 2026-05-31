.country-detail-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 24px;
}

.country-detail {
  background: var(--white);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  padding: 32px;
  box-shadow: var(--shadow-sm);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px solid var(--border);
  color: var(--slate);
  font-size: 0.875rem;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 20px;
  cursor: pointer;
  margin-bottom: 24px;
  font-family: var(--font-body);
  transition: all var(--transition);
}
.back-btn:hover {
  background: var(--ivory-dark);
  color: var(--charcoal);
}

.country-detail__flag {
  width: 100%;
  max-width: 400px;
  margin: 0 auto 24px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.country-detail__flag img {
  width: 100%;
  display: block;
  aspect-ratio: 3/2;
  object-fit: cover;
}

.country-detail__name {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 900;
  color: var(--charcoal);
  letter-spacing: -0.03em;
  margin-bottom: 6px;
  text-align: center;
}

.country-detail__capital {
  text-align: center;
  font-size: 1rem;
  color: var(--slate);
  margin-bottom: 4px;
}

.country-detail__official {
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
  margin-bottom: 24px;
  font-style: italic;
}

.detail-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 24px 0;
}

.detail-stat {
  background: var(--ivory);
  border-radius: var(--radius-sm);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-stat__icon {
  font-size: 1.2rem;
}

.detail-stat__label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-stat__value {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--charcoal);
  line-height: 1.3;
}

.border-countries {
  margin: 24px 0;
}

.border-countries__title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--slate);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.border-countries__list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.border-tag {
  padding: 5px 14px;
  background: var(--ivory-dark);
  border: 1px solid var(--border);
  border-radius: 16px;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--slate);
  cursor: pointer;
  font-family: var(--font-body);
  transition: all var(--transition);
}
.border-tag:hover {
  background: var(--teal-pale);
  border-color: var(--teal);
  color: var(--teal);
}

.country-detail__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 28px;
}

.detail-action-btn {
  width: 100%;
  padding: 14px;
  font-size: 0.9rem;
}

.active-bucket {
  background: #555 !important;
}

.active-visited {
  background: #2d9b5a !important;
}
