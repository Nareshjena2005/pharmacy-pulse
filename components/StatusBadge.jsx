'use client'

export default function StatusBadge({ status }) {
  const configs = {
    available:  { label: 'Available',          dot: 'bg-orange-500', className: 'badge-available' },
    low:        { label: 'Low Stock',          dot: 'bg-amber-500',  className: 'badge-low' },
    unavailable:{ label: 'Unavailable',        dot: 'bg-red-500',    className: 'badge-unavailable' },
    pending:    { label: 'Pending',            dot: 'bg-gray-400',   className: 'badge-pending' },
    approved:   { label: 'Approved',           dot: 'bg-blue-500',   className: 'badge-approved' },
    restocked:  { label: 'Restocked',          dot: 'bg-purple-500', className: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200' },
    ready:      { label: 'Ready for Pickup',   dot: 'bg-orange-500', className: 'badge-ready' },
    collected:  { label: 'Collected',          dot: 'bg-green-500',  className: 'badge-collected' },
    rejected:   { label: 'Rejected',           dot: 'bg-red-500',    className: 'badge-rejected' },
  }

  const cfg = configs[status] || { label: status, dot: 'bg-gray-400', className: 'badge-pending' }

  return (
    <span className={cfg.className}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} flex-shrink-0`}></span>
      {cfg.label}
    </span>
  )
}
