'use client'
import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { initialRequests } from '../data/requests'

const RequestContext = createContext(null)

const STORAGE_KEY = 'pp_shared_requests'
const CHANNEL_NAME = 'pp_realtime_requests_channel'

function normalizeRequest(r) {
  const pickupCode = r.pickupCode || (r.status === 'ready' || r.status === 'collected' ? `PU-${r.id.slice(-4)}` : null)
  const bookingId = r.bookingId || r.id
  const qrPayload = r.qrPayload || (pickupCode ? `PHARM-PICKUP-${pickupCode}` : `PHARM-PICKUP-${bookingId}`)
  return {
    ...r,
    bookingId,
    pickupCode,
    qrPayload,
    bookingDate: r.bookingDate || r.requestDate || new Date().toISOString().split('T')[0],
  }
}

export function RequestProvider({ children }) {
  const [requests, setRequests] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          return parsed.map(normalizeRequest)
        }
      } catch (e) {
        console.error('Error loading requests from localStorage:', e)
      }
    }
    return initialRequests.map(normalizeRequest)
  })

  const [toasts, setToasts] = useState([])
  const channelRef = useRef(null)

  // Initialize and synchronize with localStorage & BroadcastChannel
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) {
        const normalized = initialRequests.map(normalizeRequest)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
      }
    } catch (e) {}

    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel(CHANNEL_NAME)
      channelRef.current = channel

      channel.onmessage = (event) => {
        const { type, payload } = event.data || {}
        if (type === 'NEW_REQUEST' || type === 'NEW_BOOKING') {
          setRequests((prev) => {
            if (prev.some((r) => r.id === payload.id)) return prev
            return [normalizeRequest(payload), ...prev]
          })
          addToast({
            title: type === 'NEW_BOOKING' ? 'New Medicine Booking' : 'New Restock Request',
            message: `${payload.studentName} booked/requested ${payload.quantity} × ${payload.medicineName}.`,
            id: `toast-${Date.now()}-${Math.random()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            request: payload,
          })
        } else if (type === 'STATUS_UPDATED') {
          setRequests((prev) =>
            prev.map((r) => (r.id === payload.id ? normalizeRequest({ ...r, ...payload.updatedFields }) : r))
          )
        } else if (type === 'SYNC_ALL') {
          if (Array.isArray(payload)) {
            setRequests(payload.map(normalizeRequest))
          }
        }
      }

      const handleStorage = (e) => {
        if (e.key === STORAGE_KEY && e.newValue) {
          try {
            const parsed = JSON.parse(e.newValue)
            setRequests(parsed.map(normalizeRequest))
          } catch (err) {}
        }
      }
      window.addEventListener('storage', handleStorage)

      return () => {
        channel.close()
        window.removeEventListener('storage', handleStorage)
      }
    }
  }, [])

  const persistRequests = (updatedList) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList))
    } catch (e) {
      console.error('Failed to persist requests', e)
    }
  }

  const addToast = useCallback((toast) => {
    setToasts((prev) => [toast, ...prev])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id))
    }, 6000)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // 1. Submit Restock Request (for out-of-stock items)
  const addRequest = useCallback((requestData) => {
    const rawId = requestData.id || `REQ-2026-${String(Math.floor(Math.random() * 900) + 100)}`
    const newReq = normalizeRequest({
      id: rawId,
      bookingId: rawId,
      requestId: rawId,
      studentId: requestData.studentId || '12206789',
      studentName: requestData.studentName || 'Student',
      medicineId: requestData.medicineId || '',
      medicineName: requestData.medicineName || '',
      category: requestData.category || 'General',
      quantity: Number(requestData.quantity) || 1,
      reason: requestData.reason || '',
      note: requestData.note || '',
      requestDate: requestData.requestDate || new Date().toISOString().split('T')[0],
      bookingDate: new Date().toISOString().split('T')[0],
      expectedAvailability: requestData.expectedAvailability || 'Within 48 hours',
      status: requestData.status || 'pending',
      pickupCode: requestData.pickupCode || null,
      pickupLocation: requestData.pickupLocation || 'Block A — Counter 2',
      pharmacyHours: 'Mon–Sat: 8:00 AM – 8:00 PM',
      createdAt: new Date().toISOString(),
    })

    setRequests((prev) => {
      const nextList = [newReq, ...prev]
      persistRequests(nextList)
      return nextList
    })

    if (channelRef.current) {
      try {
        channelRef.current.postMessage({
          type: 'NEW_REQUEST',
          payload: newReq,
        })
      } catch (e) {}
    }

    addToast({
      title: 'New Restock Request',
      message: `${newReq.studentName} requested ${newReq.quantity} × ${newReq.medicineName}.`,
      id: `toast-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      request: newReq,
    })

    return newReq
  }, [addToast])

  // 2. Book an Available Medicine for Pickup (Immediate QR generation & Ready Status)
  const bookMedicine = useCallback((bookingData) => {
    const pickupNumber = Math.floor(Math.random() * 9000) + 1000
    const pickupCode = `PU-${pickupNumber}`
    const bookingId = `BOOK-2026-${pickupNumber}`
    const qrPayload = `PHARM-PICKUP-${pickupCode}`

    const newBooking = normalizeRequest({
      id: bookingId,
      bookingId,
      requestId: bookingId,
      studentId: bookingData.studentId || '12206789',
      studentName: bookingData.studentName || 'Student',
      medicineId: bookingData.medicineId,
      medicineName: bookingData.medicineName,
      category: bookingData.category || 'General',
      quantity: Number(bookingData.quantity) || 1,
      reason: bookingData.reason || 'Direct medicine pickup booking',
      note: bookingData.note || '',
      requestDate: new Date().toISOString().split('T')[0],
      bookingDate: new Date().toISOString().split('T')[0],
      bookingTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'ready', // Ready for Pickup immediately since it is in stock!
      pickupCode,
      qrPayload,
      pickupLocation: bookingData.pickupLocation || 'Block A — Counter 2',
      pharmacyHours: 'Mon–Sat: 8:00 AM – 8:00 PM',
      createdAt: new Date().toISOString(),
    })

    setRequests((prev) => {
      const nextList = [newBooking, ...prev]
      persistRequests(nextList)
      return nextList
    })

    if (channelRef.current) {
      try {
        channelRef.current.postMessage({
          type: 'NEW_BOOKING',
          payload: newBooking,
        })
      } catch (e) {}
    }

    addToast({
      title: 'New Medicine Booking (Ready)',
      message: `${newBooking.studentName} booked ${newBooking.quantity} × ${newBooking.medicineName} (${pickupCode}).`,
      id: `toast-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      request: newBooking,
    })

    return newBooking
  }, [addToast])

  // 3. Update Request Status (by Staff or QR verification)
  const updateRequestStatus = useCallback((id, newStatus, extraData = {}) => {
    const updatedFields = {
      status: newStatus,
      ...extraData,
    }

    if (newStatus === 'ready' && !extraData.pickupCode) {
      const code = `PU-${Math.floor(Math.random() * 9000) + 1000}`
      updatedFields.pickupCode = code
      updatedFields.qrPayload = `PHARM-PICKUP-${code}`
    }

    if (newStatus === 'collected') {
      updatedFields.collectedAt = new Date().toISOString()
      updatedFields.collectedDate = new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    setRequests((prev) => {
      const nextList = prev.map((req) => {
        if (req.id === id || req.bookingId === id || req.pickupCode === id) {
          return normalizeRequest({
            ...req,
            ...updatedFields,
          })
        }
        return req
      })
      persistRequests(nextList)
      return nextList
    })

    if (channelRef.current) {
      try {
        channelRef.current.postMessage({
          type: 'STATUS_UPDATED',
          payload: { id, updatedFields },
        })
      } catch (e) {}
    }
  }, [])

  // 4. Verify QR Code Scanner Payload
  const verifyQRCode = useCallback((scannedCode) => {
    if (!scannedCode || typeof scannedCode !== 'string') {
      return {
        valid: false,
        status: 'invalid',
        message: 'Empty or invalid barcode data.',
        request: null,
        canHandover: false,
      }
    }

    const clean = scannedCode.trim()
    // Extract code if format is PHARM-PICKUP-{code}
    const cleanCode = clean.replace(/^PHARM-PICKUP-/, '')

    const found = requests.find((r) => {
      return (
        r.qrPayload === clean ||
        r.pickupCode === clean ||
        r.pickupCode === cleanCode ||
        r.id === clean ||
        r.bookingId === clean ||
        (r.pickupCode && clean.includes(r.pickupCode))
      )
    })

    if (!found) {
      return {
        valid: false,
        status: 'not_found',
        message: `Invalid QR Code — No booking found matching "${clean}".`,
        request: null,
        canHandover: false,
      }
    }

    if (found.status === 'collected') {
      return {
        valid: false,
        status: 'collected',
        message: `Already Collected — This medicine was already collected on ${found.collectedDate || 'earlier date'}.`,
        request: found,
        canHandover: false,
      }
    }

    if (found.status === 'rejected') {
      return {
        valid: false,
        status: 'rejected',
        message: 'Request was Rejected by pharmacy staff. Cannot dispense medicine.',
        request: found,
        canHandover: false,
      }
    }

    if (found.status === 'pending' || found.status === 'approved' || found.status === 'restocked') {
      return {
        valid: false,
        status: found.status,
        message: `Medicine not yet ready for pickup. Current stage: ${found.status.toUpperCase()}.`,
        request: found,
        canHandover: false,
      }
    }

    if (found.status === 'ready') {
      return {
        valid: true,
        status: 'ready',
        message: 'Valid Pickup – Medicine can be handed over.',
        request: found,
        canHandover: true,
      }
    }

    return {
      valid: false,
      status: found.status,
      message: `Status is ${found.status}.`,
      request: found,
      canHandover: false,
    }
  }, [requests])

  return (
    <RequestContext.Provider
      value={{
        requests,
        toasts,
        addRequest,
        bookMedicine,
        updateRequestStatus,
        verifyQRCode,
        removeToast,
      }}
    >
      {children}
    </RequestContext.Provider>
  )
}

export function useRequests() {
  const ctx = useContext(RequestContext)
  if (!ctx) {
    throw new Error('useRequests must be used within a RequestProvider')
  }
  return ctx
}
