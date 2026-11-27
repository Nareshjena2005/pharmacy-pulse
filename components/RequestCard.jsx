'use client'
import StatusBadge from './StatusBadge'

export default function RequestCard({ request }) {
  const { id, medicineName, category, quantity, requestDate, expectedAvailability, status } = request

  return (
    <div className="card p-5 hover:shadow-cardHover transition-all duration-200">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="font-bold text-gray-900 text-base">{medicineName}</h3>
            <span className="text-xs text-orange-600 font-medium bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">{category}</span>
          </div>
          <div className="text-xs font-mono text-gray-400 mb-3">{id}</div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Quantity</div>
              <div className="font-semibold text-gray-900">{quantity} unit{quantity > 1 ? 's' : ''}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Requested</div>
              <div className="font-semibold text-gray-900">{requestDate}</div>
            </div>
            {expectedAvailability && (
              <div className="col-span-2">
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Expected Availability</div>
                <div className="font-semibold text-gray-900">{expectedAvailability}</div>
              </div>
            )}
          </div>
        </div>
        <StatusBadge status={status} />
      </div>
    </div>
  )
}
