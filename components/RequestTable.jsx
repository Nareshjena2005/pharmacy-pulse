'use client'
import StatusBadge from './StatusBadge'

export default function RequestTable({ requests, onStatusChange, showActions = false }) {
  const nextStatus = {
    pending: 'approved',
    approved: 'restocked',
    restocked: 'ready',
    ready: 'collected',
  }

  const actionLabel = {
    pending: 'Approve',
    approved: 'Mark Restocked',
    restocked: 'Mark Ready',
    ready: 'Mark Collected',
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Medicine</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Student</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Qty</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Date</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
            {showActions && <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Action</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {requests.length === 0 && (
            <tr>
              <td colSpan={showActions ? 6 : 5} className="px-5 py-12 text-center text-gray-400">
                <div className="text-3xl mb-2">📋</div>
                <div className="font-medium">No requests found</div>
              </td>
            </tr>
          )}
          {requests.map(req => (
            <tr key={req.id} className="hover:bg-orange-50/60 transition-colors bg-white group">
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <div className="font-semibold text-gray-900">{req.medicineName}</div>
                  {req.status === 'pending' && (
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping flex-shrink-0" title="Active pending" />
                  )}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{req.category} · <span className="font-mono">{req.id}</span></div>
                {req.reason && (
                  <div className="text-xs text-gray-500 mt-1 italic max-w-xs truncate" title={req.reason}>
                    &ldquo;{req.reason}&rdquo;
                  </div>
                )}
              </td>
              <td className="px-5 py-4">
                <div className="font-medium text-gray-900">{req.studentName}</div>
                <div className="text-xs text-gray-400 font-mono">{req.studentId}</div>
              </td>
              <td className="px-5 py-4 font-bold text-gray-900">
                {req.quantity}
              </td>
              <td className="px-5 py-4 text-gray-500 whitespace-nowrap text-xs">
                {req.requestDate}
              </td>
              <td className="px-5 py-4 whitespace-nowrap">
                <StatusBadge status={req.status} />
              </td>
              {showActions && (
                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    {req.status !== 'collected' && req.status !== 'rejected' && nextStatus[req.status] && (
                      <button
                        onClick={() => onStatusChange(req.id, nextStatus[req.status])}
                        className="px-3 py-1.5 bg-orange-500 text-white text-xs font-semibold rounded-lg hover:bg-orange-600 active:bg-orange-700 transition-colors shadow-sm flex items-center gap-1"
                      >
                        <span>{actionLabel[req.status]}</span>
                        <span>→</span>
                      </button>
                    )}
                    {req.status === 'pending' && (
                      <button
                        onClick={() => onStatusChange(req.id, 'rejected')}
                        className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                      >
                        Reject
                      </button>
                    )}
                    {(req.status === 'collected' || req.status === 'rejected') && (
                      <span className="text-xs text-gray-400 italic">Completed</span>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
