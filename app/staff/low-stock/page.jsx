'use client'
import { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import StatusBadge from '../../../components/StatusBadge'
import Modal from '../../../components/Modal'
import { medicines as initialMeds } from '../../../data/medicines'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

export default function LowStockPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [meds, setMeds] = useState(initialMeds)
  const [restockModal, setRestockModal] = useState(false)
  const [selectedMed, setSelectedMed] = useState(null)
  const [addQty, setAddQty] = useState(25)
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const lowMeds = meds.filter(m => m.stock <= 10)

  const handleOpenRestock = (med) => {
    setSelectedMed(med)
    setAddQty(30)
    setRestockModal(true)
  }

  const handleConfirmRestock = () => {
    if (!selectedMed) return
    setMeds(prev => prev.map(m => {
      if (m.id === selectedMed.id) {
        const newStock = m.stock + Number(addQty)
        const newStatus = newStock > 10 ? 'available' : newStock > 0 ? 'low' : 'unavailable'
        return { ...m, stock: newStock, status: newStatus }
      }
      return m
    }))
    setRestockModal(false)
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
                <h1 className="text-xl font-bold text-gray-900">Low Stock Management</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  {lowMeds.length} Critical Items
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Monitor and immediately restock medicines running critically low.
              </p>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Role: <strong className="text-orange-600">{config?.roleTitle}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">Low Stock Threshold</div>
              <div className="text-3xl font-extrabold text-amber-900">&le; 10 Units</div>
              <p className="text-xs text-amber-700/80 mt-1">Automatic alert triggered for Senior Pharmacist review</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Out of Stock Now</div>
              <div className="text-3xl font-extrabold text-red-600">{lowMeds.filter(m => m.stock === 0).length} Items</div>
              <p className="text-xs text-gray-500 mt-1">Requires immediate supplier batch order</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Restock Permission</div>
              <div className="text-base font-bold text-gray-900 mt-1">Authorized: Senior Pharmacist</div>
              <p className="text-xs text-orange-600 font-medium mt-1">One-click batch restock enabled</p>
            </div>
          </div>

          <div className="card overflow-hidden shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 text-sm">Medicines Requiring Stock Replenishment</h2>
              <span className="text-xs text-gray-400">Sorted by lowest units first</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Medicine</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Stock</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {lowMeds.map((med) => (
                    <tr key={med.id} className="hover:bg-orange-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{med.name}</div>
                        <div className="text-xs text-gray-400">{med.location}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-100 font-medium">
                          {med.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-base font-extrabold ${med.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                          {med.stock} units
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={med.status} />
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleOpenRestock(med)}
                          className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-xs font-semibold hover:bg-orange-600 transition-colors shadow-sm"
                        >
                          + Restock Inventory
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <Modal isOpen={restockModal} onClose={() => setRestockModal(false)} title="Restock Medicine Inventory">
        {selectedMed && (
          <div className="space-y-4">
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
              <div className="font-bold text-gray-900">{selectedMed.name}</div>
              <div className="text-xs text-gray-500 mt-1">
                Current stock: <strong className="text-orange-600">{selectedMed.stock} units</strong> ({selectedMed.location})
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Quantity to Add to Stock
              </label>
              <input
                type="number"
                min="1"
                max="500"
                value={addQty}
                onChange={e => setAddQty(e.target.value)}
                className="input-field"
              />
              <div className="text-xs text-gray-400 mt-1">
                New Stock will be: <strong>{selectedMed.stock + Number(addQty || 0)} units</strong>
              </div>
            </div>

            <div className="flex gap-3 pt-3">
              <button onClick={() => setRestockModal(false)} className="btn-outline flex-1 justify-center text-sm">
                Cancel
              </button>
              <button onClick={handleConfirmRestock} className="btn-primary flex-1 justify-center text-sm">
                Confirm Restock
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
