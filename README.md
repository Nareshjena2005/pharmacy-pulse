# 🏥 Pharmacy Pulse — Campus Pharmacy Availability & Digital QR Pickup System
> **Official Campus Pharmacy Management & Real-Time Availability Portal for Lovely Professional University (LPU)**

---

## 👨‍💻 Author & Project Lead
* **Author:** **Naresh Kumar Jena**
* **Institution:** Lovely Professional University (LPU), Punjab, India
* **Project Name:** Pharmacy Pulse — Campus Health & Medicine Availability Portal

---

## 📌 Project Overview
**Pharmacy Pulse** is a modern, real-time web platform engineered specifically for the campus pharmacy at **Lovely Professional University (LPU)**. It solves long standing campus healthcare challenges:
- Eliminates unnecessary physical visits to the campus pharmacy just to check medicine availability.
- Provides real-time stock status (Available, Low Stock, Unavailable).
- Offers automated student restock requests that synchronize instantly with staff dashboards.
- Introduces an end-to-end **Digital QR Code Pickup Pass** and counter scanning verification system for quick, queue-free medicine collection.

---

## 🚀 Key Features

### 1. 🔐 Dual Separated Authentication Portals
* **Central Choice Gateway (`/login`):** Distinct "Who are you?" portal selection between **Student Login** and **Pharmacy Staff Login**.
* **Student Portal (`/login/student`, `/register/student`):**
  - Self-registration with Full Name, Student ID (Registration No.), Email, and Password.
  - Access limited to Medicine Search, Restock Requests, Digital Pickup Passes, and Profile.
* **Pharmacy Staff Portal (`/login/staff`):**
  - Secured login with assigned Employee ID and administrator password.
  - No public registration.
* **Strict Route Guards (`Guards.jsx`):** Students attempting to access `/staff/*` or staff attempting to access `/student/*` are restricted with dynamic access control.

### 2. 🛡️ 3-Tier Staff Role-Based Access Control (RBAC)
| Staff ID | Password | Name | Role | Primary Responsibility & Permissions |
| :--- | :--- | :--- | :--- | :--- |
| **`PHARM001`** | `pharmacy@123` | **Dr. Amit Sharma** | **Senior Pharmacist** | **Inventory & Stock Control:** Add/edit medicines, update stock quantities, monitor low-stock & expiry alerts. *View-only for requests (cannot approve/reject).* |
| **`PHARM002`** | `lpu@staff` | **Neha Gupta** | **Pharmacy Technician** | **Student Requests & Counter Pickups:** Review incoming restock requests, one-click Approve/Reject, advance statuses, mark ready for pickup. *Restricted from inventory edits.* |
| **`ADMIN001`** | `admin@123` | **Rajesh Kumar** | **Pharmacy Manager** | **Full Administrative Access:** Complete governance across all 8 modules (Inventory, Requests, Pickups, QR Verification, Alerts, Students Directory, Staff Management, Settings). |

* **1-Click Role Switcher:** Staff dashboard features an instant role-switching toolbar for seamless demonstration and testing of all three roles.

### 3. ⚡ Zero-Refresh Real-Time Request Pipeline
* When a student submits a restock request, the Staff Dashboard updates **instantaneously without page refresh**.
* Powered by the **HTML5 BroadcastChannel API** paired with reactive `localStorage` state management.
* Instant toast notifications alert pharmacists of incoming demands in real time.
* **Fulfillment Pipeline:**
  $$\text{Pending} \longrightarrow \text{Approved} \longrightarrow \text{Restocked} \longrightarrow \text{Ready for Pickup} \longrightarrow \text{Collected}$$

### 4. 📱 Digital QR Code Booking & Verification Subsystem
* **Student Booking:** Students can reserve available medicine or track restocked items to receive a unique digital pickup pass with a scannable QR Code (`PHARM-PICKUP-{bookingId}`).
* **Pickup Pass Page (`/student/pickup`):** High-resolution QR code pass with student details, pickup counter instructions, and 1-click copy code.
* **My Requests (`/student/requests`):** "Show Pickup QR" modal available on every active booking.
* **Staff Verification Counter (`/staff/verify-qr`):**
  - Optical Camera QR Code scanner.
  - Barcode / Scanner Gun manual input.
  - Quick test buttons for active orders.
  - One-click handover confirmation marking the QR pass as **"✓ COLLECTED / USED"**.

### 5. ⚠️ Low-Stock & Expiry Alert Engine
* **Low Stock Alerts:** Automatically highlights items with stock $\le 10$ units.
* **Expiry Alerts:** Flags medicines expiring within 90 days for proactive stock rotation.

### 6. 🎨 Official LPU Visual Identity
* Tailored LPU color palette: Vibrant University Orange (`#f97316`), Deep Crimson accents, Dark Charcoal typography, and clean white cards.
* Features the official circular **Lovely Professional University (LPU) Crest** in navigation bars, footers, headers, and embedded directly inside the digital QR code.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | **Next.js 14** (App Router, Server & Client Components) |
| **UI Library & Components**| **React 18** (Pure `.jsx` architecture) |
| **Styling & Design System** | **Tailwind CSS** (Custom LPU orange theme, badges, cards, shadows) |
| **Real-Time Synchronization** | **HTML5 BroadcastChannel API** + Context API |
| **Local Persistence** | Browser `localStorage` (Zero external database required for demo) |
| **QR Code Engine** | Pure SVG Vector QR Matrix Generator + High-res Digital Pass |
| **Icons & Media** | Embedded SVG Heroicons + Official High-Res LPU University Crest |

