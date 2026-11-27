'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import { STAFF_ACCOUNTS } from '../../../utils/rbac'
import { useAuth } from '../../../context/AuthContext'

export default function StaffManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { staffUser } = useAuth()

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
                <h1 className="text-xl font-bold text-gray-900">Staff Accounts & Role Governance</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                  Manager Only (ADMIN001)
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Manage pharmacy staff accounts, assigned roles, and granular permission boundaries.
              </p>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Manager: <strong className="text-purple-600">{staffUser?.name}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          <div className="p-5 bg-gradient-to-r from-purple-700 to-indigo-800 text-white rounded-2xl shadow-sm flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-lg font-bold">Role-Based Access Control (RBAC) System Active</h2>
              <p className="text-xs text-purple-200 mt-1 max-w-xl leading-relaxed">
                Each pharmacy employee has a segregated dashboard and strict server-side/client-side route guards. Users cannot access modules beyond their assigned operational scope.
              </p>
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-xl text-xs font-semibold border border-white/20">
              3 Roles Configured
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STAFF_ACCOUNTS.map((acc) => (
              <div key={acc.id} className="card p-6 border-2 border-gray-100 hover:border-purple-200 transition-all flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl border border-gray-100">
                    {acc.avatar}
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${acc.badgeColor}`}>
                    {acc.id}
                  </span>
                </div>

                <h3 className="font-extrabold text-gray-900 text-base">{acc.name}</h3>
                <div className="text-sm font-bold text-orange-600 mb-1">{acc.roleTitle}</div>
                <div className="text-xs text-gray-500 mb-4">{acc.department}</div>

                <div className="p-3 bg-gray-50 rounded-xl mb-4 text-xs">
                  <div className="font-semibold text-gray-700 uppercase tracking-wider text-[10px] mb-1">
                    Primary Responsibility
                  </div>
                  <div className="font-medium text-gray-900">{acc.responsibility}</div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                  <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Permissions & Access:
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    <li className={`flex items-center gap-1.5 ${acc.permissions.canViewInventory ? 'text-green-700 font-medium' : 'text-gray-400 line-through'}`}>
                      <span>{acc.permissions.canViewInventory ? '✓' : '✕'}</span>
                      <span>Inventory / Stock Control</span>
                    </li>
                    <li className={`flex items-center gap-1.5 ${acc.permissions.canApproveRejectRequests ? 'text-green-700 font-medium' : 'text-gray-400 line-through'}`}>
                      <span>{acc.permissions.canApproveRejectRequests ? '✓' : '✕'}</span>
                      <span>Approve/Reject Student Requests</span>
                    </li>
                    <li className={`flex items-center gap-1.5 ${acc.permissions.canDeleteMedicine ? 'text-green-700 font-medium' : 'text-gray-400 line-through'}`}>
                      <span>{acc.permissions.canDeleteMedicine ? '✓' : '✕'}</span>
                      <span>Delete Catalog Records</span>
                    </li>
                    <li className={`flex items-center gap-1.5 ${acc.permissions.canManageStaff ? 'text-green-700 font-medium' : 'text-gray-400 line-through'}`}>
                      <span>{acc.permissions.canManageStaff ? '✓' : '✕'}</span>
                      <span>Manage Staff Roles & Access</span>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-6 border border-gray-100">
            <h3 className="font-bold text-gray-900 text-sm mb-4">RBAC Route Access Matrix</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left p-3 font-bold text-gray-600">Feature Route</th>
                    <th className="text-center p-3 font-bold text-gray-600">PHARM001 (Pharmacist)</th>
                    <th className="text-center p-3 font-bold text-gray-600">PHARM002 (Technician)</th>
                    <th className="text-center p-3 font-bold text-gray-600">ADMIN001 (Manager)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { route: '/staff (Dashboard)', p1: 'Stock Focused', p2: 'Request Focused', p3: 'Full Overview' },
                    { route: '/staff/inventory', p1: 'Add/Edit/Stock (No Delete)', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                    { route: '/staff/low-stock', p1: 'Full Control', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                    { route: '/staff/requests', p1: 'Read-Only', p2: 'Full Approve/Reject', p3: 'Full Approve/Reject' },
                    { route: '/staff/pickups', p1: 'Blocked (Access Denied)', p2: 'Dispense & Complete', p3: 'Dispense & Complete' },
                    { route: '/staff/alerts', p1: 'Full Control', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                    { route: '/staff/students', p1: 'Blocked (Access Denied)', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                    { route: '/staff/staff-management', p1: 'Blocked (Access Denied)', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                    { route: '/staff/settings', p1: 'Blocked (Access Denied)', p2: 'Blocked (Access Denied)', p3: 'Full Control' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="p-3 font-mono font-medium text-gray-900">{row.route}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${row.p1.includes('Blocked') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                          {row.p1}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${row.p2.includes('Blocked') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                          {row.p2}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-purple-50 text-purple-700">
                          {row.p3}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
