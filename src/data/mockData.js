// Category-based mock datasets used to generate realistic, deterministic
// results across the whole app. Nothing here is random — every lookup is
// keyed off keywords found in the product name so the same input always
// produces the same output.

export const marketplaces = [
  'Amazon',
  'Etsy',
  'eBay',
  'Walmart',
  'Shopify',
  'Noon',
]

export const categories = [
  'Perfumes & Fragrances',
  'Electronics',
  'Fashion & Apparel',
  'Kitchen & Dining',
  'Beauty & Personal Care',
  'Other',
]

// Each category dataset drives every tool: Listing Optimizer, Competitor
// Analyzer and Product Research all read from the same source of truth so
// the numbers stay consistent with each other for a given product.
export const categoryDatasets = {
  perfumes: {
    label: 'Perfumes & Fragrances',
    keywords: ['perfume', 'cologne', 'fragrance', 'eau de', 'sauvage', 'edp', 'edt', 'parfum', 'scent'],
    seoScore: 88,
    qualityScore: 91,
    keywords_list: ['long lasting fragrance', 'eau de parfum', 'designer cologne', 'gift for him', 'luxury scent', 'signature scent', 'woody aromatic', 'fresh spicy notes'],
    tags: ['Fragrance', 'Luxury', 'Gift Set', 'Unisex', 'Long-Lasting'],
    descriptionTemplate: (title, brand) =>
      `Experience the bold, magnetic character of ${title}. Crafted by ${brand}, this fragrance opens with fresh, energizing top notes before settling into a warm, woody-amber base that lasts from morning meetings to late nights out. Bottled for the modern individual who wants to be remembered in a room long after they've left it.`,
    bullets: [
      'Long-lasting scent throw with 8+ hours of wear',
      'Fresh, spicy top notes balanced by a warm amber base',
      'Authentic {brand} formulation, sourced from licensed distributors',
      'Elegant bottle design, perfect for gifting or display',
      'Suitable for both daytime wear and evening occasions',
    ],
    suggestions: [
      'Add scent-note breakdown (top, heart, base) to the description for better conversion',
      'Include a size/volume comparison chart (50ml vs 100ml)',
      'Add lifestyle imagery showing the product in a gifting context',
      'Mention longevity and sillage explicitly — high-intent buyers search for this',
    ],
    competitors: [
      { name: 'Prestige Parfum Co.', price: 89.99, rating: 4.6, reviews: 12400, sales: 3100, strengths: ['Strong brand recognition', 'Premium packaging'], weaknesses: ['Higher price point', 'Slower shipping times'] },
      { name: 'ScentHouse Direct', price: 64.5, rating: 4.3, reviews: 8700, sales: 2600, strengths: ['Competitive pricing', 'Frequent bundle deals'], weaknesses: ['Inconsistent batch quality', 'Fewer verified reviews'] },
      { name: 'AromaLux Store', price: 74.0, rating: 4.5, reviews: 5600, sales: 1800, strengths: ['Fast Prime shipping', 'Strong return policy'], weaknesses: ['Limited size options'] },
    ],
    opportunityScore: 79,
    research: { demand: 86, competition: 'High', trend: 90, avgPrice: 76.5, estSales: 2900, margin: '38%', risk: 'Medium' },
    recommendation: 'Strong evergreen demand with recurring gifting seasons (holidays, Valentine\'s Day). Differentiate through bundling and authenticity guarantees since counterfeits are common in this niche.',
  },

  electronics: {
    label: 'Electronics',
    keywords: ['mouse', 'keyboard', 'headphone', 'earbud', 'charger', 'cable', 'laptop', 'monitor', 'speaker', 'webcam', 'electronics', 'wireless', 'bluetooth', 'usb'],
    seoScore: 84,
    qualityScore: 87,
    keywords_list: ['wireless connectivity', 'ergonomic design', 'fast charging', 'plug and play', 'noise cancelling', 'long battery life', 'compact portable', 'universal compatibility'],
    tags: ['Tech', 'Wireless', 'Ergonomic', 'Portable', 'Best Seller'],
    descriptionTemplate: (title, brand) =>
      `Upgrade your setup with the ${title} from ${brand}. Engineered for reliability and everyday comfort, it pairs instantly, holds a charge for days, and is built to survive the daily grind of home offices and busy desks alike. A small upgrade that quietly removes a dozen little frictions from your day.`,
    bullets: [
      'Seamless wireless pairing with laptops, desktops, and tablets',
      'Up to 18 months of battery life on a single charge',
      'Ergonomic, lightweight design reduces wrist strain',
      'Plug-and-play — no drivers or software required',
      'Backed by {brand}\'s 12-month limited warranty',
    ],
    suggestions: [
      'Add a battery life comparison chart vs competing brands',
      'Include compatibility icons (Windows, Mac, Chromebook) above the fold',
      'Highlight warranty length — a major decision factor in this category',
      'Add an unboxing or size-reference image for scale',
    ],
    competitors: [
      { name: 'TechGear Direct', price: 24.99, rating: 4.4, reviews: 18200, sales: 9400, strengths: ['Very competitive pricing', 'High review volume'], weaknesses: ['Generic branding', 'Basic packaging'] },
      { name: 'ProDesk Supply', price: 34.5, rating: 4.6, reviews: 9600, sales: 5200, strengths: ['Strong build quality reputation', 'Good customer support'], weaknesses: ['Slightly higher price'] },
      { name: 'ClickWorks', price: 19.99, rating: 4.1, reviews: 6100, sales: 4700, strengths: ['Lowest price in category', 'Frequent lightning deals'], weaknesses: ['Mixed durability reviews', 'Shorter warranty'] },
    ],
    opportunityScore: 72,
    research: { demand: 81, competition: 'Very High', trend: 68, avgPrice: 27.75, estSales: 6400, margin: '32%', risk: 'Medium-High' },
    recommendation: 'Saturated category with thin margins driven by price competition. Winning requires a design or durability edge plus strong review velocity in the first 60 days.',
  },

  fashion: {
    label: 'Fashion & Apparel',
    keywords: ['shirt', 'dress', 'jacket', 'jeans', 'hoodie', 'shoes', 'sneaker', 'sneakers', 'boots', 'apparel', 'clothing', 'sweater', 'coat'],
    seoScore: 81,
    qualityScore: 85,
    keywords_list: ['premium cotton blend', 'true to size', 'everyday wear', 'breathable fabric', 'wardrobe staple', 'machine washable', 'true-to-size fit', 'seasonal essential'],
    tags: ['Apparel', 'Everyday Wear', 'Trending', 'Comfort Fit', 'Wardrobe Staple'],
    descriptionTemplate: (title, brand) =>
      `The ${title} by ${brand} is built to become a rotation staple, not a one-season purchase. Cut from a breathable, durable fabric blend and finished with reinforced stitching, it holds its shape wash after wash while staying comfortable enough for all-day wear.`,
    bullets: [
      'Premium fabric blend that resists pilling and shrinkage',
      'True-to-size fit — see size chart for exact measurements',
      'Reinforced stitching at stress points for everyday durability',
      'Machine washable, low-maintenance care',
      'Available across a broad size range from {brand}',
    ],
    suggestions: [
      'Add a detailed size chart image — sizing is the #1 return driver in fashion',
      'Include model height/size-worn info in the description',
      'Add fabric close-up photos to show texture and quality',
      'List care instructions clearly to reduce post-purchase questions',
    ],
    competitors: [
      { name: 'Urban Thread Co.', price: 39.99, rating: 4.3, reviews: 7400, sales: 3900, strengths: ['Trendy designs', 'Frequent new drops'], weaknesses: ['Sizing runs inconsistent'] },
      { name: 'Everyday Apparel', price: 29.5, rating: 4.5, reviews: 11200, sales: 6800, strengths: ['Reliable sizing', 'Strong repeat purchase rate'], weaknesses: ['Limited color range'] },
      { name: 'StyleHouse Direct', price: 45.0, rating: 4.2, reviews: 3200, sales: 1500, strengths: ['Premium fabric quality'], weaknesses: ['Higher price', 'Slower shipping'] },
    ],
    opportunityScore: 75,
    research: { demand: 78, competition: 'High', trend: 82, avgPrice: 38.25, estSales: 4200, margin: '45%', risk: 'Medium' },
    recommendation: 'Healthy margins but return rates can erode profitability. Invest early in an accurate size chart and size-specific reviews to reduce returns and build trust.',
  },

  kitchen: {
    label: 'Kitchen & Dining',
    keywords: ['pan', 'pot', 'knife', 'blender', 'kitchen', 'cookware', 'utensil', 'mug', 'cutting board', 'air fryer', 'kettle', 'dining'],
    seoScore: 83,
    qualityScore: 86,
    keywords_list: ['non-stick coating', 'dishwasher safe', 'kitchen essential', 'even heat distribution', 'durable construction', 'space saving design', 'easy to clean', 'everyday cooking'],
    tags: ['Kitchen Essential', 'Durable', 'Dishwasher Safe', 'Best Seller', 'Gift Idea'],
    descriptionTemplate: (title, brand) =>
      `Make room in the cabinet for the ${title} from ${brand} — a kitchen essential designed for even heat distribution, effortless cleanup, and years of daily use. Whether it's a weeknight dinner or a weekend project, this piece is built to keep up with a real kitchen.`,
    bullets: [
      'Even heat distribution for consistent cooking results',
      'Dishwasher safe for effortless cleanup',
      'Durable construction resists warping and staining over time',
      'Ergonomic handle stays cool during stovetop use',
      'Backed by {brand}\'s satisfaction guarantee',
    ],
    suggestions: [
      'Add induction/gas/electric compatibility icons near the title',
      'Include a size comparison against common household items',
      'Show before/after cleaning shots to reinforce "easy to clean" claims',
      'Bundle with a recipe guide as a value-add for gifting season',
    ],
    competitors: [
      { name: 'HomeChef Supply', price: 32.99, rating: 4.5, reviews: 9800, sales: 5100, strengths: ['Strong brand trust', 'Good warranty terms'], weaknesses: ['Premium pricing'] },
      { name: 'KitchenPro Direct', price: 22.5, rating: 4.2, reviews: 6300, sales: 4400, strengths: ['Budget-friendly', 'Fast shipping'], weaknesses: ['Coating durability complaints'] },
      { name: 'DailyCook Store', price: 27.0, rating: 4.4, reviews: 4100, sales: 2700, strengths: ['Good reviews on durability'], weaknesses: ['Limited color options'] },
    ],
    opportunityScore: 77,
    research: { demand: 74, competition: 'Medium', trend: 71, avgPrice: 27.5, estSales: 3600, margin: '41%', risk: 'Low-Medium' },
    recommendation: 'Stable, less trend-dependent demand with good margins. A strong opportunity for sellers who can prove durability claims with video content and long-term reviews.',
  },

  beauty: {
    label: 'Beauty & Personal Care',
    keywords: ['serum', 'moisturizer', 'skincare', 'lipstick', 'makeup', 'cream', 'beauty', 'foundation', 'mascara', 'cleanser', 'sunscreen'],
    seoScore: 85,
    qualityScore: 88,
    keywords_list: ['dermatologist tested', 'cruelty free formula', 'hydrating skincare', 'all skin types', 'paraben free', 'daily use', 'clinically proven', 'lightweight formula'],
    tags: ['Skincare', 'Cruelty-Free', 'Dermatologist Tested', 'Best Seller', 'Clean Beauty'],
    descriptionTemplate: (title, brand) =>
      `${title} from ${brand} is formulated to fit seamlessly into any routine — lightweight, fast-absorbing, and gentle enough for daily use across skin types. Backed by clean, cruelty-free ingredients, it delivers visible results without the heavy routine overhaul.`,
    bullets: [
      'Lightweight, fast-absorbing formula for daily use',
      'Suitable for all skin types, including sensitive skin',
      'Cruelty-free and paraben-free ingredient list',
      'Dermatologist tested for safety and efficacy',
      'Noticeable results with consistent use over 2–4 weeks',
    ],
    suggestions: [
      'Add an ingredient spotlight section (key actives explained simply)',
      'Include before/after imagery with a consistent usage timeline',
      'Highlight certifications (cruelty-free, dermatologist tested) as badges',
      'Add a "how to use" step-by-step visual for routine placement',
    ],
    competitors: [
      { name: 'GlowLab Cosmetics', price: 28.0, rating: 4.6, reviews: 15300, sales: 7200, strengths: ['Strong ingredient transparency', 'Loyal customer base'], weaknesses: ['Higher price per ounce'] },
      { name: 'PureSkin Co.', price: 19.99, rating: 4.3, reviews: 8900, sales: 5600, strengths: ['Affordable entry price', 'Wide size range'], weaknesses: ['Fewer clinical claims'] },
      { name: 'Derma Direct', price: 34.5, rating: 4.5, reviews: 4200, sales: 2100, strengths: ['Dermatologist endorsements'], weaknesses: ['Limited retail availability'] },
    ],
    opportunityScore: 81,
    research: { demand: 89, competition: 'High', trend: 92, avgPrice: 27.5, estSales: 5000, margin: '52%', risk: 'Medium' },
    recommendation: 'High growth category with strong margins, but trust signals (certifications, dermatologist testing, real reviews) are the primary conversion lever — invest there first.',
  },

  generic: {
    label: 'General Merchandise',
    keywords: [],
    seoScore: 76,
    qualityScore: 79,
    keywords_list: ['everyday essential', 'high demand item', 'customer favorite', 'reliable quality', 'great value', 'top rated', 'versatile use', 'popular choice'],
    tags: ['Popular', 'Value Pick', 'Trending', 'Customer Favorite'],
    descriptionTemplate: (title, brand) =>
      `The ${title} by ${brand} is designed with everyday reliability in mind. Built to a consistent quality standard and priced to compete, it's a solid choice for buyers comparing options across a crowded category.`,
    bullets: [
      'Consistent quality control across every batch',
      'Competitively priced against similar listings',
      'Designed for everyday practical use',
      'Backed by {brand}\'s standard return policy',
      'Positive early feedback from verified buyers',
    ],
    suggestions: [
      'Narrow the category tags to something more specific for stronger SEO relevance',
      'Add lifestyle photography to increase click-through from search',
      'Collect and display verified review snippets in the listing',
      'A/B test the title with a benefit-driven phrase up front',
    ],
    competitors: [
      { name: 'Marketplace Direct', price: 29.99, rating: 4.3, reviews: 4200, sales: 2100, strengths: ['Established seller history'], weaknesses: ['Generic branding'] },
      { name: 'ValueStore', price: 21.5, rating: 4.1, reviews: 2600, sales: 1400, strengths: ['Lower price point'], weaknesses: ['Fewer reviews'] },
      { name: 'TrustedGoods Co.', price: 26.0, rating: 4.4, reviews: 1800, sales: 950, strengths: ['Strong customer service reputation'], weaknesses: ['Smaller catalog'] },
    ],
    opportunityScore: 68,
    research: { demand: 65, competition: 'Medium', trend: 60, avgPrice: 25.8, estSales: 1900, margin: '34%', risk: 'Medium' },
    recommendation: 'Moderate opportunity with no strong category tailwinds. Success will depend more on execution — pricing, imagery, and reviews — than on the category itself.',
  },
}

