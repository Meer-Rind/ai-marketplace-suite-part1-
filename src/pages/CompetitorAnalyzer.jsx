import { useState } from 'react'
import { Radar, RotateCcw, TrendingUp, TrendingDown, Star, ShoppingBag } from 'lucide-react'
import Layout from '../components/Layout'
import Card from '../components/Card'
import CopyButton from '../components/CopyButton'
import ScoreBar, { SuccessBanner } from '../components/ScoreBar'
import { InlineLoader } from '../components/LoadingState'
import { marketplaces } from '../data/mockData'
import { generateCompetitorAnalysis } from '../utils/generators'

const initialForm = { marketplace: marketplaces[0], productName: '' }

export default function CompetitorAnalyzer() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.productName.trim()) {
      setError('Please enter a product name to analyze.')
      return
    }
    setLoading(true)
    setResult(null)
    setTimeout(() => {
      setResult(generateCompetitorAnalysis(form))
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
      `Product: ${result.productName} (${result.marketplace})`,
      `Category: ${result.category}`,
      `Opportunity Score: ${result.opportunityScore}/100`,
      '',
      ...result.competitors.map(
        (c) =>
          `${c.name}\n  Price: $${c.price}\n  Rating: ${c.rating}★\n  Reviews: ${c.reviews.toLocaleString()}\n  Est. Sales/mo: ${c.sales.toLocaleString()}\n  Strengths: ${c.strengths.join(', ')}\n  Weaknesses: ${c.weaknesses.join(', ')}\n`
      ),
    ].join('\n')
  }

  return (
    <Layout title="Competitor Analyzer" subtitle="See how top sellers price, position and perform">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-2 h-fit" title="Analyze Competitors" subtitle="Enter a marketplace and product to compare">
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
              <label className="label-text">Product Name</label>
              <input
                name="productName"
                value={form.productName}
                onChange={handleChange}
                placeholder="e.g. Wireless Mouse"
                className="input-field"
              />
            </div>

            {error && <p className="text-xs font-medium text-rose">{error}</p>}

            <div className="mt-2 flex items-center gap-3">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                <Radar size={16} />
                {loading ? 'Analyzing…' : 'Analyze Competitors'}
              </button>
              <button type="button" onClick={handleReset} className="btn-secondary">
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </form>
        </Card>

        <div className="xl:col-span-3">
          {loading && (
            <Card>
              <InlineLoader label="Scanning competitor listings…" />
            </Card>
          )}

          {!loading && !result && (
            <Card className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-cyan">
                <Radar size={24} />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-300">Competitor insights will appear here</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Enter a product name and marketplace to see how top sellers stack up.
              </p>
            </Card>
          )}

          {!loading && result && (
            <div className="flex flex-col gap-6">
              <SuccessBanner message="Competitor analysis complete" />

              <Card
                title={`${result.productName}`}
                subtitle={`${result.category} · ${result.marketplace}`}
                action={<CopyButton getText={copyText} />}
              >
                <ScoreBar label="Market Opportunity Score" score={result.opportunityScore} suffix="/100" />
              </Card>

              <div className="flex flex-col gap-4">
                {result.competitors.map((c, i) => (
                  <Card key={c.name}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300">
                          <ShoppingBag size={17} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-100">{c.name}</p>
                          <p className="text-xs text-slate-500">Competitor #{i + 1}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber">
                        <Star size={14} className="fill-amber" />
                        <span className="text-sm font-semibold">{c.rating}</span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5">
                        <p className="text-xs text-slate-500">Price</p>
                        <p className="mt-0.5 font-display text-sm font-semibold text-white">${c.price}</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5">
                        <p className="text-xs text-slate-500">Reviews</p>
                        <p className="mt-0.5 font-display text-sm font-semibold text-white">{c.reviews.toLocaleString()}</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5">
                        <p className="text-xs text-slate-500">Est. Sales/mo</p>
                        <p className="mt-0.5 font-display text-sm font-semibold text-white">{c.sales.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-mint">
                          <TrendingUp size={13} /> Strengths
                        </p>
                        <ul className="flex flex-col gap-1">
                          {c.strengths.map((s) => (
                            <li key={s} className="text-xs text-slate-400">• {s}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-rose">
                          <TrendingDown size={13} /> Weaknesses
                        </p>
                        <ul className="flex flex-col gap-1">
                          {c.weaknesses.map((w) => (
                            <li key={w} className="text-xs text-slate-400">• {w}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
