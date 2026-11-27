'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

export default function StaffSettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [savedNotice, setSavedNotice] = useState(false)
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const [settings, setSettings] = useState({
    pharmacyHours: 'Mon–Sat: 8:00 AM – 8:00 PM',
    location: 'Block A, Main Campus Pharmacy',
    lowStockThreshold: 10,
    criticalExpiryDays: 30,
    allowStudentRestockRequests: true,
    autoApproveEmergencyPainRelief: false,
    pickupCounter: 'Counter 2 (Block A)',
  })

  const handleSave = (e) => {
    e.preventDefault()
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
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
                <h1 className="text-xl font-bold text-gray-900">Pharmacy System Settings</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                  Manager Only (ADMIN001)
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Configure operational parameters for LPU Campus Pharmacy & student services.
              </p>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Manager: <strong className="text-purple-600">{staffUser?.name}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-4xl space-y-6">
          {savedNotice && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-green-800 text-sm font-semibold flex items-center gap-2">
              <span>✓ Settings updated successfully.</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <div className="card p-6 space-y-4">
              <h2 className="font-bold text-gray-900 text-base border-b border-gray-100 pb-3">
                General Campus Operations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Operating Hours</label>
                  <input
                    type="text"
                    value={settings.pharmacyHours}
                    onChange={e => setSettings({ ...settings, pharmacyHours: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Pharmacy Location</label>
                  <input
                    type="text"
                    value={settings.location}
                    onChange={e => setSettings({ ...settings, location: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Default Pickup Counter</label>
                  <input
                    type="text"
                    value={settings.pickupCounter}
                    onChange={e => setSettings({ ...settings, pickupCounter: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Low-Stock Alert Trigger (units)</label>
                  <input
                    type="number"
                    value={settings.lowStockThreshold}
                    onChange={e => setSettings({ ...settings, lowStockThreshold: Number(e.target.value) })}
                    className="input-field text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="font-bold text-gray-900 text-base border-b border-gray-100 pb-3">
                Student Portal Request Policies
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowStudentRestockRequests}
                    onChange={e => setSettings({ ...settings, allowStudentRestockRequests: e.target.checked })}
                    className="w-4 h-4 text-orange-600 rounded"
                  />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Enable Student Restock Requests</div>
                    <div className="text-xs text-gray-500">Allow students to submit requests for unavailable medicines</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button type="submit" className="btn-primary px-8">
                Save System Settings
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}
