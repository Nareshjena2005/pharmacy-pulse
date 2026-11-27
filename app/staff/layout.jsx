'use client'
import { StaffGuard } from '../../components/Guards'

export default function StaffLayout({ children }) {
  return <StaffGuard>{children}</StaffGuard>
}
