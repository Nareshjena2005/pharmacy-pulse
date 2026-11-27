'use client'
import { useState, useMemo } from 'react'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import PickupTimeline from '../../../components/PickupTimeline'
import QRCodeDisplay from '../../../components/QRCodeDisplay'
import Modal from '../../../components/Modal'
import { useRequests } from '../../../context/RequestContext'

export default function PickupPage() {
  const { requests } = useRequests()
  const [qrModalOpen, setQrModalOpen] = useState(false)

  const validRequests = useMemo(() => {
    return requests.filter(r => r.status !== 'rejected')
  }, [requests])

  const initialSelected = validRequests.find(r => r.status === 'ready') || validRequests[0] || null
  const [selectedId, setSelectedId] = useState(initialSelected?.id || '')

  const selected = validRequests.find(r => r.id === selectedId) || validRequests[0]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-2">Student Portal</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Digital Pickup Pass & Status</h1>
          <p className="text-orange-100">
            Show your unique QR Code at the pharmacy counter to instantly verify and claim your medicine.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {validRequests.length === 0 ? (
          <div className="card py-16 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Pickup Requests</h3>
            <p className="text-gray-500 mb-6">You don't have any pending or ready pickup orders right now.</p>
            <a href="/student" className="btn-primary">Browse Medicines</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Request Selector */}
            <div className="lg:col-span-1 space-y-4">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-gray-900">Your Bookings & Requests</h2>
                  <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                    {validRequests.length} Total
                  </span>
                </div>
                <div className="space-y-2 max-h-[520px] overflow-y-auto">
                  {validRequests.map(req => (
                    <button
                      key={req.id}
                      onClick={() => setSelectedId(req.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all ${
                        (selected && selected.id === req.id) || selectedId === req.id
                          ? 'border-orange-500 bg-orange-50 shadow-sm'
                          : 'border-gray-200 bg-white hover:border-orange-300 hover:bg-orange-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-gray-900 text-sm truncate">{req.medicineName}</div>
                          <div className="text-xs text-gray-400 mt-0.5 font-mono">{req.pickupCode || req.bookingId || req.id}</div>
                        </div>
                        <StatusDot status={req.status} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {selected && (
                <>
                  {/* Digital QR Pickup Pass Card */}
                  <div className="card p-6 border-2 border-orange-100 shadow-md">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                      {/* Left: Big QR Code */}
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <QRCodeDisplay
                          value={selected.qrPayload || `PHARM-PICKUP-${selected.pickupCode || selected.id}`}
                          size={180}
                          title={selected.pickupCode || selected.bookingId}
                          subtitle={selected.status === 'collected' ? 'Collected & Verified' : 'Scan at Pharmacy Counter'}
                          status={selected.status}
                        />
                        <button
                          type="button"
                          onClick={() => setQrModalOpen(true)}
                          className="mt-3 text-xs font-semibold text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                          View Fullscreen QR Pass
                        </button>
                      </div>

                      {/* Right: Booking Details */}
                      <div className="flex-1 w-full space-y-4">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <div>
                            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100 inline-flex items-center gap-1.5">
                              <img src="/lpu-logo.png" alt="LPU" className="w-3.5 h-3.5 object-contain" />
                              <span>LPU Digital Pickup Pass</span>
                            </span>
                            <h2 className="text-2xl font-black text-gray-900 mt-1">{selected.medicineName}</h2>
                          </div>
                          <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                            selected.status === 'ready' ? 'bg-orange-100 text-orange-800 border border-orange-200' :
                            selected.status === 'collected' ? 'bg-green-100 text-green-800 border border-green-200' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {selected.status === 'ready' ? 'Ready for Pickup' : selected.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <InfoItem label="Quantity" value={`${selected.quantity} unit(s)`} />
                          <InfoItem label="Booking ID" value={selected.bookingId || selected.id} />
                          <InfoItem label="Pickup Station" value={selected.pickupLocation || 'Block A — Counter 2'} />
                          <InfoItem label="Student" value={`${selected.studentName} (${selected.studentId})`} />
                        </div>

                        {selected.status === 'ready' && (
                          <div className="p-3.5 bg-orange-50 border border-orange-200 rounded-xl flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0 text-sm">
                              📍
                            </div>
                            <div className="text-xs">
                              <div className="font-bold text-orange-900">Ready to Collect</div>
                              <div className="text-orange-700 mt-0.5">
                                Walk to {selected.pickupLocation || 'Block A Counter 2'} and present your QR Code to the pharmacist.
                              </div>
                            </div>
                          </div>
                        )}

                        {selected.status === 'collected' && (
                          <div className="p-3.5 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0 text-sm">
                              ✓
                            </div>
                            <div className="text-xs">
                              <div className="font-bold text-green-900">Medicine Collected</div>
                              <div className="text-green-700 mt-0.5">
                                Dispensed on {selected.collectedDate || selected.bookingDate}. This QR code has been used.
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress Timeline */}
                  <div className="card p-6">
                    <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Order Fulfillment Timeline (Live)
                    </h3>
                    <PickupTimeline currentStatus={selected.status} />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Fullscreen QR Modal */}
      <Modal isOpen={qrModalOpen} onClose={() => setQrModalOpen(false)} title="Digital Pickup QR Pass">
        {selected && (
          <div className="flex flex-col items-center py-4 space-y-4">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-100 px-3 py-1 rounded-full">
                LPU Student Health Services
              </span>
              <h3 className="text-2xl font-black text-gray-900 mt-2">{selected.medicineName}</h3>
              <p className="text-xs text-gray-500">{selected.quantity} unit(s) · {selected.studentName} ({selected.studentId})</p>
            </div>

            <QRCodeDisplay
              value={selected.qrPayload || `PHARM-PICKUP-${selected.pickupCode || selected.id}`}
              size={240}
              title={selected.pickupCode || selected.bookingId}
              subtitle="Hold up to the pharmacy scanner at Counter 2"
              status={selected.status}
            />

            <div className="w-full card p-3.5 bg-gray-50 border border-gray-100 text-xs space-y-1.5 text-center">
              <div className="text-gray-500">Pickup Location: <strong className="text-gray-900">{selected.pickupLocation}</strong></div>
              <div className="text-gray-500">Status: <strong className="capitalize text-orange-600">{selected.status}</strong></div>
            </div>

            <button
              onClick={() => setQrModalOpen(false)}
              className="btn-primary w-full justify-center text-sm py-2.5"
            >
              Close
            </button>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">{label}</div>
      <div className="font-bold text-gray-900 text-sm truncate">{value}</div>
    </div>
  )
}

function StatusDot({ status }) {
  const colors = {
    pending: 'bg-gray-400',
    approved: 'bg-blue-500',
    restocked: 'bg-purple-500',
    ready: 'bg-orange-500',
    collected: 'bg-green-500',
  }
  return <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colors[status] || 'bg-gray-300'}`} />
}
