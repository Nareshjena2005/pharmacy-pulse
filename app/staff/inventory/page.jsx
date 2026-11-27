'use client'
import { useState, useMemo } from 'react'
import Sidebar from '../../../components/Sidebar'
import InventoryTable from '../../../components/InventoryTable'
import Modal from '../../../components/Modal'
import SearchBar from '../../../components/SearchBar'
import CategoryFilter from '../../../components/CategoryFilter'
import StaffToastContainer from '../../../components/StaffToastContainer'
import { medicines as initialMedicines, categories } from '../../../data/medicines'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

function getStatus(stock) {
  if (stock === 0) return 'unavailable'
  if (stock <= 10) return 'low'
  return 'available'
}

const emptyForm = {
  name: '', category: 'Pain Relief', description: '', price: '', stock: '', expiryDate: '', image: ''
}

export default function InventoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [meds, setMeds] = useState(initialMedicines.map(m => ({ ...m })))
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [stockFilter, setStockFilter] = useState('all')
  const [addModal, setAddModal] = useState(false)
  const [editModal, setEditModal] = useState(false)
  const [stockModal, setStockModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [stockDelta, setStockDelta] = useState(0)
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const filtered = useMemo(() => meds.filter(m => {
    const q = query.toLowerCase()
    const matchQ = !query || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    const matchCat = activeCategory === 'All' || m.category === activeCategory
    const matchStock =
      stockFilter === 'all' ||
      (stockFilter === 'available' && m.status === 'available') ||
      (stockFilter === 'low' && m.status === 'low') ||
      (stockFilter === 'unavailable' && m.status === 'unavailable')
    return matchQ && matchCat && matchStock
  }), [meds, query, activeCategory, stockFilter])

  const handleAdd = (e) => {
    e.preventDefault()
    const stock = parseInt(form.stock)
    const newMed = {
      ...form,
      id: String(Date.now()),
      stock,
      price: parseInt(form.price),
      status: getStatus(stock),
      location: 'Block A — Counter 1',
      lastUpdated: '2026-11-16',
      pickupInfo: 'Show your request ID during pharmacy hours.',
    }
    setMeds(prev => [newMed, ...prev])
    setAddModal(false)
    setForm(emptyForm)
  }

  const handleEdit = (med) => {
    setEditId(med.id)
    setForm({ name: med.name, category: med.category, description: med.description, price: String(med.price), stock: String(med.stock), expiryDate: med.expiryDate, image: med.image || '' })
    setEditModal(true)
  }

  const handleEditSave = (e) => {
    e.preventDefault()
    const stock = parseInt(form.stock)
    setMeds(prev => prev.map(m => m.id === editId ? { ...m, ...form, stock, price: parseInt(form.price), status: getStatus(stock) } : m))
    setEditModal(false)
  }

  const handleUpdateStock = (med) => {
    setEditId(med.id)
    setStockDelta(0)
    setStockModal(true)
  }

  const handleStockSave = () => {
    setMeds(prev => prev.map(m => {
      if (m.id !== editId) return m
      const newStock = Math.max(0, m.stock + parseInt(stockDelta || 0))
      return { ...m, stock: newStock, status: getStatus(newStock) }
    }))
    setStockModal(false)
  }

  const handleDelete = (id) => {
    if (!config?.permissions?.canDeleteMedicine) {
      alert('Delete permission is restricted to Pharmacy Manager (ADMIN001).')
      return
    }
    if (window.confirm('Delete this medicine from the official catalog?')) {
      setMeds(prev => prev.filter(m => m.id !== id))
    }
  }

  const FormField = ({ label, name, type = 'text', required, ...props }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label} {required && <span className="text-red-500">*</span>}</label>
      {type === 'textarea' ? (
        <textarea className="input-field resize-none" rows={3} value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} required={required} {...props} />
      ) : type === 'select' ? (
        <select className="input-field" value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} required={required}>
          {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
        </select>
      ) : (
        <input type={type} className="input-field" value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} required={required} {...props} />
      )}
    </div>
  )

  const selectedMed = meds.find(m => m.id === editId)

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <StaffToastContainer />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 shadow-sm">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900">Inventory Management</h1>
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${config?.badgeColor}`}>
                {config?.roleTitle}
              </span>
            </div>
            <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
              Live stock counts, batch replenishment, and medicine catalog control.
            </p>
          </div>
          <button onClick={() => { setForm(emptyForm); setAddModal(true) }} className="btn-primary text-xs sm:text-sm py-2 px-3 sm:px-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Medicine
          </button>
        </header>

        <main className="flex-1 p-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card p-4 text-center">
              <div className="text-2xl font-extrabold text-gray-900">{meds.length}</div>
              <div className="text-xs text-gray-500 mt-0.5">Total Medicines</div>
            </div>
            <div className="card p-4 text-center border-amber-200">
              <div className="text-2xl font-extrabold text-amber-600">{meds.filter(m => m.status === 'low').length}</div>
              <div className="text-xs text-gray-500 mt-0.5">Low Stock (&le;10)</div>
            </div>
            <div className="card p-4 text-center border-red-200">
              <div className="text-2xl font-extrabold text-red-600">{meds.filter(m => m.status === 'unavailable').length}</div>
              <div className="text-xs text-gray-500 mt-0.5">Out of Stock (0)</div>
            </div>
          </div>

          {/* Filters */}
          <div className="card p-5 mb-6">
            <div className="flex flex-col gap-4">
              <SearchBar value={query} onChange={setQuery} placeholder="Search medicine name, category or description..." />
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <CategoryFilter categories={categories} active={activeCategory} onSelect={setActiveCategory} />
                <div className="flex items-center gap-2 flex-shrink-0">
                  {['all', 'available', 'low', 'unavailable'].map(s => (
                    <button key={s} onClick={() => setStockFilter(s)}
                      className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-all ${stockFilter === s ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-200 text-gray-600 hover:border-orange-400 hover:text-orange-600 bg-white'}`}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card overflow-hidden shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <span className="font-semibold text-gray-900 text-sm">Showing {filtered.length} of {meds.length} medicines</span>
              {!config?.permissions?.canDeleteMedicine && (
                <span className="text-xs text-gray-400 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">
                  ℹ️ Delete permission restricted to Pharmacy Manager
                </span>
              )}
            </div>
            <InventoryTable
              medicines={filtered}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onUpdateStock={handleUpdateStock}
              canDelete={config?.permissions?.canDeleteMedicine}
            />
          </div>
        </main>
      </div>

      {/* Add Medicine Modal */}
      <Modal isOpen={addModal} onClose={() => setAddModal(false)} title="Add New Medicine">
        <form onSubmit={handleAdd} className="space-y-4">
          <FormField label="Medicine Name" name="name" required placeholder="e.g. Aspirin" />
          <FormField label="Category" name="category" type="select" required />
          <FormField label="Description" name="description" type="textarea" required placeholder="Brief description..." />
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Price (₹)" name="price" type="number" required placeholder="0" />
            <FormField label="Stock" name="stock" type="number" required placeholder="0" />
          </div>
          <FormField label="Expiry Date" name="expiryDate" type="date" required />
          <FormField label="Image URL" name="image" placeholder="https://... (optional)" />
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setAddModal(false)} className="btn-outline flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Add Medicine</button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Medicine">
        <form onSubmit={handleEditSave} className="space-y-4">
          <FormField label="Medicine Name" name="name" required />
          <FormField label="Category" name="category" type="select" required />
          <FormField label="Description" name="description" type="textarea" required />
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Price (₹)" name="price" type="number" required />
            <FormField label="Stock" name="stock" type="number" required />
          </div>
          <FormField label="Expiry Date" name="expiryDate" type="date" required />
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setEditModal(false)} className="btn-outline flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Save Changes</button>
          </div>
        </form>
      </Modal>

      {/* Stock Update Modal */}
      <Modal isOpen={stockModal} onClose={() => setStockModal(false)} title="Update Stock">
        {selectedMed && (
          <div className="space-y-5">
            <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
              <div className="font-semibold text-gray-900">{selectedMed.name}</div>
              <div className="text-sm text-gray-500 mt-0.5">Current stock: <span className="font-bold text-orange-600">{selectedMed.stock} units</span></div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Adjust Stock (use negative to remove)</label>
              <input
                type="number"
                value={stockDelta}
                onChange={e => setStockDelta(e.target.value)}
                className="input-field"
                placeholder="e.g. +20 or -5"
              />
              {stockDelta !== 0 && (
                <div className="text-sm text-orange-600 mt-1.5 font-medium">
                  New stock: {Math.max(0, selectedMed.stock + parseInt(stockDelta || 0))} units
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStockModal(false)} className="btn-outline flex-1 justify-center">Cancel</button>
              <button onClick={handleStockSave} className="btn-primary flex-1 justify-center">Update Stock</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
