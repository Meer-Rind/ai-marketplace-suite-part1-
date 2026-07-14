import { useState } from 'react'
import { Sparkles, RotateCcw, Tag, ListChecks, Lightbulb, Hash } from 'lucide-react'
import Layout from '../components/Layout'
import Card from '../components/Card'
import CopyButton from '../components/CopyButton'
import ScoreBar, { SuccessBanner } from '../components/ScoreBar'
import { InlineLoader } from '../components/LoadingState'
import { marketplaces, categories } from '../data/mockData'
import { generateListingOptimization } from '../utils/generators'

const initialForm = {
  marketplace: marketplaces[0],
  title: '',
  brand: '',
  category: categories[0],
}

export default function ListingOptimizer() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.title.trim() || !form.brand.trim()) {
      setError('Please enter both a product title and a brand to continue.')
      return
    }

    setLoading(true)
    setResult(null)

    // Simulate AI processing time
    setTimeout(() => {
      const output = generateListingOptimization(form)
      setResult(output)
      setLoading(false)
    }, 1200)
  }

  const handleReset = () => {
    setForm(initialForm)
    setResult(null)
    setError('')
  }

  const copyText = () => {
    if (!result) return ''
    return [
      `Optimized Title: ${result.optimizedTitle}`,
      `SEO Score: ${result.seoScore}/100`,
      `Listing Quality Score: ${result.qualityScore}/100`,
      '',
      `Description:\n${result.description}`,
      '',
      `Bullet Points:\n${result.bullets.map((b) => `• ${b}`).join('\n')}`,
      '',
      `Keywords: ${result.keywords.join(', ')}`,
      `Tags: ${result.tags.join(', ')}`,
      '',
      `Improvement Suggestions:\n${result.suggestions.map((s) => `- ${s}`).join('\n')}`,
    ].join('\n')
  }

  return (
    <Layout title="AI Listing Optimizer" subtitle="Generate SEO-optimized titles, descriptions and keywords">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Form */}
        <Card className="xl:col-span-2 h-fit" title="Product Details" subtitle="Tell us about the listing you want to optimize">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="label-text">Marketplace</label>
              <select name="marketplace" value={form.marketplace} onChange={handleChange} className="input-field">
                {marketplaces.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-text">Product Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Dior Sauvage Eau de Parfum 100ml"
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Brand</label>
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="e.g. Dior"
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {error && <p className="text-xs font-medium text-rose">{error}</p>}

            <div className="mt-2 flex items-center gap-3">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                <Sparkles size={16} />
                {loading ? 'Generating…' : 'Generate Optimization'}
              </button>
              <button type="button" onClick={handleReset} className="btn-secondary">
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </form>
        </Card>

        {/* Results */}
        <div className="xl:col-span-3">
          {loading && (
            <Card>
              <InlineLoader label="Optimizing your listing with AI…" />
            </Card>
          )}

          {!loading && !result && (
            <Card className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-accent-light">
                <Sparkles size={24} />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-300">Your optimized listing will appear here</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Fill in the product details and click generate to see AI-powered results.
              </p>
            </Card>
          )}

          {!loading && result && (
            <div className="flex flex-col gap-6">
              <SuccessBanner message="Listing optimized successfully" />

              <Card
                title="Optimized Title"
                subtitle={`${result.category} · ${result.marketplace}`}
                action={<CopyButton getText={copyText} />}
              >
                <p className="font-display text-lg font-semibold leading-snug text-white">
                  {result.optimizedTitle}
                </p>
              </Card>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card title="SEO Score">
                  <ScoreBar label="Search visibility" score={result.seoScore} suffix="/100" />
                </Card>
                <Card title="Listing Quality Score">
                  <ScoreBar label="Overall quality" score={result.qualityScore} suffix="/100" />
                </Card>
              </div>

              <Card title="Description">
                <p className="text-sm leading-relaxed text-slate-400">{result.description}</p>
              </Card>

              <Card title="Bullet Points" action={<ListChecks size={16} className="text-slate-500" />}>
                <ul className="flex flex-col gap-2.5">
                  {result.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
                      {b}
                    </li>
                  ))}
                </ul>
              </Card>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card title="Keywords" action={<Hash size={16} className="text-slate-500" />}>
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.map((k) => (
                      <span key={k} className="pill">{k}</span>
                    ))}
                  </div>
                </Card>
                <Card title="Tags" action={<Tag size={16} className="text-slate-500" />}>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((t) => (
                      <span key={t} className="pill !border-accent/20 !bg-accent/10 !text-accent-light">{t}</span>
                    ))}
                  </div>
                </Card>
              </div>

              <Card title="Improvement Suggestions" action={<Lightbulb size={16} className="text-amber" />}>
                <ul className="flex flex-col gap-2.5">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber/15 text-[10px] font-bold text-amber">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
