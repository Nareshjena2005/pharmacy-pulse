'use client'
import { useState } from 'react'
import Link from 'next/link'
import Sidebar from '../../components/Sidebar'
import StatCard from '../../components/StatCard'
import RequestTable from '../../components/RequestTable'
import StaffToastContainer from '../../components/StaffToastContainer'
import StatusBadge from '../../components/StatusBadge'
import { medicines } from '../../data/medicines'
import { useRequests } from '../../context/RequestContext'
import { useAuth } from '../../context/AuthContext'
import { getStaffConfig, STAFF_ACCOUNTS } from '../../utils/rbac'

export default function StaffDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { requests, updateRequestStatus, addRequest } = useRequests()
  const { staffUser, loginStaff } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const pendingRequests = requests.filter(r => r.status === 'pending')
  const readyRequests = requests.filter(r => r.status === 'ready')
  const lowStockMeds = medicines.filter(m => m.status === 'low')
  const outOfStockMeds = medicines.filter(m => m.status === 'unavailable')

  const expiringMeds = medicines.filter(m => {
    const days = Math.ceil((new Date(m.expiryDate) - new Date('2026-11-14')) / (1000 * 60 * 60 * 24))
    return days <= 90
  })

  const handleStatusChange = (id, newStatus) => {
    if (!config?.permissions?.canApproveRejectRequests) {
      alert('Your role (Senior Pharmacist) has view-only access for requests. Approvals are performed by Pharmacy Technician or Manager.')
      return
    }
    updateRequestStatus(id, newStatus)
  }

  const handleSimulateStudentRequest = () => {
    const demoMeds = [
      { name: 'Ibuprofen', cat: 'Pain Relief', id: '2' },
      { name: 'Vitamin C', cat: 'Vitamins', id: '3' },
      { name: 'Cetirizine', cat: 'Allergy', id: '4' },
      { name: 'Amoxicillin', cat: 'Antibiotics', id: '8' },
    ]
    const chosen = demoMeds[Math.floor(Math.random() * demoMeds.length)]
    addRequest({
      studentName: 'Rahul Sharma',
      studentId: '12206789',
      medicineId: chosen.id,
      medicineName: chosen.name,
      category: chosen.cat,
      quantity: 2,
      reason: 'Needed for severe headache during exams.',
    })
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <StaffToastContainer />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar with Role Info */}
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
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-bold text-gray-900">
                  {staffUser?.id === 'PHARM001' && 'Stock Management Dashboard'}
                  {staffUser?.id === 'PHARM002' && 'Request Management Dashboard'}
                  {staffUser?.id === 'ADMIN001' && 'Pharmacy Manager Dashboard'}
                </h1>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${config?.badgeColor}`}>
                  {config?.roleTitle}
                </span>
                <span className="flex items-center gap-1.5 bg-orange-50 text-orange-700 border border-orange-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Logged in as <strong className="text-gray-700">{staffUser?.name}</strong> ({staffUser?.id}) · {config?.responsibility}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Quick Staff Account Switcher */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs">
              <span className="text-[11px] font-bold text-gray-500 px-2 hidden xl:inline">Switch Role:</span>
              {STAFF_ACCOUNTS.map(acc => {
                const isActive = staffUser?.id === acc.id
                return (
                  <button
                    key={acc.id}
                    onClick={() => {
                      loginStaff({
                        employeeId: acc.id,
                        password: acc.id === 'PHARM001' ? 'pharmacy@123' : acc.id === 'PHARM002' ? 'lpu@staff' : 'admin@123'
                      })
                    }}
                    className={`px-2.5 py-1 rounded-lg font-semibold text-xs transition-all flex items-center gap-1 ${
                      isActive
                        ? 'bg-white text-orange-600 shadow-xs font-bold border border-orange-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
                    }`}
                    title={`Switch to ${acc.name} (${acc.roleTitle})`}
                  >
                    <span>{acc.avatar}</span>
                    <span className="hidden sm:inline">{acc.name.split(' ')[0]}</span>
                    <span className="text-[10px] text-gray-400 font-mono">({acc.id})</span>
                  </button>
                )
              })}
            </div>

            <button
              onClick={handleSimulateStudentRequest}
              title="Test real-time student request creation"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200 rounded-lg hover:bg-orange-100 transition-all shadow-sm"
            >
              <span>+ Simulate Student Request</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content Based on Role */}
        <main className="flex-1 p-6 space-y-6">
          {/* ========================================================================= */}
          {/* 1. PHARM001: SENIOR PHARMACIST DASHBOARD (Stock Focused)                 */}
          {/* ========================================================================= */}
          {staffUser?.id === 'PHARM001' && (
            <div className="space-y-6">
              {/* Responsibility banner */}
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📦</span>
                  <div>
                    <h2 className="text-sm font-bold text-orange-950">Primary Duty: Inventory & Stock Control</h2>
                    <p className="text-xs text-orange-800">
                      You are authorized to add medicines, edit catalogs, update stock, and monitor expiry warnings.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="/staff/inventory" className="btn-primary text-xs py-2 px-3">
                    + Manage Inventory
                  </Link>
                  <Link href="/staff/low-stock" className="btn-secondary text-xs py-2 px-3">
                    Low Stock Alert ({lowStockMeds.length})
                  </Link>
                </div>
              </div>

              {/* Stock KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon="💊" label="Total Catalog" value={String(medicines.length).padStart(3, '0')} accent />
                <StatCard icon="⚠️" label="Low Stock (≤10)" value={String(lowStockMeds.length).padStart(2, '0')} />
                <StatCard icon="❌" label="Out of Stock" value={String(outOfStockMeds.length).padStart(2, '0')} />
                <StatCard icon="🕐" label="Expiry Alerts" value={String(expiringMeds.length).padStart(2, '0')} />
              </div>

              {/* Low stock & Out of stock tables */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <span className="block w-1 h-4 bg-amber-500 rounded-full" />
                      Critical Low Stock Items
                    </h3>
                    <Link href="/staff/low-stock" className="text-xs text-orange-600 font-semibold hover:underline">
                      Restock →
                    </Link>
                  </div>
                  <div className="space-y-2.5">
                    {lowStockMeds.slice(0, 5).map(m => (
                      <div key={m.id} className="flex items-center justify-between p-3 bg-amber-50/70 border border-amber-100 rounded-xl">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{m.name}</div>
                          <div className="text-xs text-gray-500">{m.category} · {m.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-extrabold text-amber-700">{m.stock} units</div>
                          <span className="text-[10px] text-amber-600 font-bold uppercase">Replenish</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <span className="block w-1 h-4 bg-red-500 rounded-full" />
                      Unavailable / Out of Stock
                    </h3>
                    <Link href="/staff/inventory" className="text-xs text-orange-600 font-semibold hover:underline">
                      Order Stock →
                    </Link>
                  </div>
                  <div className="space-y-2.5">
                    {outOfStockMeds.map(m => (
                      <div key={m.id} className="flex items-center justify-between p-3 bg-red-50/70 border border-red-100 rounded-xl">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{m.name}</div>
                          <div className="text-xs text-gray-500">{m.category} · Price ₹{m.price}</div>
                        </div>
                        <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                          0 In Stock
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Read-Only Demand Insights from Requests */}
              <div className="card p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <span className="block w-1 h-4 bg-orange-500 rounded-full" />
                      Student Demand Insights (Read-Only)
                    </h3>
                    <p className="text-xs text-gray-400">
                      Monitor which medicines students are requesting to guide procurement planning. (Approval handled by Technician).
                    </p>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md font-medium">
                    View-Only Permission
                  </span>
                </div>
                <RequestTable
                  requests={requests.slice(0, 5)}
                  onStatusChange={() => {}}
                  showActions={false}
                />
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 2. PHARM002: PHARMACY TECHNICIAN DASHBOARD (Request Focused)               */}
          {/* ========================================================================= */}
          {staffUser?.id === 'PHARM002' && (
            <div className="space-y-6">
              {/* Responsibility banner */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📋</span>
                  <div>
                    <h2 className="text-sm font-bold text-blue-950">Primary Duty: Student Requests & Counter Pickups</h2>
                    <p className="text-xs text-blue-800">
                      You are authorized to review student restock requests, Approve/Reject, and mark orders Ready for Pickup.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="/staff/verify-qr" className="btn-primary text-xs py-2 px-3 shadow-orange flex items-center gap-1">
                    <span>📲</span>
                    <span>Scan QR</span>
                  </Link>
                  <Link href="/staff/requests" className="btn-secondary text-xs py-2 px-3">
                    Requests ({requests.length})
                  </Link>
                  <Link href="/staff/pickups" className="btn-secondary text-xs py-2 px-3">
                    Pickups ({readyRequests.length})
                  </Link>
                </div>
              </div>

              {/* Technician KPI Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard
                  icon="🔔"
                  label="Pending Approval"
                  value={String(pendingRequests.length).padStart(2, '0')}
                  accent={pendingRequests.length > 0}
                />
                <StatCard icon="📦" label="Ready for Pickup" value={String(readyRequests.length).padStart(2, '0')} />
                <StatCard
                  icon="✅"
                  label="Completed Pickups"
                  value={String(requests.filter(r => r.status === 'collected').length).padStart(2, '0')}
                />
                <StatCard
                  icon="📋"
                  label="Total Requests"
                  value={String(requests.length).padStart(2, '0')}
                />
              </div>

              {/* Immediate Pending Action Queue */}
              <div className="card p-6 shadow-sm border border-orange-100">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                    <h3 className="font-bold text-gray-900 text-base">Incoming Restock Requests Queue</h3>
                  </div>
                  <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                    One-click [Approve] or [Reject]
                  </span>
                </div>

                <RequestTable
                  requests={requests.slice(0, 8)}
                  onStatusChange={handleStatusChange}
                  showActions={true}
                />
              </div>

              {/* Counter Ready Orders Preview */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Medicines Waiting at Pickup Counter (Block A — Counter 2)</h3>
                    <p className="text-xs text-gray-400">Verify student code upon arrival and click dispense.</p>
                  </div>
                  <Link href="/staff/pickups" className="text-xs text-orange-600 font-semibold hover:underline">
                    Open Pickup Station →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {readyRequests.length === 0 ? (
                    <div className="col-span-full py-8 text-center text-gray-400 text-xs">
                      No orders currently waiting at the pickup counter.
                    </div>
                  ) : (
                    readyRequests.map(r => (
                      <div key={r.id} className="p-3.5 bg-orange-50/60 rounded-xl border border-orange-100">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-mono font-bold text-xs bg-orange-500 text-white px-2 py-0.5 rounded">
                            {r.pickupCode || 'PU-4521'}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono">{r.studentId}</span>
                        </div>
                        <div className="font-bold text-sm text-gray-900 mt-1">{r.studentName}</div>
                        <div className="text-xs text-gray-600">{r.medicineName} ({r.quantity} unit)</div>
                        <button
                          onClick={() => updateRequestStatus(r.id, 'collected')}
                          className="mt-3 w-full py-1.5 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 transition-colors"
                        >
                          ✓ Confirm Handover
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 3. ADMIN001: PHARMACY MANAGER DASHBOARD (Full Administrator)              */}
          {/* ========================================================================= */}
          {staffUser?.id === 'ADMIN001' && (
            <div className="space-y-6">
              {/* Responsibility banner */}
              <div className="p-4 bg-gradient-to-r from-purple-700 to-indigo-800 text-white rounded-2xl shadow-sm flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">👨‍💼</span>
                  <div>
                    <h2 className="text-base font-bold">Executive Pharmacy Manager Dashboard</h2>
                    <p className="text-xs text-purple-200">
                      Full administrative access across Inventory, Staff Governance, Student Services, and System Operations.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="/staff/staff-management" className="px-3 py-1.5 bg-white text-purple-900 rounded-xl text-xs font-bold hover:bg-purple-50 transition-colors">
                    Staff Accounts ({STAFF_ACCOUNTS.length})
                  </Link>
                  <Link href="/staff/settings" className="px-3 py-1.5 bg-purple-900 text-white rounded-xl text-xs font-bold hover:bg-purple-950 transition-colors">
                    Settings ⚙️
                  </Link>
                </div>
              </div>

              {/* Comprehensive 5-Stat Cards */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <StatCard icon="💊" label="Total Catalog" value={String(medicines.length).padStart(3, '0')} accent />
                <StatCard icon="⚠️" label="Low Stock" value={String(lowStockMeds.length).padStart(2, '0')} />
                <StatCard icon="❌" label="Out of Stock" value={String(outOfStockMeds.length).padStart(2, '0')} />
                <StatCard icon="🕐" label="Expiry Alerts" value={String(expiringMeds.length).padStart(2, '0')} />
                <StatCard icon="📋" label="Pending Requests" value={String(pendingRequests.length).padStart(2, '0')} accent={pendingRequests.length > 0} />
              </div>

              {/* Quick Module Navigation Grid */}
              <div className="card p-6">
                <h3 className="font-bold text-gray-900 text-sm mb-4">Pharmacy Management Modules</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
                  {[
                    { label: 'Inventory', href: '/staff/inventory', icon: '💊', desc: `${medicines.length} Items` },
                    { label: 'Restock Requests', href: '/staff/requests', icon: '📋', desc: `${pendingRequests.length} Pending` },
                    { label: 'Pickups', href: '/staff/pickups', icon: '📦', desc: `${readyRequests.length} Ready` },
                    { label: 'Verify QR', href: '/staff/verify-qr', icon: '📲', desc: 'Counter Scan' },
                    { label: 'Expiry Alerts', href: '/staff/alerts', icon: '🕐', desc: `${expiringMeds.length} Expiring` },
                    { label: 'Students', href: '/staff/students', icon: '👥', desc: 'Directory' },
                    { label: 'Staff Roles', href: '/staff/staff-management', icon: '🛡️', desc: '3 Accounts' },
                    { label: 'Settings', href: '/staff/settings', icon: '⚙️', desc: 'Store Config' },
                  ].map(mod => (
                    <Link
                      key={mod.label}
                      href={mod.href}
                      className="p-3.5 bg-gray-50 rounded-xl hover:bg-purple-50 hover:border-purple-200 border border-gray-100 transition-all group"
                    >
                      <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">{mod.icon}</div>
                      <div className="text-xs font-bold text-gray-900 group-hover:text-purple-700">{mod.label}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{mod.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Requests Management with Full Actions */}
              <div className="card p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Recent Student Restock Requests</h3>
                    <p className="text-xs text-gray-400">Full administrative authority to approve, reject, or re-route requests.</p>
                  </div>
                  <Link href="/staff/requests" className="btn-secondary text-xs py-1.5 px-3">
                    View All ({requests.length}) →
                  </Link>
                </div>
                <RequestTable
                  requests={requests.slice(0, 6)}
                  onStatusChange={handleStatusChange}
                  showActions={true}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
