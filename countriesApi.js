# 🌍 WanderLog — Your Travel Bucket List

A single-page React application to explore countries, build a bucket list, and track places you've visited.

## Tech Stack
- React (JSX) + Vite
- React Router v6
- Plain CSS (no Tailwind)
- REST Countries API + Reqres.in (mock auth)

## Features
- ✅ Login + Sign Up with Reqres.in mock auth
- ✅ Protected routes (redirect to login if not authenticated)
- ✅ Session persistence via localStorage
- ✅ 250+ countries fetched from REST Countries API
- ✅ Search by name / capital
- ✅ Filter by region (Africa, Americas, Asia, Europe, Oceania)
- ✅ Sort by name, population, area (stretch goal)
- ✅ Country detail page (flag, capital, population, languages, currencies, timezones, borders)
- ✅ Bucket List & Visited per user, persisted in localStorage
- ✅ Loading and error states on all async operations
- ✅ World population coverage stat on bucket list page
- ✅ Responsive desktop layout

## How to Run Locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Test Credentials

Use the "Use demo credentials" button on the login screen, or enter manually:

| Field    | Value                |
|----------|----------------------|
| Email    | eve.holt@reqres.in   |
| Password | cityslicka (login) / pistol (register) |

> Note: Reqres.in only accepts a fixed set of emails. Using a different email shows a graceful error.

## What I'd Improve With More Time

1. **Offline caching** — Store the countries list in localStorage so repeat visits load instantly.
2. **Map view** — World map with pins for bucket list / visited countries using react-simple-maps.
3. **Drag-to-reorder** — Native HTML5 drag events on the bucket list to prioritise destinations.
4. **Real auth** — Proper JWT refresh flow; currently the token is just stored in localStorage.
5. **Animations** — Framer Motion page transitions and card micro-interactions for a polished feel.
