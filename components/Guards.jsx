'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'
import { isRouteAllowedForStaff, getStaffConfig, getRequiredRoleForRoute } from '../utils/rbac'

export function StudentGuard({ children }) {
  const { isStudentAuth, isStaffAuth, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (isStaffAuth) {
      router.replace('/access-denied')
      return
    }
    if (!isStudentAuth) {
      router.replace('/login/student')
    }
  }, [isStudentAuth, isStaffAuth, loading, router])

  if (loading) return <FullPageLoader />
  if (!isStudentAuth || isStaffAuth) return <FullPageLoader />
  return children
}

export function StaffGuard({ children }) {
  const { isStaffAuth, isStudentAuth, staffUser, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (loading) return
    if (isStudentAuth && !isStaffAuth) {
      router.replace('/access-denied')
      return
    }
    if (!isStaffAuth) {
      router.replace('/login/staff')
      return
    }
  }, [isStaffAuth, isStudentAuth, loading, router])

  if (loading) return <FullPageLoader />
  if (!isStaffAuth || !staffUser) return <FullPageLoader />

  // Check RBAC permission for this specific staff route
  const isAllowed = isRouteAllowedForStaff(staffUser.id, pathname)

  if (!isAllowed) {
    const config = getStaffConfig(staffUser.id)
    const requiredRole = getRequiredRoleForRoute(pathname)

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="card max-w-lg w-full p-8 text-center border-2 border-red-100 shadow-xl">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
            🔒
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-red-700 border border-red-200 mb-3">
            Permission Restricted
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Access Denied</h2>

          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            You don't have permission to access <strong className="text-gray-900">{pathname}</strong>.
          </p>

          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left space-y-2 mb-6 text-xs">
            <div className="flex justify-between py-1 border-b border-gray-200/60">
              <span className="text-gray-400 font-semibold uppercase">Current Account:</span>
              <span className="font-bold text-gray-800">{staffUser.name} ({staffUser.id})</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200/60">
              <span className="text-gray-400 font-semibold uppercase">Your Role:</span>
              <span className="font-bold text-orange-600">{config?.roleTitle}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200/60">
              <span className="text-gray-400 font-semibold uppercase">Primary Responsibility:</span>
              <span className="font-medium text-gray-700">{config?.responsibility}</span>
            </div>
            <div className="flex flex-col gap-1 py-1 text-red-600">
              <span className="font-semibold uppercase tracking-wider text-[10px]">Required Authorization:</span>
              <span className="font-bold text-xs bg-red-50 p-1.5 rounded border border-red-100">{requiredRole}</span>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Link href="/staff" className="btn-primary w-full justify-center text-sm py-2.5">
              ← Return to Your Role Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return children
}

function FullPageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="text-center">
        <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-orange animate-pulse">
          <span className="text-white font-bold text-2xl">Rx</span>
        </div>
        <div className="text-gray-500 text-sm font-medium">Verifying Staff Authorization…</div>
      </div>
    </div>
  )
}
