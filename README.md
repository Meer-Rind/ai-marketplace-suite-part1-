# Marketplace AI Suite

A premium, dark-themed SaaS dashboard for AI-powered marketplace tools — built with React, Vite, and Tailwind CSS.

## Stack

- React.js (Vite)
- Tailwind CSS
- React Router
- Lucide React Icons
- Chart.js (via react-chartjs-2)

No Bootstrap, Material UI, Redux, or external APIs — everything runs on local mock data.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Project Structure

```
src/
  components/     Reusable UI building blocks (Sidebar, Navbar, Card, StatCard, etc.)
  data/            mockData.js — all category-based mock datasets
  utils/           generators.js — deterministic logic that turns a product name into results
  pages/           Dashboard, AI Listing Optimizer, Competitor Analyzer, Product Research
```

## How the mock data works

Every tool detects a product's category (Perfumes, Electronics, Fashion, Kitchen, Beauty, or a
generic fallback) by matching keywords in the product name — e.g. "Dior Sauvage" matches the
perfume dataset, "Wireless Mouse" matches electronics. Results are deterministic (no
`Math.random`), so the same input always produces the same output, while a lightweight hash of
the input text is used to add small, believable variation between different products in the same
category.

## Pages

- **Dashboard** — stats, AI activity chart, recent activity feed, marketplace reach, quick actions
- **AI Listing Optimizer** — optimized title, SEO score, description, bullets, keywords, tags, quality score, suggestions
- **Competitor Analyzer** — competitor cards with pricing, ratings, reviews, sales, strengths/weaknesses, opportunity score
- **Product Research** — demand, competition, trend, average price, estimated sales, margin, risk, AI recommendation

## Extending later

- Swap `src/utils/generators.js` for real API calls without touching any page component
- Add more categories to `src/data/mockData.js` — the keyword matcher picks them up automatically
- Add more routes in `src/App.jsx` and nav items in `src/components/Sidebar.jsx`
