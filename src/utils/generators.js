import { categoryDatasets, detectCategory } from '../data/mockData'

// Small deterministic hash so the same title/brand always nudges numbers
// the same way, without ever using Math.random().
function hashString(str = '') {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value))
}

function titleCase(str) {
  return str
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function generateListingOptimization({ marketplace, title, brand, category }) {
  const key = detectCategory(title)
  const data = categoryDatasets[key]
  const seed = hashString(title + brand)
  const nudge = seed % 7

  const cleanTitle = titleCase(title.trim())
  const cleanBrand = brand.trim() || data.label.split(' ')[0]

  const optimizedTitle = `${cleanBrand} ${cleanTitle} — ${data.tags[0]} | ${data.keywords_list[nudge % data.keywords_list.length]
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')}`

  const bullets = data.bullets.map((b) => b.replace('{brand}', cleanBrand))

  return {
    category: data.label,
    marketplace,
    optimizedTitle,
    seoScore: clamp(data.seoScore + (nudge % 5) - 2),
    qualityScore: clamp(data.qualityScore + (nudge % 4) - 1),
    description: data.descriptionTemplate(cleanTitle, cleanBrand),
    bullets,
    keywords: data.keywords_list,
    tags: data.tags,
    suggestions: data.suggestions,
  }
}

export function generateCompetitorAnalysis({ marketplace, productName }) {
  const key = detectCategory(productName)
  const data = categoryDatasets[key]
  const seed = hashString(productName)
  const nudge = seed % 6

  const competitors = data.competitors.map((c, i) => ({
    ...c,
    price: +(c.price + (((seed + i) % 5) - 2) * 0.5).toFixed(2),
    rating: +clamp(c.rating + (((seed + i) % 3) - 1) * 0.1, 3.5, 5).toFixed(1),
  }))

  return {
    category: data.label,
    marketplace,
    productName,
    competitors,
    opportunityScore: clamp(data.opportunityScore + nudge - 3),
  }
}

export function generateProductResearch({ marketplace, productName }) {
  const key = detectCategory(productName)
  const data = categoryDatasets[key]
  const seed = hashString(productName)
  const nudge = seed % 5

  return {
    category: data.label,
    marketplace,
    productName,
    demandScore: clamp(data.research.demand + nudge - 2),
    competition: data.research.competition,
    trendScore: clamp(data.research.trend + nudge - 2),
    avgPrice: +(data.research.avgPrice + (((seed) % 6) - 3)).toFixed(2),
    estSales: data.research.estSales + ((seed % 400) - 200),
    profitMargin: data.research.margin,
    riskLevel: data.research.risk,
    recommendation: data.recommendation,
  }
}
