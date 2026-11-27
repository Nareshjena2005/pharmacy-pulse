// Role-Based Access Control (RBAC) Configuration for Pharmacy Pulse

export const STAFF_ACCOUNTS = [
  {
    id: 'PHARM001',
    name: 'Dr. Amit Sharma',
    roleTitle: 'Senior Pharmacist',
    responsibility: 'Inventory / Stock Management',
    department: 'Campus Pharmacy',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    avatar: '👨‍⚕️',
    allowedRoutes: ['/staff', '/staff/inventory', '/staff/low-stock', '/staff/alerts'],
    permissions: {
      canViewDashboard: true,
      canViewInventory: true,
      canAddMedicine: true,
      canEditMedicine: true,
      canUpdateStock: true,
      canDeleteMedicine: false, // Restriction
      canViewLowStock: true,
      canViewExpiryAlerts: true,
      canApproveRejectRequests: false, // Restriction
      canManageStaff: false, // Restriction
      canChangeSettings: false, // Restriction
      canViewStudents: false, // Restriction
      canScanQR: false,
    },
    sidebarItems: [
      { href: '/staff', label: 'Dashboard', icon: 'dashboard' },
      { href: '/staff/inventory', label: 'Inventory', icon: 'inventory' },
      { href: '/staff/low-stock', label: 'Low Stock', icon: 'warning', badgeKey: 'lowStock' },
      { href: '/staff/alerts', label: 'Expiry Alerts', icon: 'clock', badgeKey: 'expiring' },
    ],
  },
  {
    id: 'PHARM002',
    name: 'Neha Gupta',
    roleTitle: 'Pharmacy Technician',
    responsibility: 'Student Restock Requests & Pickups',
    department: 'Campus Pharmacy',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    avatar: '👩‍⚕️',
    allowedRoutes: ['/staff', '/staff/requests', '/staff/pickups', '/staff/verify-qr'],
    permissions: {
      canViewDashboard: true,
      canViewInventory: false, // Restriction
      canAddMedicine: false, // Restriction
      canEditMedicine: false, // Restriction
      canUpdateStock: false, // Restriction
      canDeleteMedicine: false, // Restriction
      canViewLowStock: false,
      canViewExpiryAlerts: false, // Restriction
      canApproveRejectRequests: true, // Primary Duty
      canManageStaff: false, // Restriction
      canChangeSettings: false, // Restriction
      canViewStudents: false, // Restriction
      canScanQR: true,
    },
    sidebarItems: [
      { href: '/staff', label: 'Dashboard', icon: 'dashboard' },
      { href: '/staff/requests', label: 'Restock Requests', icon: 'clipboard', badgeKey: 'pending' },
      { href: '/staff/pickups', label: 'Pickup Requests', icon: 'checkCircle', badgeKey: 'ready' },
      { href: '/staff/verify-qr', label: 'Scan & Verify QR', icon: 'qrcode', badgeKey: 'ready' },
    ],
  },
  {
    id: 'ADMIN001',
    name: 'Rajesh Kumar',
    roleTitle: 'Pharmacy Manager',
    responsibility: 'Pharmacy Administration & Governance',
    department: 'Campus Pharmacy & Health Services',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    avatar: '👨‍💼',
    allowedRoutes: [
      '/staff',
      '/staff/inventory',
      '/staff/low-stock',
      '/staff/requests',
      '/staff/pickups',
      '/staff/verify-qr',
      '/staff/alerts',
      '/staff/students',
      '/staff/staff-management',
      '/staff/settings',
    ],
    permissions: {
      canViewDashboard: true,
      canViewInventory: true,
      canAddMedicine: true,
      canEditMedicine: true,
      canUpdateStock: true,
      canDeleteMedicine: true,
      canViewLowStock: true,
      canViewExpiryAlerts: true,
      canApproveRejectRequests: true,
      canManageStaff: true,
      canChangeSettings: true,
      canViewStudents: true,
      canScanQR: true,
    },
    sidebarItems: [
      { href: '/staff', label: 'Dashboard', icon: 'dashboard' },
      { href: '/staff/inventory', label: 'Inventory', icon: 'inventory' },
      { href: '/staff/requests', label: 'Restock Requests', icon: 'clipboard', badgeKey: 'pending' },
      { href: '/staff/verify-qr', label: 'Scan & Verify QR', icon: 'qrcode' },
      { href: '/staff/alerts', label: 'Expiry Alerts', icon: 'clock', badgeKey: 'expiring' },
      { href: '/staff/students', label: 'Students', icon: 'users' },
      { href: '/staff/staff-management', label: 'Staff Management', icon: 'shield' },
      { href: '/staff/settings', label: 'Settings', icon: 'cog' },
    ],
  },
]

export const ROLE_CONFIGS = STAFF_ACCOUNTS.reduce((acc, account) => {
  acc[account.id] = account
  return acc
}, {})

export function getStaffConfig(staffId) {
  return ROLE_CONFIGS[staffId] || ROLE_CONFIGS['ADMIN001']
}

export function isRouteAllowedForStaff(staffId, pathname) {
  const config = getStaffConfig(staffId)
  if (!config) return false

  // If path is root staff
  if (pathname === '/staff') return true

  // Check prefix matches
  return config.allowedRoutes.some((route) => {
    if (route === '/staff') return pathname === '/staff'
    return pathname === route || pathname.startsWith(`${route}/`)
  })
}

export function getRequiredRoleForRoute(pathname) {
  if (pathname.startsWith('/staff/inventory') || pathname.startsWith('/staff/low-stock')) {
    return 'Senior Pharmacist (PHARM001) or Pharmacy Manager (ADMIN001)'
  }
  if (pathname.startsWith('/staff/alerts')) {
    return 'Senior Pharmacist (PHARM001) or Pharmacy Manager (ADMIN001)'
  }
  if (
    pathname.startsWith('/staff/requests') ||
    pathname.startsWith('/staff/pickups') ||
    pathname.startsWith('/staff/verify-qr')
  ) {
    return 'Pharmacy Technician (PHARM002) or Pharmacy Manager (ADMIN001)'
  }
  if (
    pathname.startsWith('/staff/students') ||
    pathname.startsWith('/staff/staff-management') ||
    pathname.startsWith('/staff/settings')
  ) {
    return 'Pharmacy Manager (ADMIN001) only'
  }
  return 'Pharmacy Staff Member'
}
