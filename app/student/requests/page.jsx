'use client'
import { useState } from 'react'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import StatusBadge from '../../../components/StatusBadge'
import Modal from '../../../components/Modal'
import QRCodeDisplay from '../../../components/QRCodeDisplay'
import { useRequests } from '../../../context/RequestContext'
import { useAuth } from '../../../context/AuthContext'

const statusTabs = [
  { key: 'all', label: 'All Requests' },
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'restocked', label: 'Restocked' },
  { key: 'ready', label: 'Ready' },
  { key: 'collected', label: 'Collected' },
  { key: 'rejected', label: 'Rejected' },
]

export default function RequestsPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedQRReq, setSelectedQRReq] = useState(null)
  const { requests } = useRequests()
  const { studentUser } = useAuth()

  // Match current student's requests or show all for testing convenience
  const myRequests = requests.filter(
    (r) =>
      !studentUser ||
      r.studentId === studentUser.studentId ||
      r.studentName === studentUser.fullName ||
      r.studentId === '12206789'
  )

  const displayList = myRequests.length > 0 ? myRequests : requests

  const filtered = activeTab === 'all' ? displayList : displayList.filter(r => r.status === activeTab)

  const counts = statusTabs.reduce((acc, tab) => {
    acc[tab.key] = tab.key === 'all' ? displayList.length : displayList.filter(r => r.status === tab.key).length
    return acc
  }, {})

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-2">Student Portal</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">My Requests & Bookings</h1>
          <p className="text-orange-100">
            Track medicine statuses in real-time and access your digital Pickup QR Passes.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Live sync banner */}
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-2xl flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
            </span>
            <span className="text-xs font-bold text-orange-800">
              Live QR Verification System Active at Counter 2
            </span>
          </div>
          <span className="text-xs text-orange-600 font-medium">
            Statuses update automatically when staff scans your QR pass
          </span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', count: displayList.length, color: 'text-gray-900' },
            { label: 'Pending', count: counts.pending, color: 'text-gray-600' },
            { label: 'Ready for Pickup', count: counts.ready, color: 'text-orange-600' },
            { label: 'Collected', count: counts.collected, color: 'text-green-600' },
          ].map(stat => (
            <div key={stat.label} className="card p-4 text-center">
              <div className={`text-2xl font-extrabold mb-1 ${stat.color}`}>
                {String(stat.count).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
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
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {counts[tab.key]}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Requests */}
        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map(req => (
              <div key={req.id} className="card p-5 hover:shadow-cardHover transition-all border border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="font-bold text-gray-900 text-lg">{req.medicineName}</span>
                      <span className="text-xs text-orange-600 font-medium bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100">
                        {req.category}
                      </span>
                      {req.status === 'pending' && (
                        <span className="text-[11px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium border border-amber-200 animate-pulse">
                          Awaiting Pharmacy Review
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-gray-400 mb-2">{req.bookingId || req.id}</div>
                    
                    {req.reason && (
                      <p className="text-xs text-gray-500 mb-3 italic">
                        &ldquo;{req.reason}&rdquo;
                      </p>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Quantity</div>
                        <div className="font-semibold text-gray-900">{req.quantity} unit{req.quantity > 1 ? 's' : ''}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Date</div>
                        <div className="font-semibold text-gray-900">{req.bookingDate || req.requestDate}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Location</div>
                        <div className="font-semibold text-gray-900 truncate">{req.pickupLocation || 'Block A Counter 2'}</div>
                      </div>
                      {req.pickupCode && (
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5">
                          <div className="text-xs text-orange-600 font-medium uppercase tracking-wider mb-0.5">Pickup Code</div>
                          <div className="font-bold text-orange-700 font-mono text-base">{req.pickupCode}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <StatusBadge status={req.status} />

                    {/* View QR Button for Any Status */}
                    <button
                      type="button"
                      onClick={() => setSelectedQRReq(req)}
                      className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
                        req.status === 'ready'
                          ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange'
                          : req.status === 'collected'
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                          : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200'
                      }`}
                    >
                      <span>📱</span>
                      <span>
                        {req.status === 'ready'
                          ? 'Show Pickup QR'
                          : req.status === 'collected'
                          ? 'View Pass (Used)'
                          : 'View Pickup QR'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card py-16 text-center">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-500 mb-6">You haven't made any restock requests in this category.</p>
            <a href="/student" className="btn-primary">Browse Medicines</a>
          </div>
        )}
      </main>

      {/* QR Code Popup Modal */}
      <Modal
        isOpen={!!selectedQRReq}
        onClose={() => setSelectedQRReq(null)}
        title="Student Pickup QR Pass"
      >
        {selectedQRReq && (
          <div className="flex flex-col items-center py-3 space-y-4">
            <div className="text-center">
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100">
                {selectedQRReq.bookingId || selectedQRReq.id}
              </span>
              <h3 className="text-xl font-black text-gray-900 mt-1">{selectedQRReq.medicineName}</h3>
              <p className="text-xs text-gray-500">{selectedQRReq.quantity} unit(s) · {selectedQRReq.studentName}</p>
            </div>

            <QRCodeDisplay
              value={selectedQRReq.qrPayload || `PHARM-PICKUP-${selectedQRReq.pickupCode || selectedQRReq.id}`}
              size={220}
              title={selectedQRReq.pickupCode || selectedQRReq.bookingId}
              subtitle="Show this barcode at Block A Counter 2"
              status={selectedQRReq.status}
            />

            <div className="w-full card p-3 bg-gray-50 border border-gray-100 text-xs text-center space-y-1">
              <div className="text-gray-500">Pickup Station: <strong className="text-gray-900">{selectedQRReq.pickupLocation}</strong></div>
              <div className="text-gray-500">Current Status: <strong className="text-orange-600 capitalize">{selectedQRReq.status}</strong></div>
              {selectedQRReq.status === 'ready' && (
                <div className="text-green-700 font-semibold bg-green-50 py-1 px-2 rounded-lg mt-1 border border-green-200">
                  ✓ Ready for Pickup — Present this QR at the pharmacy counter!
                </div>
              )}
              {selectedQRReq.status === 'pending' && (
                <div className="text-amber-800 font-semibold bg-amber-50 py-1 px-2 rounded-lg mt-1 border border-amber-200">
                  ⏳ Restock Pending — This pass activates for counter scan once restocked.
                </div>
              )}
              {selectedQRReq.status === 'approved' && (
                <div className="text-blue-800 font-semibold bg-blue-50 py-1 px-2 rounded-lg mt-1 border border-blue-200">
                  ⚙️ Approved — Medicine being prepped by pharmacy team.
                </div>
              )}
              {selectedQRReq.status === 'collected' && (
                <div className="text-gray-600 font-semibold bg-gray-100 py-1 px-2 rounded-lg mt-1">
                  ✓ Collected & Dispensed
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedQRReq(null)}
              className="btn-primary w-full justify-center text-sm py-2.5"
            >
              Done
            </button>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  )
}
