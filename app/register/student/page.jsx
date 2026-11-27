'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../../../context/AuthContext'
import { AuthLayout, ErrorAlert } from '../../login/student/page'

export default function StudentRegisterPage() {
  const { registerStudent, loginStudent } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({
    fullName: '', studentId: '', email: '', password: '', confirm: ''
  })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (!/^\d{8,10}$/.test(form.studentId)) {
      setError('Student ID must be 8–10 digits (e.g. 12201234).')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    const result = registerStudent({
      fullName: form.fullName,
      studentId: form.studentId,
      email: form.email,
      password: form.password,
    })
    if (!result.success) {
      setLoading(false)
      setError(result.error)
      return
    }
    // Auto-login after registration
    loginStudent({ email: form.email, studentId: form.studentId, password: form.password })
    setLoading(false)
    setSuccess(true)
    setTimeout(() => router.push('/student'), 1800)
  }

  if (success) {
    return (
      <AuthLayout icon="🎉" title="Account Created!" subtitle="Welcome to Pharmacy Pulse. Redirecting to your portal…" >
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">✅</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Welcome, {form.fullName.split(' ')[0]}!</h3>
          <p className="text-gray-500 text-sm">Your student account has been created. Taking you to your portal…</p>
          <div className="mt-5 flex justify-center">
            <div className="w-8 h-8">
              <svg className="animate-spin text-orange-500 w-8 h-8" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
            </div>
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      icon="🎓"
      title="Create Student Account"
      subtitle="Register with your LPU details to access the student pharmacy portal."
      switchLink={{ href: '/login/student', label: 'Already have an account? Sign in →' }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorAlert message={error} />}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name <Required /></label>
          <input
            type="text"
            value={form.fullName}
            onChange={e => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g. Rahul Sharma"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">LPU Student ID / Registration No. <Required /></label>
          <input
            type="text"
            value={form.studentId}
            onChange={e => setForm({ ...form, studentId: e.target.value.replace(/\D/g, '') })}
            placeholder="e.g. 12201234"
            maxLength={10}
            className="input-field font-mono tracking-widest"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address <Required /></label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="e.g. rahul@lpu.in"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password <Required /></label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 6 characters"
              className="input-field pr-12"
              required
            />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors">
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
          {form.password && (
            <PasswordStrength password={form.password} />
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password <Required /></label>
          <input
            type="password"
            value={form.confirm}
            onChange={e => setForm({ ...form, confirm: e.target.value })}
            placeholder="Re-enter your password"
            className={`input-field ${form.confirm && form.confirm !== form.password ? 'border-red-400 focus:ring-red-400 focus:border-red-400' : ''}`}
            required
          />
          {form.confirm && form.confirm !== form.password && (
            <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-70 disabled:cursor-not-allowed mt-2"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Creating Account…
            </span>
          ) : 'Create My Account'}
        </button>

        <p className="text-xs text-gray-400 text-center leading-relaxed">
          By registering, you confirm that you are an enrolled LPU student and agree to use this service for genuine medical needs.
        </p>
      </form>
    </AuthLayout>
  )
}

function Required() {
  return <span className="text-red-500">*</span>
}

function PasswordStrength({ password }) {
  const strength = password.length < 6 ? 1 : password.length < 10 ? 2 : 3
  const colors   = ['bg-red-400', 'bg-amber-400', 'bg-orange-500']
  const labels   = ['Weak', 'Fair', 'Strong']
  return (
    <div className="flex items-center gap-2 mt-2">
      {[0, 1, 2].map(i => (
        <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i < strength ? colors[strength - 1] : 'bg-gray-200'}`} />
      ))}
      <span className="text-xs text-gray-500 font-medium w-10">{labels[strength - 1]}</span>
    </div>
  )
}
