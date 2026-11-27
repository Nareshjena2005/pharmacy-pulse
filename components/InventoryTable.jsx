'use client'
import StatusBadge from './StatusBadge'

export default function InventoryTable({ medicines, onEdit, onDelete, onUpdateStock, canDelete = true }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Medicine</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Category</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Stock</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Expiry</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
            <th className="text-left px-5 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {medicines.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-12 text-center text-gray-400">
                <div className="text-3xl mb-2">💊</div>
                <div className="font-medium">No medicines found</div>
              </td>
            </tr>
          )}
          {medicines.map(med => (
            <tr key={med.id} className="hover:bg-orange-50 transition-colors bg-white">
              <td className="px-5 py-4">
                <div className="font-semibold text-gray-900">{med.name}</div>
                <div className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{med.description}</div>
              </td>
              <td className="px-5 py-4">
                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                  {med.category}
                </span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        med.status === 'available' ? 'bg-orange-500' :
                        med.status === 'low' ? 'bg-amber-500' : 'bg-red-400'
                      }`}
                      style={{ width: `${Math.min((med.stock / 60) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="font-semibold text-gray-900">{med.stock}</span>
                </div>
              </td>
              <td className="px-5 py-4 text-gray-500">{med.expiryDate}</td>
              <td className="px-5 py-4"><StatusBadge status={med.status} /></td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(med)}
                    className="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onUpdateStock(med)}
                    className="px-3 py-1.5 text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    Stock
                  </button>
                  {canDelete ? (
                    <button
                      onClick={() => onDelete(med.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      Delete
                    </button>
                  ) : (
                    <span
                      title="Delete restricted to Pharmacy Manager (ADMIN001)"
                      className="px-2.5 py-1.5 text-[11px] text-gray-400 bg-gray-50 border border-gray-200 rounded-lg cursor-not-allowed"
                    >
                      Delete (Restricted)
                    </span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
