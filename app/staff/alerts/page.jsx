'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import ExpiryCard from '../../../components/ExpiryCard'
import { medicines } from '../../../data/medicines'

const expiryFilters = [
  { label: 'All', key: 'all' },
  { label: '30 Days', key: '30' },
  { label: '60 Days', key: '60' },
  { label: '90 Days', key: '90' },
]

export default function AlertsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [filter, setFilter] = useState('all')

  const getDays = (expiryDate) => {
    return Math.ceil((new Date(expiryDate) - new Date('2026-11-14')) / (1000 * 60 * 60 * 24))
  }

  const expiringMeds = medicines
    .map(m => ({ ...m, daysLeft: getDays(m.expiryDate) }))
    .filter(m => m.daysLeft <= 90)
    .sort((a, b) => a.daysLeft - b.daysLeft)

  const filtered = filter === 'all' ? expiringMeds : expiringMeds.filter(m => m.daysLeft <= parseInt(filter))

  const critical = expiringMeds.filter(m => m.daysLeft <= 30).length
  const warning = expiringMeds.filter(m => m.daysLeft > 30 && m.daysLeft <= 60).length
  const monitor = expiringMeds.filter(m => m.daysLeft > 60 && m.daysLeft <= 90).length

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 shadow-sm">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Expiry Alerts</h1>
            <p className="text-sm text-gray-400 hidden sm:block">Medicines expiring within the next 90 days.</p>
          </div>
        </header>

        <main className="flex-1 p-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-center">
              <div className="text-2xl font-extrabold text-red-600">{critical}</div>
              <div className="text-xs text-red-600 font-semibold mt-0.5">🔴 Critical (≤30d)</div>
            </div>
            <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-4 text-center">
              <div className="text-2xl font-extrabold text-orange-600">{warning}</div>
              <div className="text-xs text-orange-600 font-semibold mt-0.5">🟠 Warning (≤60d)</div>
            </div>
            <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 text-center">
              <div className="text-2xl font-extrabold text-amber-600">{monitor}</div>
              <div className="text-xs text-amber-600 font-semibold mt-0.5">🟡 Monitor (≤90d)</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-6">
            {expiryFilters.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  filter === f.key
                    ? 'bg-orange-500 text-white border-orange-500 shadow-orange'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'
                }`}
              >
                {f.label}
                {f.key !== 'all' && (
                  <span className={`ml-1.5 text-xs font-bold px-1.5 py-0.5 rounded-full ${filter === f.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {expiringMeds.filter(m => m.daysLeft <= parseInt(f.key)).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Alert Info Banner */}
          {critical > 0 && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl flex items-start gap-3">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <div className="font-bold text-red-700">Immediate Action Required</div>
                <div className="text-sm text-red-600 mt-0.5">
                  {critical} medicine{critical > 1 ? 's are' : ' is'} expiring within 30 days. Please review and take action immediately.
                </div>
              </div>
            </div>
          )}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(med => (
                <ExpiryCard key={med.id} medicine={med} />
              ))}
            </div>
          ) : (
            <div className="card py-16 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No alerts found</h3>
              <p className="text-gray-500">No medicines expiring within the selected timeframe.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
