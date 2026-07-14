import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ListingOptimizer from './pages/ListingOptimizer'
import CompetitorAnalyzer from './pages/CompetitorAnalyzer'
import ProductResearch from './pages/ProductResearch'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/listing-optimizer" element={<ListingOptimizer />} />
      <Route path="/competitor-analyzer" element={<CompetitorAnalyzer />} />
      <Route path="/product-research" element={<ProductResearch />} />
    </Routes>
  )
}