---

## 📂 Project Directory Structure

```text
pharmacy-pulse/
├── app/
│   ├── layout.jsx                  # Root layout with Auth & Request Providers
│   ├── page.jsx                    # Landing page with Hero, Stats & Live Search
│   ├── providers.jsx               # Global state providers wrapper
│   ├── access-denied/page.jsx      # Unauthorized route access block screen
│   ├── login/
│   │   ├── page.jsx                # "Who are you?" Central Portal Choice (OR Divider)
│   │   ├── student/page.jsx        # LPU Student Login
│   │   └── staff/page.jsx          # Pharmacy Staff Role-based Login
│   ├── register/student/page.jsx   # New Student Registration
│   ├── student/
│   │   ├── layout.jsx              # Student Guard protected layout
│   │   ├── page.jsx                # Student Medicine Search & Availability
│   │   ├── medicines/[id]/page.jsx # Medicine Details, Booking & Restock Modals
│   │   ├── pickup/page.jsx         # Digital QR Pickup Pass & Order Timeline
│   │   ├── requests/page.jsx       # Student Restock Requests & Pass Modals
│   │   └── profile/page.jsx        # Student Account Details
│   └── staff/
│       ├── layout.jsx              # Staff Guard & RBAC Protected Layout
│       ├── page.jsx                # Role-Specific Dashboards (PHARM001/002/ADMIN)
│       ├── inventory/page.jsx      # Inventory Catalog & Stock Updates
│       ├── low-stock/page.jsx      # Critical Stock Replenishment Station
│       ├── requests/page.jsx       # Restock Requests Pipeline Management
│       ├── pickups/page.jsx        # Pickup Counter Handover Station
│       ├── verify-qr/page.jsx      # Optical Camera QR Scanner & Verification
│       ├── alerts/page.jsx         # Expiry Warnings (≤90 Days)
│       ├── students/page.jsx       # Campus Student Directory
│       ├── staff-management/page.jsx# Staff Governance & RBAC Account Viewer
│       └── settings/page.jsx       # Pharmacy Hours, Counter Config & Data Reset
├── components/
│   ├── Navbar.jsx                  # Header with LPU crest & role navigation
│   ├── Sidebar.jsx                 # Dynamic RBAC Sidebar for Staff roles
│   ├── QRCodeDisplay.jsx           # Crisp Digital QR Pass with LPU Crest & Watermark
│   ├── Guards.jsx                  # Route Guard protection components
│   ├── RequestTable.jsx            # One-click status advancement table
│   ├── InventoryTable.jsx          # Stock management table
│   ├── StatCard.jsx                # Metric display cards
│   ├── StatusBadge.jsx             # Color-coded status indicators
│   ├── StaffToastContainer.jsx     # Real-time incoming request notifications
│   ├── Hero.jsx                    # Landing page hero section
│   └── Footer.jsx                  # University footer with campus contact info
├── context/
│   ├── AuthContext.jsx             # Dual authentication & session management
│   └── RequestContext.jsx          # Real-time state & BroadcastChannel sync
├── data/
│   ├── medicines.js                # Initial medicine catalog & stock levels
│   └── requests.js                 # Seed restock & pickup requests
├── utils/
│   ├── rbac.js                     # Staff accounts, roles, and route permissions
│   └── qrcode.js                   # QR Code Reed-Solomon math & matrix engine
├── public/
│   ├── lpu-logo.png                # Official LPU University circular crest
│   └── qr-code.png                 # Verified digital pickup QR image
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 💻 Getting Started / Installation

### Prerequisites
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher)

### Setup Instructions

1. **Open the project directory:**
   ```bash
   cd C:\Users\bhagi\.gemini\antigravity\scratch\pharmacy-pulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🧪 Testing & Demo Credentials

### 👨‍⚕️ Staff Accounts:
* **Senior Pharmacist (`PHARM001`):** Password: `pharmacy@123` *(Inventory focus)*
* **Pharmacy Technician (`PHARM002`):** Password: `lpu@staff` *(Requests & Pickups focus)*
* **Pharmacy Manager (`ADMIN001`):** Password: `admin@123` *(Full Administrative access)*

### 🎓 Student Accounts:
* **Registered Demo Student:** Email / Student ID: `12206789` | Name: **Rahul Sharma**
* **Self-Registration:** Anyone can register a new student account at [http://localhost:3000/register/student](http://localhost:3000/register/student).

---

## 📜 Academic Acknowledgment & Credits
* **Project Author:** **Naresh Kumar Jen**
* **University:** Lovely Professional University (LPU), Punjab
* Developed as an academic project demonstrating modern software architecture, client-side real-time state synchronization, role-based access control (RBAC), and digital campus healthcare optimization.
