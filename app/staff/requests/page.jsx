'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import RequestTable from '../../../components/RequestTable'
import StaffToastContainer from '../../../components/StaffToastContainer'
import { useRequests } from '../../../context/RequestContext'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

const statusTabs = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'restocked', label: 'Restocked' },
  { key: 'ready', label: 'Ready for Pickup' },
  { key: 'collected', label: 'Collected' },
  { key: 'rejected', label: 'Rejected' },
]

export default function StaffRequestsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { requests, updateRequestStatus } = useRequests()
  const [activeTab, setActiveTab] = useState('all')
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const handleStatusChange = (id, newStatus) => {
    if (!config?.permissions?.canApproveRejectRequests) {
      alert('Only Pharmacy Technician (PHARM002) or Pharmacy Manager (ADMIN001) can change request statuses.')
      return
    }
    updateRequestStatus(id, newStatus)
  }

  const filtered = activeTab === 'all' ? requests : requests.filter(r => r.status === activeTab)

  const counts = statusTabs.reduce((acc, tab) => {
    acc[tab.key] = tab.key === 'all' ? requests.length : requests.filter(r => r.status === tab.key).length
    return acc
  }, {})

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <StaffToastContainer />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">Restock Requests Management</h1>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${config?.badgeColor}`}>
                  {config?.roleTitle}
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Manage and advance student restock requests through the fulfillment pipeline.
              </p>
            </div>
          </div>

          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Active: <strong className="text-gray-800">{staffUser?.name}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          {!config?.permissions?.canApproveRejectRequests && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 text-amber-800 text-xs">
              <span className="text-lg">ℹ️</span>
              <div>
                <strong>View-Only Mode for Senior Pharmacist:</strong> You can monitor incoming demand for inventory planning. Approval and rejection actions are restricted to Pharmacy Technician (PHARM002) and Pharmacy Manager (ADMIN001).
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Requests', count: requests.length, color: 'text-gray-900' },
              { label: 'Pending Review', count: counts.pending, color: 'text-gray-600' },
              { label: 'Ready for Pickup', count: counts.ready, color: 'text-orange-600' },
              { label: 'Completed', count: counts.collected, color: 'text-green-600' },
            ].map(stat => (
              <div key={stat.label} className="card p-4 text-center">
                <div className={`text-2xl font-extrabold ${stat.color}`}>{String(stat.count).padStart(2, '0')}</div>
                <div className="text-xs text-gray-500 mt-0.5 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {statusTabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-all ${
                  activeTab === tab.key
                    ? 'bg-orange-500 text-white border-orange-500 shadow-orange'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'
                }`}
              >
                {tab.label}
                {counts[tab.key] > 0 && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {counts[tab.key]}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Pipeline Legend */}
          <div className="card p-4 flex flex-wrap items-center gap-3 text-xs text-gray-600 bg-white border border-gray-100">
            <span className="font-bold text-gray-800">Fulfillment Pipeline:</span>
            {['Pending', '→', 'Approved', '→', 'Restocked', '→', 'Ready for Pickup', '→', 'Collected'].map((s, i) => (
              <span key={i} className={i % 2 === 0 ? 'font-semibold text-gray-700 bg-gray-50 px-2 py-0.5 rounded' : 'text-gray-300 font-bold'}>
                {s}
              </span>
            ))}
          </div>

          <div className="card overflow-hidden shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
              <span className="font-semibold text-gray-900 text-sm">
                Showing {filtered.length} request{filtered.length !== 1 ? 's' : ''}
              </span>
              <span className="text-xs text-gray-400">
                {config?.permissions?.canApproveRejectRequests ? 'Click action button to advance status' : 'Read-only access'}
              </span>
            </div>
            <RequestTable
              requests={filtered}
              onStatusChange={handleStatusChange}
              showActions={config?.permissions?.canApproveRejectRequests}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
