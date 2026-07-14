import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  Radar,
  LineChart as LineChartIcon,
  Package,
  TrendingUp,
  Eye,
  Zap,
  ArrowUpRight,
  Store,
} from 'lucide-react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js'
import Layout from '../components/Layout'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import { recentActivity, marketplaceCards } from '../data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'AI Generations',
      data: [42, 58, 51, 70, 65, 88, 94],
      borderColor: '#8b7bff',
      backgroundColor: (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 220)
        gradient.addColorStop(0, 'rgba(109,91,255,0.35)')
        gradient.addColorStop(1, 'rgba(109,91,255,0)')
        return gradient
      },
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointBackgroundColor: '#8b7bff',
      borderWidth: 2.5,
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#15181e',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
      titleColor: '#94a3b8',
      bodyColor: '#f1f5f9',
      padding: 10,
      displayColors: false,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#64748b', font: { size: 11 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: '#64748b', font: { size: 11 } },
    },
  },
}

const quickActions = [
  { label: 'Optimize a Listing', to: '/listing-optimizer', icon: Sparkles, accent: 'from-accent to-accent-dark' },
  { label: 'Analyze Competitors', to: '/competitor-analyzer', icon: Radar, accent: 'from-cyan to-blue-600' },
  { label: 'Research a Product', to: '/product-research', icon: LineChartIcon, accent: 'from-mint to-emerald-600' },
]

export default function Dashboard() {
  const stats = useMemo(
    () => [
      { label: 'Active Listings', value: '331', delta: '+8.2%', icon: Package, accent: 'accent' },
      { label: 'AI Generations (30d)', value: '2,481', delta: '+24.6%', icon: Sparkles, accent: 'cyan' },
      { label: 'Avg. SEO Score', value: '86.4', delta: '+3.1 pts', icon: TrendingUp, accent: 'mint' },
      { label: 'Listing Views', value: '48.2K', delta: '+11.7%', icon: Eye, accent: 'amber' },
    ],
    []
  )

  return (
    <Layout title="Dashboard" subtitle="Welcome back — here's what's happening across your stores">
      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Chart + Quick actions */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="AI Generation Activity"
          subtitle="Requests processed across all tools this week"
          action={
            <span className="pill">
              <Zap size={12} className="text-accent-light" /> Live
            </span>
          }
        >
          <div className="h-56">
            <Line data={chartData} options={chartOptions} />
          </div>
        </Card>

        <Card title="Quick Actions" subtitle="Jump straight into a tool">
          <div className="flex flex-col gap-3">
            {quickActions.map(({ label, to, icon: Icon, accent }) => (
              <Link
                key={label}
                to={to}
                className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-all duration-200 hover:border-white/10 hover:bg-white/[0.05]"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${accent} shadow-glow`}>
                  <Icon size={17} className="text-white" />
                </div>
                <span className="flex-1 text-sm font-medium text-slate-200">{label}</span>
                <ArrowUpRight size={16} className="text-slate-600 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-300" />
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity + Marketplace cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Recent AI Activity" subtitle="Latest tool runs across your workspace">
          <div className="divide-y divide-white/[0.05]">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-accent-light">
                    <Sparkles size={15} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{a.tool}</p>
                    <p className="text-xs text-slate-500">{a.product}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="pill !text-mint !border-mint/20 !bg-mint/10">{a.status}</span>
                  <p className="mt-1 text-[11px] text-slate-600">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Marketplace Reach" subtitle="Listings by platform">
          <div className="flex flex-col gap-3">
            {marketplaceCards.map((m) => (
              <div key={m.name} className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                <div className={`absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br ${m.color} to-transparent blur-xl`} />
                <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300">
                  <Store size={16} />
                </div>
                <div className="relative flex-1">
                  <p className="text-sm font-medium text-slate-200">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.listings} listings</p>
                </div>
                <span className="relative text-xs font-semibold text-mint">{m.growth}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  )
}
