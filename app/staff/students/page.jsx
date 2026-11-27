'use client'
import { useState, useEffect } from 'react'
import Sidebar from '../../../components/Sidebar'
import StaffToastContainer from '../../../components/StaffToastContainer'
import { useAuth } from '../../../context/AuthContext'
import { getStaffConfig } from '../../../utils/rbac'

const DEFAULT_MOCK_STUDENTS = [
  { id: 'STU-001', fullName: 'Rahul Sharma', studentId: '12206789', email: 'rahul.12206789@lpu.in', joinedAt: '2026-09-01', requestsCount: 3, status: 'Active' },
  { id: 'STU-002', fullName: 'Aman Kumar', studentId: '12208823', email: 'aman.12208823@lpu.in', joinedAt: '2026-09-05', requestsCount: 1, status: 'Active' },
  { id: 'STU-003', fullName: 'Priya Singh', studentId: '12210045', email: 'priya.12210045@lpu.in', joinedAt: '2026-09-12', requestsCount: 2, status: 'Active' },
  { id: 'STU-004', fullName: 'Sneha Verma', studentId: '12212310', email: 'sneha.12212310@lpu.in', joinedAt: '2026-09-18', requestsCount: 1, status: 'Active' },
  { id: 'STU-005', fullName: 'Kartik Nair', studentId: '12205511', email: 'kartik.12205511@lpu.in', joinedAt: '2026-10-02', requestsCount: 1, status: 'Active' },
  { id: 'STU-006', fullName: 'Divya Patel', studentId: '12207744', email: 'divya.12207744@lpu.in', joinedAt: '2026-10-14', requestsCount: 1, status: 'Active' },
]

export default function StudentsDirectoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [students, setStudents] = useState(DEFAULT_MOCK_STUDENTS)
  const [query, setQuery] = useState('')
  const { staffUser } = useAuth()
  const config = getStaffConfig(staffUser?.id)

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('pp_students') || '[]')
      if (stored && stored.length > 0) {
        // Merge stored with default
        const merged = [...stored.map(s => ({
          id: s.id,
          fullName: s.fullName,
          studentId: s.studentId,
          email: s.email,
          joinedAt: s.joinedAt ? s.joinedAt.split('T')[0] : '2026-11-15',
          requestsCount: 1,
          status: 'Active'
        })), ...DEFAULT_MOCK_STUDENTS]
        setStudents(merged)
      }
    } catch (e) {}
  }, [])

  const filtered = students.filter(s =>
    s.fullName.toLowerCase().includes(query.toLowerCase()) ||
    s.studentId.includes(query) ||
    s.email.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
      <StaffToastContainer />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">Registered Students Directory</h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                  Manager Only (ADMIN001)
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block mt-0.5">
                Official registry of LPU students with active Pharmacy Pulse accounts.
              </p>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Role: <strong className="text-purple-600">{config?.roleTitle}</strong>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Total Enrolled Students</div>
              <div className="text-3xl font-extrabold text-gray-900">{students.length}</div>
              <p className="text-xs text-gray-500 mt-1">LPU verified student profiles</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Pharmacy Access Status</div>
              <div className="text-3xl font-extrabold text-green-600">100% Active</div>
              <p className="text-xs text-gray-500 mt-1">Eligible for medicine requests</p>
            </div>
            <div className="card p-5 bg-white border border-gray-100">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Security Policy</div>
              <div className="text-sm font-bold text-gray-900 mt-1">LPU Single Sign-On Ready</div>
              <p className="text-xs text-purple-600 font-medium mt-1">Restricted to student domains</p>
            </div>
          </div>

          <div className="card p-4">
            <input
              type="text"
              placeholder="Search by student name, registration number, or email..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="card overflow-hidden shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 text-sm">Student Registry</h2>
              <span className="text-xs text-gray-400">{filtered.length} students found</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Registration Number</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Address</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Enrolled Date</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map(stu => (
                    <tr key={stu.id} className="hover:bg-orange-50/40 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900">{stu.fullName}</div>
                        <div className="text-xs text-gray-400">{stu.id}</div>
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold text-orange-600">
                        {stu.studentId}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {stu.email}
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-xs">
                        {stu.joinedAt}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          {stu.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
