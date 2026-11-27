'use client'
import { useState, useMemo } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SearchBar from '../../components/SearchBar'
import CategoryFilter from '../../components/CategoryFilter'
import MedicineCard from '../../components/MedicineCard'
import { medicines, categories } from '../../data/medicines'
import { useAuth } from '../../context/AuthContext'

export default function StudentPage() {
  const { studentUser } = useAuth()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [stockFilter, setStockFilter] = useState('all')

  const filtered = useMemo(() => {
    return medicines.filter(m => {
      const matchesQuery =
        !query ||
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.category.toLowerCase().includes(query.toLowerCase()) ||
        m.description.toLowerCase().includes(query.toLowerCase())

      const matchesCategory = activeCategory === 'All' || m.category === activeCategory

      const matchesStock =
        stockFilter === 'all' ||
        (stockFilter === 'available' && m.status === 'available') ||
        (stockFilter === 'low' && m.status === 'low') ||
        (stockFilter === 'unavailable' && m.status === 'unavailable')

      return matchesQuery && matchesCategory && matchesStock
    })
  }, [query, activeCategory, stockFilter])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-2">Student Portal</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
            {studentUser ? `Welcome, ${studentUser.fullName.split(' ')[0]}!` : 'Find Your Medicine'}
          </h1>
          <p className="text-orange-100 text-base">Check availability before walking to the campus pharmacy.</p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Quick Nav */}
        <div className="flex flex-wrap gap-3 mb-8">
          <QuickNavCard href="/student/pickup" icon="📱" label="Digital Pickup QR Pass" desc="View scannable QR code & counter status" />
          <QuickNavCard href="/student/requests" icon="📋" label="My Requests" desc="Track your restock requests & passes" />
          <QuickNavCard href="/student/profile" icon="👤" label="My Profile" desc="View your account details" />
        </div>

        {/* Search & Filters */}
        <div className="card p-6 mb-8">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search medicine, category or name..."
          />
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <CategoryFilter
                categories={categories}
                active={activeCategory}
                onSelect={setActiveCategory}
              />
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Stock:</span>
              {['all', 'available', 'low', 'unavailable'].map(s => (
                <button
                  key={s}
                  onClick={() => setStockFilter(s)}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-all ${
                    stockFilter === s
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'border-gray-200 text-gray-600 hover:border-orange-400 hover:text-orange-600 bg-white'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between mb-5">
          <div className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">{filtered.length}</span> medicine{filtered.length !== 1 ? 's' : ''}
            {query && <span> for &ldquo;<span className="text-orange-600">{query}</span>&rdquo;</span>}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-orange-600 font-semibold">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            Live stock data
          </div>
        </div>

        {/* Medicine Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(med => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
        ) : (
          <div className="card py-20 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No medicines found</h3>
            <p className="text-gray-500 mb-6">Try a different search term or category</p>
            <button onClick={() => { setQuery(''); setActiveCategory('All'); setStockFilter('all') }} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

function QuickNavCard({ href, icon, label, desc }) {
  return (
    <a href={href} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-3.5 hover:border-orange-400 hover:shadow-sm hover:bg-orange-50 transition-all group">
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="font-semibold text-gray-900 text-sm group-hover:text-orange-600 transition-colors">{label}</div>
        <div className="text-xs text-gray-400">{desc}</div>
      </div>
      <svg className="w-4 h-4 text-gray-400 group-hover:text-orange-500 ml-auto transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  )
}
