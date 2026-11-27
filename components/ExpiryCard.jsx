'use client'

export default function ExpiryCard({ medicine }) {
  const { name, stock, expiryDate, status } = medicine

  const getDaysUntilExpiry = () => {
    const today = new Date('2026-11-14')
    const expiry = new Date(expiryDate)
    const diff = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))
    return diff
  }

  const days = getDaysUntilExpiry()

  const urgencyConfig = days <= 30
    ? { color: 'border-red-300 bg-red-50', badge: 'bg-red-100 text-red-700', icon: '🔴', label: 'Critical' }
    : days <= 60
    ? { color: 'border-orange-300 bg-orange-50', badge: 'bg-orange-100 text-orange-700', icon: '🟠', label: 'Warning' }
    : { color: 'border-amber-200 bg-amber-50', badge: 'bg-amber-100 text-amber-700', icon: '🟡', label: 'Monitor' }

  return (
    <div className={`rounded-2xl border-2 p-5 ${urgencyConfig.color} transition-all hover:shadow-md`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
            💊
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-base">{name}</h3>
            <p className="text-sm text-gray-500">{stock} units remaining</p>
          </div>
        </div>
        <div className={`text-xs font-bold px-2.5 py-1 rounded-full ${urgencyConfig.badge}`}>
          {urgencyConfig.icon} {urgencyConfig.label}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Expires</div>
          <div className="font-bold text-gray-900 mt-0.5">{expiryDate}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Days left</div>
          <div className={`text-2xl font-extrabold mt-0.5 ${
            days <= 30 ? 'text-red-600' : days <= 60 ? 'text-orange-600' : 'text-amber-600'
          }`}>
            {days}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 w-full h-1.5 bg-white/60 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            days <= 30 ? 'bg-red-500' : days <= 60 ? 'bg-orange-500' : 'bg-amber-500'
          }`}
          style={{ width: `${Math.min((days / 90) * 100, 100)}%` }}
        />
      </div>
    </div>
  )
}
