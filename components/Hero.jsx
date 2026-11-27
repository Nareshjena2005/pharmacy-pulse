'use client'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-50 pt-16 pb-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-orange-100 rounded-full opacity-50 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-72 h-72 bg-orange-50 rounded-full opacity-60 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 bg-orange-100 text-orange-900 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-orange-200">
              <img src="/lpu-logo.png" alt="LPU Logo" className="w-5 h-5 rounded-full object-contain bg-white" />
              <span>Lovely Professional University</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Know Before
              <span className="block text-orange-500">You Go.</span>
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              Check medicine availability, request restocks and track your pharmacy pickup — all from one place.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/login/student" className="btn-primary text-base px-8 py-3.5">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19A8 8 0 103 11a8 8 0 008 8z" />
                </svg>
                Find Medicine
              </Link>
              <Link href="/staff" className="btn-secondary text-base px-8 py-3.5">
                Staff Dashboard
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-gray-100">
              <div>
                <div className="text-2xl font-bold text-gray-900">120+</div>
                <div className="text-sm text-gray-500">Medicines Listed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">8AM–8PM</div>
                <div className="text-sm text-gray-500">Pharmacy Hours</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">24hrs</div>
                <div className="text-sm text-gray-500">Avg. Restock Time</div>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm">
              {/* Availability Card */}
              <div className="card p-6 shadow-cardHover">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Pharmacy Availability</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Live stock status</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-orange-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
                    Live
                  </div>
                </div>

                <div className="space-y-3">
                  <MedicineRow icon="💊" name="Paracetamol" status="available" qty={42} />
                  <MedicineRow icon="💊" name="Vitamin C" status="low" qty={8} />
                  <MedicineRow icon="💊" name="Ibuprofen" status="unavailable" qty={0} />
                  <MedicineRow icon="💊" name="ORS Sachets" status="available" qty={55} />
                  <MedicineRow icon="💊" name="Cetirizine" status="low" qty={10} />
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100">
                  <Link href="/login/student" className="btn-primary w-full justify-center text-sm py-2.5">
                    Search All Medicines
                  </Link>
                </div>
              </div>

              {/* Info pill */}
              <div className="flex items-center gap-3 mt-4 bg-white border border-orange-100 rounded-xl px-4 py-3 shadow-sm">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-900">Block A — Campus Pharmacy</div>
                  <div className="text-xs text-gray-400">Mon–Sat · 8:00 AM to 8:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MedicineRow({ icon, name, status, qty }) {
  const statusConfig = {
    available: { label: 'Available', dot: 'bg-orange-500', text: 'text-orange-600', bg: 'bg-orange-50' },
    low: { label: 'Low Stock', dot: 'bg-amber-500', text: 'text-amber-600', bg: 'bg-amber-50' },
    unavailable: { label: 'Unavailable', dot: 'bg-red-500', text: 'text-red-600', bg: 'bg-red-50' },
  }
  const cfg = statusConfig[status]
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-orange-50 transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <div>
          <div className="text-sm font-semibold text-gray-900">{name}</div>
          <div className="text-xs text-gray-400">{qty > 0 ? `${qty} units` : 'Out of stock'}</div>
        </div>
      </div>
      <div className={`flex items-center gap-1.5 text-xs font-semibold ${cfg.text} ${cfg.bg} px-2.5 py-1 rounded-full`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
        {cfg.label}
      </div>
    </div>
  )
}
