'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../../../context/AuthContext'
import { AuthLayout, ErrorAlert } from '../student/page'
import { STAFF_ACCOUNTS } from '../../../utils/rbac'

export default function StaffLoginPage() {
  const { loginStaff, isStaffAuth } = useAuth()
  const router = useRouter()
  const [form, setForm]       = useState({ employeeId: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  if (isStaffAuth) { router.replace('/staff'); return null }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const result = loginStaff({ employeeId: form.employeeId, password: form.password })
    setLoading(false)
    if (result.success) {
      router.push('/staff')
    } else {
      setError(result.error)
    }
  }

  const handleQuickFill = (id, pass) => {
    setForm({ employeeId: id, password: pass })
  }

  return (
    <AuthLayout
      icon="👨‍⚕️"
      title="Staff Login"
      subtitle="Select or enter your credentials to open your role-specific dashboard."
      accentColor="gray"
      switchLink={{ href: '/login/student', label: 'LPU Student? Login here →' }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorAlert message={error} />}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Staff ID / Employee ID
          </label>
          <input
            type="text"
            value={form.employeeId}
            onChange={e => setForm({ ...form, employeeId: e.target.value.toUpperCase() })}
            placeholder="e.g. PHARM001"
            className="input-field uppercase tracking-widest font-mono"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="Enter staff password"
              className="input-field pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors"
            >
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full justify-center py-3.5 text-base font-semibold bg-gray-900 text-white rounded-xl hover:bg-orange-800 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Authenticating & Loading Permissions…
            </>
          ) : (
            <>Sign In to Role Dashboard →</>
          )}
        </button>
      </form>

      {/* Role-Based Quick Fill Demo Accounts */}
      <div className="mt-6 pt-5 border-t border-gray-100">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
            3 Staff Roles Available
          </span>
          <span className="text-[10px] text-gray-400">Click to autofill</span>
        </div>

        <div className="space-y-2">
          {/* PHARM001 */}
          <button
            type="button"
            onClick={() => handleQuickFill('PHARM001', 'pharmacy@123')}
            className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${
              form.employeeId === 'PHARM001'
                ? 'bg-orange-50 border-orange-400 shadow-sm'
                : 'bg-gray-50 border-gray-200 hover:bg-orange-50/50 hover:border-orange-300'
            }`}
          >
            <div>
              <div className="font-bold text-gray-900">Dr. Amit Sharma</div>
              <div className="text-[11px] text-orange-700 font-semibold">Senior Pharmacist · Inventory Control</div>
            </div>
            <span className="font-mono text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-700">
              PHARM001
            </span>
          </button>

          {/* PHARM002 */}
          <button
            type="button"
            onClick={() => handleQuickFill('PHARM002', 'lpu@staff')}
            className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${
              form.employeeId === 'PHARM002'
                ? 'bg-blue-50 border-blue-400 shadow-sm'
                : 'bg-gray-50 border-gray-200 hover:bg-blue-50/50 hover:border-blue-300'
            }`}
          >
            <div>
              <div className="font-bold text-gray-900">Neha Gupta</div>
              <div className="text-[11px] text-blue-700 font-semibold">Pharmacy Technician · Request Fulfillment</div>
            </div>
            <span className="font-mono text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-700">
              PHARM002
            </span>
          </button>

          {/* ADMIN001 */}
          <button
            type="button"
            onClick={() => handleQuickFill('ADMIN001', 'admin@123')}
            className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${
              form.employeeId === 'ADMIN001'
                ? 'bg-purple-50 border-purple-400 shadow-sm'
                : 'bg-gray-50 border-gray-200 hover:bg-purple-50/50 hover:border-purple-300'
            }`}
          >
            <div>
              <div className="font-bold text-gray-900">Rajesh Kumar</div>
              <div className="text-[11px] text-purple-700 font-semibold">Pharmacy Manager · Full Access</div>
            </div>
            <span className="font-mono text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-700">
              ADMIN001
            </span>
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}
