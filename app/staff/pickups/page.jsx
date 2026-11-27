'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import StatusBadge from '../../../components/StatusBadge'
import { useRequests } from '../../../context/RequestContext'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

export default function PickupsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchCode, setSearchCode] = useState('')
  const { requests, updateRequestStatus } = useRequests()
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const pickupOrders = requests.filter(r => r.status === 'ready' || r.status === 'collected')

  const filtered = pickupOrders.filter(r => {
    if (!searchCode) return true
    const q = searchCode.toLowerCase()
    return (
      (r.pickupCode && r.pickupCode.toLowerCase().includes(q)) ||
      r.studentName.toLowerCase().includes(q) ||
      r.studentId.includes(q) ||
      r.medicineName.toLowerCase().includes(q)
    )
  })

  const readyOrders = filtered.filter(r => r.status === 'ready')
  const collectedOrders = filtered.filter(r => r.status === 'collected')

  const handleMarkCollected = (id) => {
    updateRequestStatus(id, 'collected')
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <StaffToastContainer />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">Pickup Counter Management</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                  {readyOrders.length} Waiting at Counter
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Verify student pickup codes and issue ready medicines at Counter 2.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/staff/verify-qr"
              className="btn-primary text-xs py-2 px-3 shadow-orange flex items-center gap-1.5"
            >
              <span>📲</span>
              <span>Scan / Verify QR</span>
            </a>
            <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 hidden sm:block">
              Role: <strong className="text-orange-600">{config?.roleTitle}</strong>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card p-5 bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-orange">
              <div className="text-xs font-bold uppercase tracking-wider text-orange-100 mb-1">Ready for Collection</div>
              <div className="text-4xl font-extrabold">{readyOrders.length}</div>
              <p className="text-xs text-orange-100 mt-1">Students notified with pickup code</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Completed Pickups Today</div>
              <div className="text-4xl font-extrabold text-green-600">{collectedOrders.length}</div>
              <p className="text-xs text-gray-500 mt-1">Dispensed successfully</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Pickup Verification</div>
              <div className="text-sm font-bold text-gray-900 mt-1">Campus Counter 2</div>
              <p className="text-xs text-orange-600 font-medium mt-1">Match Student ID with PU-Code</p>
            </div>
          </div>

          <div className="card p-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Verify by Pickup Code (e.g. PU-4521), Student Name, or ID..."
                value={searchCode}
                onChange={e => setSearchCode(e.target.value)}
                className="input-field pl-10"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="card overflow-hidden shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 text-sm">Active & Recent Pickup Requests</h2>
              <span className="text-xs text-gray-400">{filtered.length} total orders</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pickup Code</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student Details</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Medicine & Qty</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Dispense Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                        No pickup requests match your search.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((req) => (
                      <tr key={req.id} className="hover:bg-orange-50/40 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-mono text-base font-bold text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-xl">
                            {req.pickupCode || 'PU-PENDING'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-gray-900">{req.studentName}</div>
                          <div className="text-xs font-mono text-gray-400">ID: {req.studentId}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{req.medicineName}</div>
                          <div className="text-xs text-gray-500">{req.quantity} unit(s) · {req.category}</div>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={req.status} />
                        </td>
                        <td className="px-6 py-4">
                          {req.status === 'ready' ? (
                            <button
                              onClick={() => handleMarkCollected(req.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-colors shadow-sm flex items-center gap-1.5"
                            >
                              <span>✓ Dispense & Complete</span>
                            </button>
                          ) : (
                            <span className="text-xs text-green-700 font-medium flex items-center gap-1">
                              <span>✓ Collected</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
