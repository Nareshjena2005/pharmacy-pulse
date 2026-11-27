'use client'
import { useAuth } from '../../../context/AuthContext'
import { useRouter } from 'next/navigation'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export default function StudentProfilePage() {
  const { studentUser, logoutStudent } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logoutStudent()
    router.push('/login/student')
  }

  if (!studentUser) return null

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-2">Student Portal</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">My Profile</h1>
          <p className="text-orange-100">Manage your Pharmacy Pulse student account.</p>
        </div>
      </section>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Avatar Card */}
        <div className="card p-8 text-center">
          <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white text-4xl font-extrabold mx-auto mb-4 shadow-orange">
            {studentUser.avatar}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{studentUser.fullName}</h2>
          <div className="text-orange-600 font-semibold text-sm mb-1">LPU Student</div>
          <div className="font-mono text-gray-500 text-sm">{studentUser.studentId}</div>
        </div>

        {/* Details Card */}
        <div className="card p-6 space-y-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
            <span className="block w-1 h-5 bg-orange-500 rounded-full"></span>
            Account Details
          </h3>
          {[
            { label: 'Full Name', value: studentUser.fullName },
            { label: 'Student ID', value: studentUser.studentId },
            { label: 'Email Address', value: studentUser.email },
            { label: 'Account Type', value: 'LPU Student' },
            { label: 'Portal Access', value: 'Student Health Services — Pharmacy Pulse' },
          ].map(item => (
            <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 py-3 border-b border-gray-100 last:border-0">
              <div className="text-sm font-semibold text-gray-500 sm:w-40 flex-shrink-0">{item.label}</div>
              <div className="text-sm font-medium text-gray-900">{item.value}</div>
            </div>
          ))}
        </div>

        {/* Access Info */}
        <div className="card p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="block w-1 h-5 bg-orange-500 rounded-full"></span>
            Your Access
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {['Medicine Search', 'Restock Requests', 'My Requests', 'Pickup Status', 'Medicine Details', 'Student Profile'].map(item => (
              <div key={item} className="flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-lg px-3 py-2">
                <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-xs font-semibold text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="card p-6">
          <h3 className="font-bold text-gray-900 mb-3">Account Actions</h3>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 font-semibold rounded-xl border border-red-200 hover:bg-red-100 transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout from Pharmacy Pulse
          </button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
