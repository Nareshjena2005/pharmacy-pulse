'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../../../context/AuthContext'

export default function StudentLoginPage() {
  const { loginStudent, isStudentAuth } = useAuth()
  const router = useRouter()
  const [form, setForm]       = useState({ emailOrId: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  if (isStudentAuth) { router.replace('/student'); return null }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600)) // simulate network
    const result = loginStudent({
      email: form.emailOrId,
      studentId: form.emailOrId,
      password: form.password,
    })
    setLoading(false)
    if (result.success) {
      router.push('/student')
    } else {
      setError(result.error)
    }
  }

  return (
    <AuthLayout
      icon="🎓"
      title="Student Login"
      subtitle="Welcome back! Sign in to your Pharmacy Pulse student account."
      accentColor="orange"
      switchLink={{ href: '/login/staff', label: 'Pharmacy Staff? Login here →' }}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <ErrorAlert message={error} />}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Email or Student ID
          </label>
          <input
            type="text"
            value={form.emailOrId}
            onChange={e => setForm({ ...form, emailOrId: e.target.value })}
            placeholder="e.g. 12201234 or student@lpu.in"
            className="input-field"
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-semibold text-gray-700">Password</label>
          </div>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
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
          className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Signing in…
            </span>
          ) : 'Sign In to Student Portal'}
        </button>

        <div className="text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link href="/register/student" className="text-orange-600 font-semibold hover:underline">
            Create account →
          </Link>
        </div>
      </form>

      {/* Demo hint */}
      <div className="mt-6 p-4 bg-orange-50 border border-orange-100 rounded-xl text-xs text-gray-500 leading-relaxed">
        <div className="font-semibold text-orange-700 mb-1">🧪 Demo — Register first!</div>
        Go to <Link href="/register/student" className="text-orange-600 font-semibold">Register</Link> to create your student account, then log in here.
      </div>
    </AuthLayout>
  )
}

// ─── Shared Layout ────────────────────────────────────────────────────────────
export function AuthLayout({ icon, title, subtitle, accentColor = 'orange', switchLink, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex flex-col">
      {/* Top bar */}
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-orange-200 shadow-sm flex items-center justify-center flex-shrink-0 p-0.5">
            <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-bold text-gray-900 text-base">Pharmacy Pulse</span>
            <div className="text-orange-500 text-xs font-semibold tracking-wider uppercase">LPU Campus Pharmacy</div>
          </div>
        </Link>
        <Link href="/login" className="text-sm text-gray-500 hover:text-orange-600 transition-colors font-medium">
          ← Back
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-card border border-gray-100 overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-7 text-center">
              <div className="flex justify-center mb-3">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-white p-1 shadow-md border-2 border-white/80">
                  <img src="/lpu-logo.png" alt="LPU Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <h1 className="text-2xl font-extrabold text-white mb-1">{title}</h1>
              <p className="text-orange-100 text-sm">{subtitle}</p>
            </div>

            {/* Card Body */}
            <div className="px-8 py-7">
              {children}
            </div>
          </div>

          {/* Switch portal link */}
          {switchLink && (
            <div className="text-center mt-5">
              <Link href={switchLink.href} className="text-sm text-gray-500 hover:text-orange-600 transition-colors font-medium">
                {switchLink.label}
              </Link>
            </div>
          )}
        </div>
      </main>

      <div className="text-center pb-6 text-xs text-gray-400">
        Pharmacy Pulse · LPU Student Health Services
      </div>
    </div>
  )
}

export function ErrorAlert({ message }) {
  return (
    <div className="flex items-start gap-3 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
      <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span>{message}</span>
    </div>
  )
}
