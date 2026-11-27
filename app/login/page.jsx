'use client'
import Link from 'next/link'

export default function LoginChoicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex flex-col">
      {/* Header */}
      <header className="px-6 py-5">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-orange-200 shadow-sm flex items-center justify-center flex-shrink-0 p-0.5">
            <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-bold text-gray-900 text-lg">Pharmacy Pulse</span>
            <div className="text-orange-500 text-xs font-semibold tracking-wider uppercase">LPU Campus Pharmacy</div>
          </div>
        </Link>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Badge */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-white p-1 shadow-md border-2 border-orange-200 hover:scale-105 transition-transform">
                <img src="/lpu-logo.png" alt="Lovely Professional University" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-4 border border-orange-200">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Lovely Professional University · Campus Pharmacy
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">Who are you?</h1>
            <p className="text-gray-500 text-lg">Select your portal to continue to Pharmacy Pulse.</p>
          </div>

          {/* Choice Cards with OR Divider */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">

            {/* Center OR circle on desktop */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-2 border-orange-200 shadow-md items-center justify-center text-xs font-black text-orange-600 z-10 pointer-events-none uppercase tracking-wider">
              OR
            </div>

            {/* Student Card */}
            <Link href="/login/student" className="group">
              <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center hover:border-orange-400 hover:shadow-cardHover transition-all duration-200 hover:-translate-y-1 cursor-pointer h-full flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-5xl mb-5 group-hover:bg-orange-100 transition-colors">
                  🎓
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Student Login</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                  LPU students — search medicines, request restocks, and track your pickup status.
                </p>
                <div className="w-full py-3 px-6 bg-orange-500 text-white font-semibold rounded-xl group-hover:bg-orange-600 transition-colors shadow-orange text-sm">
                  Student Login →
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  New student?{' '}
                  <span className="text-orange-500 font-semibold hover:underline">
                    Register here
                  </span>
                </div>
              </div>
            </Link>

            {/* Mobile OR divider */}
            <div className="md:hidden flex items-center gap-3 my-1">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase">OR</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Staff Card */}
            <Link href="/login/staff" className="group">
              <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 text-center hover:border-orange-700 hover:shadow-cardHover transition-all duration-200 hover:-translate-y-1 cursor-pointer h-full flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-900/5 rounded-2xl flex items-center justify-center text-5xl mb-5 group-hover:bg-orange-900/10 transition-colors">
                  👨‍⚕️
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Pharmacy Staff</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                  Pharmacy employees — manage inventory, approve requests, and monitor stock levels.
                </p>
                <div className="w-full py-3 px-6 bg-gray-900 text-white font-semibold rounded-xl group-hover:bg-orange-800 transition-colors text-sm">
                  Staff Login →
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  Credentials provided by pharmacy admin
                </div>
              </div>
            </Link>
          </div>

          {/* Back to home */}
          <div className="text-center mt-8">
            <Link href="/" className="text-sm text-gray-400 hover:text-orange-600 transition-colors">
              ← Back to Pharmacy Pulse Home
            </Link>
          </div>
        </div>
      </main>

      {/* Footer note */}
      <div className="text-center pb-6 text-xs text-gray-400">
        Pharmacy Pulse · LPU Student Health Services · Campus Pharmacy
      </div>
    </div>
  )
}
