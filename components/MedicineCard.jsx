'use client'
import Link from 'next/link'
import StatusBadge from './StatusBadge'

const categoryIcons = {
  'Pain Relief': '💊',
  'Cold & Flu': '🤧',
  'Vitamins': '🌿',
  'Allergy': '🌸',
  'First Aid': '🩹',
  'Antibiotics': '💉',
  'Digestive': '🫃',
}

export default function MedicineCard({ medicine }) {
  const { id, name, category, stock, status, description } = medicine
  const icon = categoryIcons[category] || '💊'

  return (
    <div className="card p-5 hover:shadow-cardHover transition-all duration-200 hover:-translate-y-0.5 group flex flex-col">
      {/* Icon + Status */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl group-hover:bg-orange-100 transition-colors">
          {icon}
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Info */}
      <div className="flex-1">
        <h3 className="font-bold text-gray-900 text-lg mb-1">{name}</h3>
        <p className="text-xs text-orange-600 font-semibold uppercase tracking-wider mb-2">{category}</p>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{description}</p>
      </div>

      {/* Stock */}
      <div className="mt-4 mb-4 flex items-center gap-2">
        <div className={`flex-1 h-1.5 rounded-full overflow-hidden bg-gray-100`}>
          <div
            className={`h-full rounded-full transition-all ${
              status === 'available' ? 'bg-orange-500' :
              status === 'low' ? 'bg-amber-500' : 'bg-red-300'
            }`}
            style={{ width: `${Math.min((stock / 60) * 100, 100)}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-gray-500 whitespace-nowrap">
          {stock > 0 ? `${stock} units` : 'Out of stock'}
        </span>
      </div>

      {/* CTA */}
      <Link
        href={`/student/medicines/${id}`}
        className="btn-outline w-full justify-center text-sm py-2.5"
      >
        View Details
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  )
}
