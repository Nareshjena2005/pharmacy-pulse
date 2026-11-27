'use client'
import { useRequests } from '../context/RequestContext'

export default function StaffToastContainer() {
  const { toasts, removeToast } = useRequests()

  if (!toasts || toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-white border-2 border-orange-500 rounded-2xl shadow-2xl p-4 transition-all duration-300 transform translate-y-0 opacity-100 flex items-start gap-3.5 animate-bounce-short"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center text-xl flex-shrink-0 shadow-orange">
            <span className="animate-pulse">🔔</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <h4 className="text-sm font-bold text-gray-900 tracking-tight flex items-center gap-1.5">
                {toast.title}
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
              </h4>
              <span className="text-[10px] text-gray-400 font-medium">{toast.timestamp}</span>
            </div>

            <p className="text-xs text-gray-600 mt-1 leading-relaxed font-medium">
              {toast.message}
            </p>

            {toast.request && (
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[11px] font-semibold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md">
                  {toast.request.id}
                </span>
                <span className="text-[11px] text-gray-400">
                  Status: <strong className="text-gray-700">Pending</strong>
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-gray-400 hover:text-gray-700 p-1 rounded-lg transition-colors"
            title="Dismiss"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}
