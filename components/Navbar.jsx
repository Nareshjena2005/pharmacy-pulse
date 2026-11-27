'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname  = usePathname()
  const router    = useRouter()
  const { studentUser, staffUser, isStudentAuth, isStaffAuth, logoutStudent, logoutStaff } = useAuth()

  const isActive = (href) => pathname === href

  const handleLogout = () => {
    if (isStudentAuth) { logoutStudent(); router.push('/login/student') }
    else if (isStaffAuth) { logoutStaff(); router.push('/login/staff') }
    setMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-orange-200 shadow-sm flex items-center justify-center flex-shrink-0 p-0.5">
              <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-gray-900 text-lg tracking-tight">Pharmacy Pulse</span>
              <div className="text-orange-500 text-xs font-semibold tracking-wider uppercase">LPU Campus Pharmacy</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/" label="Home" active={isActive('/')} />
            {isStudentAuth ? (
              <>
                <NavLink href="/student" label="Medicines" active={isActive('/student')} />
                <NavLink href="/student/requests" label="My Requests" active={isActive('/student/requests')} />
                <NavLink href="/student/pickup" label="Pickup Pass 📱" active={isActive('/student/pickup')} />
              </>
            ) : (
              <NavLink href="/student" label="Student Portal" active={pathname?.startsWith('/student')} />
            )}
            <NavLink href="/staff" label="Pharmacy Staff" active={pathname?.startsWith('/staff')} />
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            {isStudentAuth && studentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-full">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {studentUser.avatar}
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{studentUser.fullName.split(' ')[0]}</span>
                  <span className="text-xs text-gray-400">{studentUser.studentId}</span>
                </div>
                <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-red-600 transition-colors font-medium">
                  Logout
                </button>
              </div>
            ) : isStaffAuth && staffUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-full">
                  <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {staffUser.name.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{staffUser.name.split(' ')[0]}</span>
                  <span className="text-xs text-gray-400">{staffUser.id}</span>
                </div>
                <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-red-600 transition-colors font-medium">
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="btn-primary text-sm py-2 px-5">
                Login
              </Link>
            )}
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          <MobileNavLink href="/" label="Home" onClick={() => setMenuOpen(false)} />
          {isStudentAuth ? (
            <>
              <MobileNavLink href="/student" label="Medicines" onClick={() => setMenuOpen(false)} />
              <MobileNavLink href="/student/requests" label="My Requests" onClick={() => setMenuOpen(false)} />
              <MobileNavLink href="/student/pickup" label="Pickup Pass 📱" onClick={() => setMenuOpen(false)} />
            </>
          ) : (
            <MobileNavLink href="/student" label="Student Portal" onClick={() => setMenuOpen(false)} />
          )}
          <MobileNavLink href="/staff" label="Pharmacy Staff" onClick={() => setMenuOpen(false)} />
          <div className="pt-3">
            {(isStudentAuth || isStaffAuth) ? (
              <div className="space-y-2">
                <div className="px-4 py-2 text-sm text-gray-600 font-medium bg-orange-50 rounded-lg">
                  Logged in as: <strong>{isStudentAuth ? studentUser?.fullName : staffUser?.name}</strong>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 bg-red-50 text-red-600 font-semibold rounded-xl border border-red-200 text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="btn-primary w-full justify-center text-sm" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLink({ href, label, active }) {
  return (
    <Link href={href} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
      active ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
    }`}>
      {label}
    </Link>
  )
}

function MobileNavLink({ href, label, onClick }) {
  return (
    <Link href={href} onClick={onClick}
      className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
      {label}
    </Link>
  )
}
