'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">🚫</div>
        <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5 border border-red-200">
          Access Denied
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Not Authorized</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          You do not have permission to access this page. Please log in with the correct account type.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/login" className="btn-primary justify-center">
            Go to Login
          </Link>
          <Link href="/" className="btn-secondary justify-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
