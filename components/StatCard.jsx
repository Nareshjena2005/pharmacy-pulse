'use client'

export default function StatCard({ icon, label, value, accent = false, sub }) {
  return (
    <div className={`card p-5 flex items-start gap-4 ${accent ? 'border-orange-200 bg-orange-50' : ''}`}>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
        accent ? 'bg-orange-500 shadow-orange' : 'bg-orange-50'
      }`}>
        <span>{icon}</span>
      </div>
      <div>
        <div className={`text-2xl font-extrabold ${accent ? 'text-orange-600' : 'text-gray-900'}`}>{value}</div>
        <div className="text-sm font-medium text-gray-500 mt-0.5">{label}</div>
        {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
      </div>
    </div>
  )
}
