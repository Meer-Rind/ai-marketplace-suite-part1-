import { useState } from 'react'
import { LineChart, RotateCcw, Gauge, DollarSign, ShieldAlert, Sparkle } from 'lucide-react'
import Layout from '../components/Layout'
import Card from '../components/Card'
import CopyButton from '../components/CopyButton'
import ScoreBar, { SuccessBanner } from '../components/ScoreBar'
import { InlineLoader } from '../components/LoadingState'
import { marketplaces } from '../data/mockData'
import { generateProductResearch } from '../utils/generators'

const initialForm = { marketplace: marketplaces[0], productName: '' }

const riskColor = {
  Low: 'text-mint border-mint/20 bg-mint/10',
  'Low-Medium': 'text-mint border-mint/20 bg-mint/10',
  Medium: 'text-amber border-amber/20 bg-amber/10',
  'Medium-High': 'text-amber border-amber/20 bg-amber/10',
  High: 'text-rose border-rose/20 bg-rose/10',
}

export default function ProductResearch() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.productName.trim()) {
      setError('Please enter a product name to research.')
      return
    }
    setLoading(true)
    setResult(null)
    setTimeout(() => {
      setResult(generateProductResearch(form))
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
      `Demand Score: ${result.demandScore}/100`,
      `Competition: ${result.competition}`,
      `Trend Score: ${result.trendScore}/100`,
      `Average Price: $${result.avgPrice}`,
      `Estimated Sales/mo: ${result.estSales.toLocaleString()}`,
      `Profit Margin: ${result.profitMargin}`,
      `Risk Level: ${result.riskLevel}`,
      '',
      `AI Recommendation:\n${result.recommendation}`,
    ].join('\n')
  }

  return (
    <Layout title="Product Research" subtitle="Validate demand, competition and profitability before you list">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-2 h-fit" title="Research a Product" subtitle="Enter a marketplace and product to validate">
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
                placeholder="e.g. Non-Stick Frying Pan"
                className="input-field"
              />
            </div>

            {error && <p className="text-xs font-medium text-rose">{error}</p>}

            <div className="mt-2 flex items-center gap-3">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                <LineChart size={16} />
                {loading ? 'Researching…' : 'Research Product'}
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
              <InlineLoader label="Modeling demand and profitability…" />
            </Card>
          )}

          {!loading && !result && (
            <Card className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-mint">
                <LineChart size={24} />
              </div>
              <p className="mt-4 text-sm font-medium text-slate-300">Research results will appear here</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Enter a product to validate demand, trend momentum and profitability.
              </p>
            </Card>
          )}

          {!loading && result && (
            <div className="flex flex-col gap-6">
              <SuccessBanner message="Product research complete" />

              <Card
                title={result.productName}
                subtitle={`${result.category} · ${result.marketplace}`}
                action={<CopyButton getText={copyText} />}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <ScoreBar label="Demand Score" score={result.demandScore} suffix="/100" />
                  <ScoreBar label="Trend Score" score={result.trendScore} suffix="/100" />
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="glass-card p-4">
                  <Gauge size={16} className="text-cyan" />
                  <p className="mt-2 text-xs text-slate-500">Competition</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-white">{result.competition}</p>
                </div>
                <div className="glass-card p-4">
                  <DollarSign size={16} className="text-mint" />
                  <p className="mt-2 text-xs text-slate-500">Avg. Price</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-white">${result.avgPrice}</p>
                </div>
                <div className="glass-card p-4">
                  <Sparkle size={16} className="text-amber" />
                  <p className="mt-2 text-xs text-slate-500">Profit Margin</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-white">{result.profitMargin}</p>
                </div>
                <div className="glass-card p-4">
                  <ShieldAlert size={16} className="text-rose" />
                  <p className="mt-2 text-xs text-slate-500">Risk Level</p>
                  <span className={`mt-1 inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${riskColor[result.riskLevel] || riskColor.Medium}`}>
                    {result.riskLevel}
                  </span>
                </div>
              </div>

              <Card title="Estimated Monthly Sales">
                <p className="font-display text-2xl font-semibold text-white">
                  {result.estSales.toLocaleString()} <span className="text-sm font-normal text-slate-500">units / month</span>
                </p>
              </Card>

              <Card title="AI Recommendation" action={<Sparkle size={16} className="text-accent-light" />}>
                <p className="text-sm leading-relaxed text-slate-400">{result.recommendation}</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
