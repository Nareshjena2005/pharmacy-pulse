'use client'
import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Mock hardcoded staff credentials — in production, replace with API call
const MOCK_STAFF = [
  { id: 'PHARM001', name: 'Dr. Amit Sharma', role: 'Senior Pharmacist', password: 'pharmacy@123', department: 'Campus Pharmacy' },
  { id: 'PHARM002', name: 'Neha Gupta',      role: 'Pharmacy Technician', password: 'lpu@staff',    department: 'Campus Pharmacy' },
  { id: 'ADMIN001', name: 'Rajesh Kumar',    role: 'Pharmacy Manager',   password: 'admin@123',     department: 'Campus Pharmacy' },
]

export function AuthProvider({ children }) {
  const [studentUser, setStudentUser] = useState(null)
  const [staffUser,   setStaffUser]   = useState(null)
  const [loading, setLoading]         = useState(true)

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedStudent = localStorage.getItem('pp_student_session')
      const savedStaff   = localStorage.getItem('pp_staff_session')
      if (savedStudent) setStudentUser(JSON.parse(savedStudent))
      if (savedStaff)   setStaffUser(JSON.parse(savedStaff))
    } catch (_) {}
    setLoading(false)
  }, [])

  // ── Student Registration ──────────────────────────────────────────────────
  const registerStudent = ({ fullName, studentId, email, password }) => {
    const students = getStoredStudents()
    if (students.find(s => s.email === email)) {
      return { success: false, error: 'An account with this email already exists.' }
    }
    if (students.find(s => s.studentId === studentId)) {
      return { success: false, error: 'This Student ID is already registered.' }
    }
    const newStudent = {
      id:        `STU-${Date.now()}`,
      fullName,
      studentId,
      email,
      password,                      // NOTE: never store plaintext in production — use hashed API
      joinedAt:  new Date().toISOString(),
      avatar:    fullName.charAt(0).toUpperCase(),
    }
    localStorage.setItem('pp_students', JSON.stringify([...students, newStudent]))
    return { success: true }
  }

  // ── Student Login ─────────────────────────────────────────────────────────
  const loginStudent = ({ email, studentId, password }) => {
    const students = getStoredStudents()
    const student  = students.find(
      s => (s.email === email || s.studentId === studentId) && s.password === password
    )
    if (!student) return { success: false, error: 'Invalid credentials. Please check your Email / Student ID and password.' }
    const session = { id: student.id, fullName: student.fullName, studentId: student.studentId, email: student.email, avatar: student.avatar, role: 'student' }
    localStorage.setItem('pp_student_session', JSON.stringify(session))
    setStudentUser(session)
    return { success: true }
  }

  // ── Staff Login ───────────────────────────────────────────────────────────
  const loginStaff = ({ employeeId, password }) => {
    const staff = MOCK_STAFF.find(s => s.id === employeeId && s.password === password)
    if (!staff) return { success: false, error: 'Invalid Employee ID or password. Contact your pharmacy administrator.' }
    const session = { id: staff.id, name: staff.name, role: 'staff', staffRole: staff.role, department: staff.department }
    localStorage.setItem('pp_staff_session', JSON.stringify(session))
    setStaffUser(session)
    return { success: true }
  }

  // ── Logout ────────────────────────────────────────────────────────────────
  const logoutStudent = () => {
    localStorage.removeItem('pp_student_session')
    setStudentUser(null)
  }

  const logoutStaff = () => {
    localStorage.removeItem('pp_staff_session')
    setStaffUser(null)
  }

  return (
    <AuthContext.Provider value={{
      studentUser,
      staffUser,
      loading,
      registerStudent,
      loginStudent,
      loginStaff,
      logoutStudent,
      logoutStaff,
      isStudentAuth: !!studentUser,
      isStaffAuth:   !!staffUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

// Helper — get all registered students from localStorage
function getStoredStudents() {
  try {
    return JSON.parse(localStorage.getItem('pp_students') || '[]')
  } catch {
    return []
  }
}
