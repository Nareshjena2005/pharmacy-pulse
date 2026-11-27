'use client'
import { useState } from 'react'

export default function QRCodeDisplay({
  value,
  size = 220,
  title = 'Pickup Verification QR',
  subtitle = 'Show this at Block A Counter 2',
  status = 'ready',
}) {
  const [copied, setCopied] = useState(false)
  const isCollected = status === 'collected'
  const displayValue = value || 'PHARM-PICKUP-PU-4521'

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(displayValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="flex flex-col items-center text-center">
      {/* QR Container Card */}
      <div className="relative p-4 bg-white rounded-3xl shadow-md border-2 border-orange-200 flex flex-col items-center max-w-[280px] w-full">
        {/* Top Header inside pass */}
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100 w-full justify-center">
          <img src="/lpu-logo.png" alt="LPU" className="w-5 h-5 rounded-full object-contain" />
          <span className="text-[11px] font-bold text-gray-800 tracking-wider uppercase">LPU Campus Pharmacy</span>
        </div>

        {/* QR Image Box */}
        <div className="relative bg-white p-2 rounded-2xl border border-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src="/qr-code.png"
            alt="Pickup QR Code"
            width={size}
            height={size}
            className={`w-[${size}px] h-[${size}px] max-w-[200px] max-h-[200px] object-contain transition-all duration-200 ${
              isCollected ? 'opacity-25 grayscale' : 'opacity-100'
            }`}
          />

          {/* Overlay if Collected */}
          {isCollected && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 bg-white/70 backdrop-blur-xs">
              <div className="bg-green-600 text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider border-2 border-white flex items-center gap-1.5">
                <span>✓</span>
                <span>COLLECTED / USED</span>
              </div>
              <p className="text-[10px] text-gray-800 bg-white/90 px-2 py-0.5 rounded mt-1.5 font-bold shadow-xs">
                Medicine Dispensed
              </p>
            </div>
          )}
        </div>

        {/* Payload / Pickup Code Badge */}
        <div className="mt-3 w-full bg-orange-50 border border-orange-200 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-orange-900 tracking-wide truncate">
            {displayValue}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="text-[11px] font-bold text-orange-600 hover:text-orange-800 hover:underline flex-shrink-0"
            title="Copy identifier"
          >
            {copied ? 'Copied! ✓' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="mt-3">
        <div className="text-xs font-bold text-gray-900">{title}</div>
        <div className="text-[11px] text-gray-500 mt-0.5">{subtitle}</div>
      </div>
    </div>
  )
}
