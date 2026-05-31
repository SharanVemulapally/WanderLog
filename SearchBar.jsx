.bucket-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 24px;
}

.bucket-page__header {
  margin-bottom: 28px;
}

.bucket-page__title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 900;
  color: var(--charcoal);
  letter-spacing: -0.03em;
  margin-bottom: 6px;
}

.bucket-page__sub {
  font-size: 0.9rem;
  color: var(--muted);
}

.stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--teal-pale);
  color: var(--teal);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 12px;
  margin-top: 8px;
}

.list-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  animation: fadeUp 0.3s ease;
}

.list-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 16px;
  cursor: pointer;
  transition: box-shadow var(--transition), border-color var(--transition), transform var(--transition);
}

.list-item:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--teal-light);
  transform: translateX(4px);
}

.list-item__flag {
  width: 72px;
  height: 48px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.list-item__flag img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.list-item__info {
  flex: 1;
}

.list-item__info h3 {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--charcoal);
  margin-bottom: 4px;
}

.list-item__info p {
  font-size: 0.8rem;
  color: var(--slate);
}

.list-item__remove {
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-body);
  border: 1.5px solid;
  transition: all var(--transition);
  flex-shrink: 0;
}

.remove-btn {
  color: var(--coral);
  border-color: var(--coral);
  background: transparent;
}
.remove-btn:hover {
  background: #fff0ef;
}

.unmark-btn {
  color: var(--slate);
  border-color: var(--border);
  background: transparent;
}
.unmark-btn:hover {
  background: var(--ivory-dark);
}