// Recent AI activity feed shown on the dashboard
export const recentActivity = [
  { id: 1, tool: 'AI Listing Optimizer', product: 'Dior Sauvage EDP 100ml', time: '12 minutes ago', status: 'Completed' },
  { id: 2, tool: 'Competitor Analyzer', product: 'Wireless Mouse', time: '48 minutes ago', status: 'Completed' },
  { id: 3, tool: 'Product Research', product: 'Non-Stick Frying Pan', time: '2 hours ago', status: 'Completed' },
  { id: 4, tool: 'AI Listing Optimizer', product: 'Hydrating Face Serum', time: '5 hours ago', status: 'Completed' },
  { id: 5, tool: 'Competitor Analyzer', product: 'Men\'s Denim Jacket', time: 'Yesterday', status: 'Completed' },
]

// Marketplace performance summary cards on the dashboard
export const marketplaceCards = [
  { name: 'Amazon', listings: 128, growth: '+12.4%', color: 'from-amber/30' },
  { name: 'Etsy', listings: 64, growth: '+6.1%', color: 'from-rose/30' },
  { name: 'eBay', listings: 92, growth: '+3.8%', color: 'from-cyan/30' },
  { name: 'Walmart', listings: 47, growth: '+9.2%', color: 'from-mint/30' },
]

export function detectCategory(productName = '') {
  const name = productName.toLowerCase()
  for (const [key, data] of Object.entries(categoryDatasets)) {
    if (key === 'generic') continue
    if (data.keywords.some((kw) => name.includes(kw))) {
      return key
    }
  }
  return 'generic'
}
