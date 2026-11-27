'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import StatusBadge from '../../../../components/StatusBadge'
import Modal from '../../../../components/Modal'
import QRCodeDisplay from '../../../../components/QRCodeDisplay'
import { getMedicineById } from '../../../../data/medicines'
import { useAuth } from '../../../../context/AuthContext'
import { useRequests } from '../../../../context/RequestContext'

const categoryIcons = {
  'Pain Relief': '💊',
  'Cold & Flu': '🤧',
  'Vitamins': '🌿',
  'Allergy': '🌸',
  'First Aid': '🩹',
  'Antibiotics': '💉',
  'Digestive': '🫃',
}

export default function MedicineDetailPage() {
  const params = useParams()
  const router = useRouter()
  const medicine = getMedicineById(params.id)
  const { studentUser } = useAuth()
  const { addRequest, bookMedicine } = useRequests()

  const [showRestockModal, setShowRestockModal] = useState(false)
  const [showPickupModal, setShowPickupModal] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [createdReq, setCreatedReq] = useState(null)
  const [createdBooking, setCreatedBooking] = useState(null)

  const [form, setForm] = useState({ quantity: 1, reason: '', note: '' })
  const [bookQuantity, setBookQuantity] = useState(1)

  if (!medicine) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">❌</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Medicine Not Found</h2>
            <button onClick={() => router.push('/student')} className="btn-primary mt-4">Back to Medicines</button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const { name, category, description, stock, status, price, expiryDate, location, lastUpdated, pickupInfo } = medicine
  const icon = categoryIcons[category] || '💊'

  const handleRestockSubmit = (e) => {
    e.preventDefault()
    const req = addRequest({
      studentId: studentUser?.studentId || '12206789',
      studentName: studentUser?.fullName || 'Rahul Sharma',
      medicineId: medicine.id,
      medicineName: medicine.name,
      category: medicine.category,
      quantity: Number(form.quantity),
      reason: form.reason,
      note: form.note,
      pickupLocation: medicine.location || 'Block A — Counter 2',
    })
    setCreatedReq(req)
    setSubmitted(true)
  }

  const handleConfirmBooking = () => {
    const booking = bookMedicine({
      medicineId: medicine.id,
      medicineName: medicine.name,
      category: medicine.category,
      quantity: Number(bookQuantity),
      studentId: studentUser?.studentId || '12206789',
      studentName: studentUser?.fullName || 'Rahul Sharma',
      pickupLocation: medicine.location || 'Block A — Counter 2',
    })
    setCreatedBooking(booking)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <a href="/student" className="hover:text-orange-600 transition-colors">Medicines</a>
          <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900 font-medium">{name}</span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Medicine Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-8">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0">
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-2xl font-extrabold text-gray-900">{name}</h1>
                    <StatusBadge status={status} />
                  </div>
                  <span className="text-sm text-orange-600 font-semibold uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                    {category}
                  </span>
                  <p className="text-gray-500 mt-4 leading-relaxed">{description}</p>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <DetailItem label="Stock Level" value={stock > 0 ? `${stock} units` : 'Out of stock'} />
                <DetailItem label="Price" value={`₹${price}`} />
                <DetailItem label="Expiry Date" value={expiryDate} />
                <DetailItem label="Location" value={location} fullWidth />
                <DetailItem label="Last Updated" value={lastUpdated} />
                <DetailItem label="Pharmacy Hours" value="Mon–Sat: 8AM–8PM" />
              </div>
            </div>

            {/* Pickup Info with QR badge */}
            {status !== 'unavailable' && (
              <div className="card p-6 border border-orange-100 bg-gradient-to-r from-orange-50/50 to-white">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center text-xl flex-shrink-0 shadow-orange">
                    📱
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 text-base flex items-center gap-2">
                      Instant QR Code Pickup Available
                    </h2>
                    <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                      Book this medicine online before walking to the pharmacy. A unique QR code is generated instantly — simply display it on your phone at <strong>{location}</strong> for zero-waiting collection.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right — CTA */}
          <div className="space-y-5">
            {/* Stock Indicator */}
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 mb-4">Stock Status</h3>
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Current Stock</span>
                  <span className="font-semibold text-gray-900">{stock} / 60 units</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      status === 'available' ? 'bg-orange-500' :
                      status === 'low' ? 'bg-amber-500' : 'bg-red-400'
                    }`}
                    style={{ width: `${Math.min((stock / 60) * 100, 100)}%` }}
                  />
                </div>
              </div>
              <StatusBadge status={status} />
            </div>

            {/* Action Card */}
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 mb-4">Actions</h3>
              {status === 'unavailable' ? (
                <>
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl mb-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <div>
                        <div className="font-semibold text-red-700 text-sm">Currently Unavailable</div>
                        <div className="text-red-600 text-xs mt-1">Submit a restock request. Once approved and restocked, your QR code will be generated.</div>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setShowRestockModal(true)} className="btn-primary w-full justify-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Request Restock
                  </button>
                </>
              ) : (
                <>
                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl mb-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <div className="font-semibold text-orange-700 text-sm">{status === 'available' ? 'In Stock — Ready to Book' : 'Low Stock — Hurry!'}</div>
                        <div className="text-orange-600 text-xs mt-1">Generate a digital QR pickup pass now to reserve your medicine.</div>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => { setCreatedBooking(null); setShowPickupModal(true) }} className="btn-primary w-full justify-center text-sm py-3.5 shadow-orange">
                    <span className="text-lg">📲</span>
                    Book Medicine & Get Pickup QR
                  </button>
                </>
              )}
              <a href="/student" className="btn-outline w-full justify-center mt-3 text-sm">
                ← Back to Medicines
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Restock Modal (For Out-Of-Stock) */}
      <Modal isOpen={showRestockModal} onClose={() => { setShowRestockModal(false); setSubmitted(false) }} title="Request Restock">
        {submitted && createdReq ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🎉</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Restock request submitted successfully!</h3>
            <p className="text-gray-500 text-sm mb-6">Staff dashboard has been notified in real time. We'll update you as soon as {name} is restocked.</p>
            <div className="card p-5 text-left space-y-3 bg-orange-50 border border-orange-100">
              <InfoRow label="Request ID" value={createdReq.id} />
              <InfoRow label="Student" value={`${createdReq.studentName} (${createdReq.studentId})`} />
              <InfoRow label="Medicine" value={name} />
              <InfoRow label="Quantity" value={`${createdReq.quantity} unit(s)`} />
              <InfoRow label="Date" value={createdReq.requestDate} />
              <InfoRow label="Status" value="Pending" badge />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => router.push('/student/pickup')}
                className="btn-primary flex-1 justify-center text-sm shadow-orange"
              >
                <span>📱</span>
                <span>View Pickup Pass & QR</span>
              </button>
              <button
                onClick={() => router.push('/student/requests')}
                className="btn-outline flex-1 justify-center text-sm"
              >
                View My Requests
              </button>
              <button
                onClick={() => { setShowRestockModal(false); setSubmitted(false) }}
                className="btn-outline flex-1 justify-center text-sm"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRestockSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Student</label>
              <input
                value={studentUser ? `${studentUser.fullName} (${studentUser.studentId})` : 'Rahul Sharma (12206789)'}
                disabled
                className="input-field bg-gray-50 cursor-not-allowed text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Medicine Name</label>
              <input value={name} disabled className="input-field bg-gray-50 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Requested Quantity</label>
              <input
                type="number" min={1} max={10}
                value={form.quantity}
                onChange={e => setForm({ ...form, quantity: e.target.value })}
                className="input-field" required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Reason <span className="text-red-500">*</span></label>
              <textarea
                value={form.reason}
                onChange={e => setForm({ ...form, reason: e.target.value })}
                className="input-field resize-none" rows={3}
                placeholder="Explain why you need this medicine..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Note</label>
              <textarea
                value={form.note}
                onChange={e => setForm({ ...form, note: e.target.value })}
                className="input-field resize-none" rows={2}
                placeholder="Any additional information (optional)..."
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowRestockModal(false)} className="btn-outline flex-1 justify-center">Cancel</button>
              <button type="submit" className="btn-primary flex-1 justify-center">Submit Restock Request</button>
            </div>
          </form>
        )}
      </Modal>

      {/* BOOKING CONFIRMED MODAL WITH LARGE QR CODE */}
      <Modal
        isOpen={showPickupModal}
        onClose={() => { setShowPickupModal(false); setCreatedBooking(null) }}
        title={createdBooking ? "Booking Confirmed — Pickup QR Code" : "Book Medicine for Pickup"}
      >
        {createdBooking ? (
          <div className="space-y-5">
            {/* Success Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <span>✓</span>
                <span>Booking Confirmed</span>
              </div>
              <h3 className="text-xl font-extrabold text-gray-900">Your Pickup QR Code is Ready!</h3>
              <p className="text-xs text-gray-500 mt-1">
                Show this digital QR code at Block A Counter 2 to claim your medicine.
              </p>
            </div>

            {/* QR Code Card */}
            <div className="p-4 bg-orange-50/50 border border-orange-200 rounded-2xl flex flex-col items-center">
              <QRCodeDisplay
                value={createdBooking.qrPayload}
                size={210}
                title="LPU Campus Pharmacy Pickup Pass"
                subtitle={`Booking ID: ${createdBooking.bookingId} · ${createdBooking.pickupCode}`}
                status={createdBooking.status}
              />
            </div>

            {/* Booking Details Table */}
            <div className="card p-4 space-y-2.5 text-xs bg-white border border-gray-100">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Medicine Name:</span>
                <span className="font-bold text-gray-900">{createdBooking.medicineName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Quantity:</span>
                <span className="font-bold text-orange-600">{createdBooking.quantity} unit(s)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Student Name:</span>
                <span className="font-semibold text-gray-800">{createdBooking.studentName} ({createdBooking.studentId})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Booking ID:</span>
                <span className="font-mono font-bold text-gray-900">{createdBooking.bookingId}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Pickup Location:</span>
                <span className="font-semibold text-gray-800">{createdBooking.pickupLocation}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Booking Date / Time:</span>
                <span className="font-medium text-gray-700">{createdBooking.bookingDate} · {createdBooking.bookingTime || 'Just now'}</span>
              </div>
              <div className="flex justify-between py-1 items-center">
                <span className="text-gray-400 font-semibold uppercase">Current Status:</span>
                <StatusBadge status={createdBooking.status} />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push('/student/pickup')}
                className="btn-outline flex-1 justify-center text-xs py-2.5"
              >
                Track in Pickup Page →
              </button>
              <button
                type="button"
                onClick={() => { setShowPickupModal(false); setCreatedBooking(null) }}
                className="btn-primary flex-1 justify-center text-xs py-2.5"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <div className="font-semibold text-orange-800 text-sm mb-1">Available for Immediate Pickup</div>
              <div className="text-xs text-gray-600">
                Select your required quantity of <strong>{name}</strong>. A digital pickup pass with a scannable QR code will be generated immediately.
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Quantity to Book (Stock: {stock})
              </label>
              <input
                type="number"
                min="1"
                max={Math.min(stock, 5)}
                value={bookQuantity}
                onChange={e => setBookQuantity(e.target.value)}
                className="input-field text-base font-bold text-gray-900"
              />
              <div className="text-[11px] text-gray-400 mt-1">Maximum 5 units per student booking</div>
            </div>

            <div className="space-y-2 text-xs bg-gray-50 p-3.5 rounded-xl border border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-500">Student:</span>
                <span className="font-semibold text-gray-900">{studentUser?.fullName || 'Rahul Sharma'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Pickup Counter:</span>
                <span className="font-semibold text-gray-900">{location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Operating Hours:</span>
                <span className="font-semibold text-gray-900">Mon–Sat: 8:00 AM – 8:00 PM</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setShowPickupModal(false)} className="btn-outline flex-1 justify-center text-sm">
                Cancel
              </button>
              <button onClick={handleConfirmBooking} className="btn-primary flex-1 justify-center text-sm shadow-orange">
                Confirm Booking & Generate QR →
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  )
}

function DetailItem({ label, value, fullWidth }) {
  return (
    <div className={`bg-gray-50 rounded-xl p-4 ${fullWidth ? 'col-span-2 md:col-span-2' : ''}`}>
      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">{label}</div>
      <div className="font-semibold text-gray-900 text-sm">{value}</div>
    </div>
  )
}

function InfoRow({ label, value, badge }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-gray-500">{label}</span>
      {badge ? (
        <span className="badge-pending">{value}</span>
      ) : (
        <span className="text-sm font-semibold text-gray-900">{value}</span>
      )}
    </div>
  )
}
