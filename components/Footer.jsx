'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white p-0.5 border border-orange-500 shadow-sm flex items-center justify-center flex-shrink-0">
                <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-white text-lg">Pharmacy Pulse</div>
                <div className="text-orange-400 text-xs font-semibold tracking-wider uppercase">Lovely Professional University</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              The official pharmacy availability tracker for Lovely Professional University students. Know before you go.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-orange-400 font-medium">Pharmacy Open · Mon–Sat 8AM–8PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link href="/student" className="hover:text-orange-400 transition-colors">Find Medicine</Link></li>
              <li><Link href="/student/requests" className="hover:text-orange-400 transition-colors">My Requests</Link></li>
              <li><Link href="/student/pickup" className="hover:text-orange-400 transition-colors">Pickup Status</Link></li>
              <li><Link href="/staff" className="hover:text-orange-400 transition-colors">Staff Login</Link></li>
            </ul>
          </div>

          {/* Campus Info */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Campus Info</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Block A, Main Campus
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Mon–Sat: 8AM – 8PM
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Student Health Services
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 Pharmacy Pulse — LPU Student Health Services. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Built for LPU Campus · Lovely Professional University
          </p>
        </div>
      </div>
    </footer>
  )
}
