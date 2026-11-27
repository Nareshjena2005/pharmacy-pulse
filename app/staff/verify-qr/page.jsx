'use client'
import { useState, useRef, useEffect } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import StatusBadge from '../../../components/StatusBadge'
import { useRequests } from '../../../context/RequestContext'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

export default function VerifyQRPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [scannedInput, setScannedInput] = useState('')
  const [scanResult, setScanResult] = useState(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState(null)
  const [dispensedSuccess, setDispensedSuccess] = useState(false)

  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const { requests, verifyQRCode, updateRequestStatus } = useRequests()
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  const readyOrders = requests.filter(r => r.status === 'ready')

  // Handle barcode verification
  const handleVerify = (codeToVerify) => {
    const code = codeToVerify || scannedInput
    if (!code) return
    const res = verifyQRCode(code)
    setScanResult(res)
    setDispensedSuccess(false)
  }

  // Handle Handover Confirmation
  const handleConfirmHandover = () => {
    if (!scanResult?.request) return
    updateRequestStatus(scanResult.request.id, 'collected')
    setDispensedSuccess(true)
    // Update local scanResult status
    setScanResult(prev => ({
      ...prev,
      canHandover: false,
      status: 'collected',
      message: 'Medicine successfully handed over and marked as Collected.',
      request: {
        ...prev.request,
        status: 'collected',
        collectedDate: 'Just now',
      }
    }))
  }

  // Start Camera for scanning demonstration
  const startCamera = async () => {
    setCameraError(null)
    try {
      if (!navigator?.mediaDevices?.getUserMedia) {
        throw new Error('Camera API is not supported in this browser environment.')
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCameraActive(true)
    } catch (err) {
      setCameraError('Camera access unavailable. Use the manual Barcode Input or Quick Test buttons below.')
      setCameraActive(false)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setCameraActive(false)
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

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
                <h1 className="text-xl font-bold text-gray-900">QR Code Scanner & Verification</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                  Counter 2 Verification Station
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Scan student digital pickup QR passes to verify booking validity and dispense medicine.
              </p>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Station Officer: <strong className="text-orange-600">{staffUser?.name}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-5xl space-y-6">
          {/* Top Quick Guide */}
          <div className="p-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl shadow-orange flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">
                📲
              </div>
              <div>
                <h2 className="font-bold text-sm">Real-Time QR Barcode Verification</h2>
                <p className="text-xs text-orange-100 mt-0.5">
                  Point barcode scanner gun or camera at the student's digital pass, or type the code below.
                </p>
              </div>
            </div>
            <div className="text-xs bg-white text-orange-700 font-bold px-3 py-1.5 rounded-xl shadow-xs">
              {readyOrders.length} Orders Ready to Dispense
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Scanner & Input (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Camera Scanner Box */}
              <div className="card p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    Optical QR Code Scanner
                  </h3>
                  <button
                    onClick={cameraActive ? stopCamera : startCamera}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all ${
                      cameraActive
                        ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                        : 'bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100'
                    }`}
                  >
                    {cameraActive ? 'Stop Camera' : '📷 Open Camera Scanner'}
                  </button>
                </div>

                {cameraActive ? (
                  <div className="relative w-full h-64 bg-black rounded-2xl overflow-hidden flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                    {/* Reticle / Target overlay */}
                    <div className="absolute w-44 h-44 border-2 border-orange-400 rounded-2xl pointer-events-none flex items-center justify-center">
                      <div className="w-full h-0.5 bg-orange-500 animate-pulse" />
                    </div>
                    <div className="absolute bottom-3 text-center text-[11px] text-white bg-black/60 px-3 py-1 rounded-full">
                      Align QR code inside orange target
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-44 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center p-4">
                    <span className="text-3xl mb-2">📸</span>
                    <span className="text-xs font-semibold text-gray-700">Camera scanner standby</span>
                    <span className="text-[11px] text-gray-400 mt-0.5">Click &ldquo;Open Camera Scanner&rdquo; or use barcode input below</span>
                  </div>
                )}

                {cameraError && (
                  <div className="mt-3 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                    ℹ️ {cameraError}
                  </div>
                )}
              </div>

              {/* Manual Barcode / Scanner Gun Input */}
              <div className="card p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm mb-2">
                  Scanner Gun / Barcode Input
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  Laser scanner automatically types the payload here. Or type/paste code (e.g. <code>PHARM-PICKUP-PU-4521</code> or <code>PU-4521</code>).
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleVerify()
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={scannedInput}
                    onChange={(e) => setScannedInput(e.target.value)}
                    placeholder="e.g. PHARM-PICKUP-PU-4521 or PU-4521"
                    className="input-field font-mono text-sm uppercase tracking-wide flex-1"
                  />
                  <button type="submit" className="btn-primary text-xs px-5 whitespace-nowrap shadow-orange">
                    Verify Code →
                  </button>
                </form>

                {/* Quick Test Barcode Buttons */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2">
                    ⚡ Quick Test Active Ready QRs (1-Click Test):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {readyOrders.length === 0 ? (
                      <span className="text-xs text-gray-400">No active ready orders to simulate.</span>
                    ) : (
                      readyOrders.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            const code = r.qrPayload || `PHARM-PICKUP-${r.pickupCode}`
                            setScannedInput(code)
                            handleVerify(code)
                          }}
                          className="px-2.5 py-1.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
                        >
                          <span>💊 {r.medicineName}</span>
                          <span className="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-orange-200">
                            {r.pickupCode}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Scan Result & Handover Box (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="card p-6 border-2 border-gray-100 h-full flex flex-col">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
                  <h3 className="font-bold text-gray-900 text-sm">Verification Result</h3>
                  {scanResult && (
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      scanResult.valid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {scanResult.valid ? 'VALID PICKUP' : 'VERIFICATION FAILED'}
                    </span>
                  )}
                </div>

                {!scanResult ? (
                  <div className="my-auto py-12 text-center text-gray-400">
                    <span className="text-4xl block mb-2">🔍</span>
                    <p className="text-sm font-semibold text-gray-600">Awaiting Scan Input</p>
                    <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                      Scan a student&apos;s digital pickup QR or select a test code to view verification details.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 flex-1 flex flex-col">
                    {/* Status Alert Banner */}
                    <div className={`p-4 rounded-2xl border-2 flex items-start gap-3 ${
                      scanResult.valid
                        ? 'bg-green-50 border-green-300 text-green-900'
                        : scanResult.status === 'collected'
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-red-50 border-red-300 text-red-900'
                    }`}>
                      <div className="text-2xl flex-shrink-0">
                        {scanResult.valid ? '✅' : scanResult.status === 'collected' ? '⚠️' : '❌'}
                      </div>
                      <div>
                        <div className="font-extrabold text-sm">
                          {scanResult.valid
                            ? 'Valid Pickup – Medicine can be handed over.'
                            : scanResult.status === 'collected'
                            ? 'Already Collected'
                            : 'Verification Rejected'}
                        </div>
                        <div className="text-xs mt-0.5 leading-relaxed">{scanResult.message}</div>
                      </div>
                    </div>

                    {/* Booking Details Details Card */}
                    {scanResult.request && (
                      <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2.5 text-xs">
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Student Name:</span>
                          <span className="font-extrabold text-gray-900 text-sm">{scanResult.request.studentName}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Student ID:</span>
                          <span className="font-mono font-bold text-orange-600">{scanResult.request.studentId}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Medicine:</span>
                          <span className="font-extrabold text-gray-900">{scanResult.request.medicineName}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Quantity to Dispense:</span>
                          <span className="font-extrabold text-orange-600 text-sm">{scanResult.request.quantity} unit(s)</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Booking ID:</span>
                          <span className="font-mono text-gray-700">{scanResult.request.bookingId || scanResult.request.id}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-gray-200/60">
                          <span className="text-gray-400 font-bold uppercase">Booking Date:</span>
                          <span className="text-gray-700">{scanResult.request.bookingDate || scanResult.request.requestDate}</span>
                        </div>
                        <div className="flex justify-between py-1 items-center">
                          <span className="text-gray-400 font-bold uppercase">Current Status:</span>
                          <StatusBadge status={scanResult.request.status} />
                        </div>
                      </div>
                    )}

                    {/* Handover Action Button */}
                    <div className="mt-auto pt-3">
                      {scanResult.canHandover ? (
                        <button
                          type="button"
                          onClick={handleConfirmHandover}
                          className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                        >
                          <span>✓ Confirm Handover & Mark as Collected</span>
                        </button>
                      ) : dispensedSuccess ? (
                        <div className="p-3 bg-green-100 text-green-900 rounded-xl text-center text-xs font-bold border border-green-200">
                          ✓ Handover recorded! Student portal updated in real-time.
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="w-full py-3 bg-gray-100 text-gray-400 rounded-xl font-semibold text-xs cursor-not-allowed"
                        >
                          Handover Not Permitted
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
