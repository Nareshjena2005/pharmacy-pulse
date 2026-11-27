'use client'
import { StudentGuard } from '../../components/Guards'

export default function StudentLayout({ children }) {
  return <StudentGuard>{children}</StudentGuard>
}
