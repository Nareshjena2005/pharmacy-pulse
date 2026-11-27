'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { useRequests } from '../context/RequestContext'
import { getStaffConfig } from '../utils/rbac'
import { medicines } from '../data/medicines'

const iconMap = {
  dashboard: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  inventory: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  clock: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  clipboard: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  checkCircle: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  qrcode: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  shield: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  cog: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
}

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const pathname = usePathname()
  const router = useRouter()
  const { staffUser, logoutStaff } = useAuth()
  const { requests } = useRequests()

  const config = getStaffConfig(staffUser?.id)
  const sidebarItems = config?.sidebarItems || []

  // Dynamic counts for badges
  const pendingCount = requests.filter((r) => r.status === 'pending').length
  const readyCount = requests.filter((r) => r.status === 'ready').length
  const lowStockCount = medicines.filter((m) => m.status === 'low').length
  const expiringCount = medicines.filter((m) => {
    const days = Math.ceil((new Date(m.expiryDate) - new Date('2026-11-14')) / (1000 * 60 * 60 * 24))
    return days <= 90
  }).length

  const getBadgeValue = (key) => {
    if (key === 'pending') return pendingCount > 0 ? pendingCount : null
    if (key === 'ready') return readyCount > 0 ? readyCount : null
    if (key === 'lowStock') return lowStockCount > 0 ? lowStockCount : null
    if (key === 'expiring') return expiringCount > 0 ? expiringCount : null
    return null
  }

  const handleLogout = () => {
    logoutStaff()
    router.push('/login/staff')
    onMobileClose && onMobileClose()
  }

  const isActive = (href) => {
    if (href === '/staff') return pathname === '/staff'
    return pathname === href || pathname?.startsWith(`${href}/`)
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Branding */}
      <div className="px-6 py-5 border-b border-orange-600/25">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 border border-white/20 shadow-sm flex items-center justify-center flex-shrink-0">
            <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="font-bold text-white text-base leading-tight">Pharmacy Pulse</div>
            <div className="text-orange-200 text-[10px] font-semibold tracking-wider uppercase">LPU Campus Pharmacy</div>
          </div>
        </div>

        {/* User Role Card */}
        {staffUser && (
          <div className="mt-4 p-3 bg-white/10 rounded-xl border border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-base">{config.avatar}</span>
              <div className="min-w-0 flex-1">
                <div className="text-white font-bold truncate">{staffUser.name}</div>
                <div className="text-orange-200 text-[11px] font-medium">{config.roleTitle}</div>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-orange-200/80">
              <span className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-white">{staffUser.id}</span>
              <span className="truncate max-w-[120px]">{config.responsibility}</span>
            </div>
          </div>
        )}
      </div>

      {/* Role Navigation */}
      <div className="px-4 py-3">
        <div className="text-[10px] uppercase font-bold tracking-wider text-orange-200/70 px-3 mb-2">
          {config.roleTitle} Navigation
        </div>
        <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-320px)]">
          {sidebarItems.map((item) => {
            const badgeVal = item.badgeKey ? getBadgeValue(item.badgeKey) : null
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onMobileClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group relative ${
                  isActive(item.href)
                    ? 'bg-white text-orange-600 shadow-sm font-semibold'
                    : 'text-orange-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={`flex-shrink-0 ${isActive(item.href) ? 'text-orange-600' : 'text-orange-200 group-hover:text-white'}`}>
                  {iconMap[item.icon] || iconMap.dashboard}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
                {badgeVal !== null && (
                  <span
                    className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                      isActive(item.href)
                        ? 'bg-orange-500 text-white'
                        : 'bg-white/20 text-white'
                    }`}
                  >
                    {badgeVal}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="mt-auto px-4 pb-5 border-t border-orange-600/25 pt-3 space-y-1">
        <Link
          href="/"
          onClick={onMobileClose}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-orange-200 hover:bg-white/10 hover:text-white transition-colors text-sm"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Main Site</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-red-200 hover:bg-red-950/40 hover:text-white transition-colors text-sm font-medium"
        >
          <svg className="w-5 h-5 text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Logout ({staffUser?.id})</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gradient-to-b from-orange-600 to-orange-700 h-screen sticky top-0 flex-shrink-0 shadow-lg">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={onMobileClose} />
          <div className="relative w-72 bg-gradient-to-b from-orange-600 to-orange-700 h-full shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  )
}
