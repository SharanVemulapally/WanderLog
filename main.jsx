/* ── Explore Page ── */
.explore-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
}

.explore-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.explore-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--charcoal);
  flex: 1;
}

.explore-count {
  font-size: 0.85rem;
  color: var(--muted);
  font-weight: 400;
}

/* Search */
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: 24px;
  padding: 0 16px;
  width: 280px;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.search-bar:focus-within {
  border-color: var(--teal);
  box-shadow: 0 0 0 3px rgba(26,107,107,0.1);
}

.search-icon {
  font-size: 0.9rem;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 10px 8px;
  font-size: 0.875rem;
  color: var(--charcoal);
}

.search-input::placeholder { color: var(--muted); }

.search-clear {
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  font-size: 0.8rem;
  padding: 4px;
  border-radius: 50%;
  transition: background var(--transition);
}
.search-clear:hover { background: var(--ivory-dark); }

/* Region filters */
.region-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.region-btn {
  padding: 6px 16px;
  border-radius: 20px;
  border: 1.5px solid var(--border);
  background: var(--white);
  color: var(--slate);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition);
}

.region-btn:hover {
  border-color: var(--teal);
  color: var(--teal);
}

.region-btn.active {
  background: var(--teal);
  border-color: var(--teal);
  color: white;
  font-weight: 600;
}

/* Country Grid */
.country-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  animation: fadeUp 0.3s ease;
}

/* Country Card */
.country-card {
  background: var(--white);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  overflow: hidden;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
  position: relative;
}

.country-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--teal-light);
}

.country-card.visited {
  border-color: #2d9b5a33;
}

.country-card__flag {
  position: relative;
  height: 140px;
  overflow: hidden;
  background: var(--ivory-dark);
}

.country-card__flag img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.country-card:hover .country-card__flag img {
  transform: scale(1.04);
}

.visited-badge,
.bucket-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 10px;
  letter-spacing: 0.02em;
}

.visited-badge {
  background: #2d9b5a;
  color: white;
}

.bucket-badge {
  background: var(--coral);
  color: white;
}

.country-card__body {
  padding: 14px 16px 10px;
}

.country-card__name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--charcoal);
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.country-card__meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 0.78rem;
  color: var(--slate);
}

.country-card__actions {
  display: flex;
  gap: 0;
  border-top: 1px solid var(--border);
}

.action-btn {
  flex: 1;
  padding: 10px;
  border: none;
  background: transparent;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background var(--transition);
  border-right: 1px solid var(--border);
  line-height: 1;
}

.action-btn:last-child { border-right: none; }

.bucket-btn:hover { background: #fef0f0; }
.bucket-btn.active { color: var(--coral); background: #fff0ef; }

.visited-btn:hover { background: #f0fff5; }
.visited-btn.active { color: #2d9b5a; background: #edfaf3; }

/* Empty state */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: var(--muted);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--slate);
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 0.9rem;
}

/* Sort dropdown */
.sort-select {
  padding: 8px 12px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--white);
  font-size: 0.85rem;
  color: var(--slate);
  cursor: pointer;
  font-family: var(--font-body);
  transition: border-color var(--transition);
}
.sort-select:focus { border-color: var(--teal); outline: none; }
