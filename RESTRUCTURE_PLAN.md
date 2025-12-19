# AGROWMART Frontend - Complete Restructure Plan

## 🔍 Analysis Summary

### Current Issues Identified:

1. **Routing Problems:**
   - Hardcoded to DAIRY vendor only (`isVendorLoggedIn = true`)
   - No ProtectedRoute component
   - Missing layout files for Vegetable, Meat, Women, Doctor vendors
   - Routes don't check user roles before access

2. **Authentication Issues:**
   - VendorContext doesn't sync with localStorage token properly
   - Login page has mock bypass code (lines 81-100)
   - No proper token validation
   - Logout doesn't clear all auth data

3. **Role Management:**
   - No role-based route protection
   - Navbar redirects to hardcoded `/vendor/dashboard`
   - Sidebar has hardcoded paths
   - Registration role mapping exists but routing doesn't use it

4. **Folder Structure:**
   - Mixed organization (components/pages vs pages)
   - API files in wrong location
   - No clear separation of concerns

---

## 📁 Proposed Folder Structure

```
src/
├── api/                          # API configuration
│   └── axiosInstance.js          # Axios setup with interceptors
│
├── components/                    # Reusable UI components
│   ├── ui/                       # Basic UI components (Button, Card, etc.)
│   └── layout/                   # Layout components
│       ├── DashboardLayout.jsx   # Base layout wrapper
│       ├── VegetableLayout.jsx
│       ├── DairyLayout.jsx
│       ├── MeatLayout.jsx
│       ├── WomenLayout.jsx
│       └── DoctorLayout.jsx
│
├── context/                      # React Context providers
│   └── AuthContext.jsx          # Authentication & role management
│
├── pages/                        # Page components
│   ├── auth/                     # Authentication pages
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   │
│   ├── public/                   # Public website pages
│   │   ├── HomePage.jsx
│   │   ├── About.jsx
│   │   ├── Features.jsx
│   │   └── Contact.jsx
│   │
│   └── dashboard/                # Dashboard pages
│       ├── vegetable/
│       │   ├── VegetableDashboard.jsx
│       │   ├── AddProduct.jsx
│       │   └── EditProduct.jsx
│       ├── dairy/
│       │   ├── DairyDashboard.jsx
│       │   ├── AddProduct.jsx
│       │   └── EditProduct.jsx
│       ├── meat/
│       │   ├── MeatDashboard.jsx
│       │   ├── AddProduct.jsx
│       │   └── EditProduct.jsx
│       ├── women/
│       │   ├── WomenDashboard.jsx
│       │   ├── AddProduct.jsx
│       │   └── EditProduct.jsx
│       ├── doctor/
│       │   ├── DoctorDashboard.jsx
│       │   ├── Appointments.jsx
│       │   └── Patients.jsx
│       └── common/                # Shared dashboard pages
│           ├── Orders.jsx
│           ├── Profile.jsx
│           ├── Settings.jsx
│           ├── Sidebar.jsx
│           └── ...
│
├── routes/                        # Routing configuration
│   ├── AppRoutes.jsx             # Main routing file
│   └── ProtectedRoute.jsx        # Role-based route protection
│
├── services/                      # Business logic & API calls
│   └── authService.js            # Authentication API calls
│
├── utils/                         # Utility functions
│   ├── constants.js              # Role constants, route mappings
│   └── helpers.js                # Helper functions
│
├── App.jsx
└── main.jsx
```

---

## 🔐 Role Constants

```javascript
// Vendor Roles (Backend format)
VENDOR_ROLES = {
  VEGETABLE: 'VEGETABLE',
  FRUIT: 'FRUIT',           // Note: Registration has 'vegetable' but might need fruit
  SEAFOODMEAT: 'SEAFOODMEAT',
  DAIRY: 'DAIRY',
  WOMEN: 'WOMEN',
  DOCTOR: 'DOCTOR'
}

// Dashboard Route Mapping
ROLE_DASHBOARD_MAP = {
  'VEGETABLE': '/dashboard/vegetable',
  'FRUIT': '/dashboard/fruit',
  'SEAFOODMEAT': '/dashboard/meat',
  'DAIRY': '/dashboard/dairy',
  'WOMEN': '/dashboard/women',
  'DOCTOR': '/dashboard/doctor'
}
```

---

## 🛠️ Implementation Steps

### Step 1: Create ProtectedRoute Component
- Check authentication status
- Check user role matches route requirement
- Redirect unauthorized users

### Step 2: Fix AuthContext
- Sync with localStorage token
- Store user role
- Provide role-based utilities
- Handle logout properly

### Step 3: Create Missing Layout Files
- VegetableLayout.jsx
- MeatLayout.jsx  
- WomenLayout.jsx
- DoctorLayout.jsx
- All should use DashboardLayout base

### Step 4: Fix AppRoutes.jsx
- Remove hardcoded values
- Add ProtectedRoute for all dashboard routes
- Support all 5 vendor types
- Proper 404 handling

### Step 5: Fix Login/Registration
- Remove mock bypass code
- Proper API integration
- Role-based redirect after login
- Store role in context and localStorage

### Step 6: Fix Navbar
- Dynamic dashboard link based on role
- Proper logout handling
- Show user info based on role

### Step 7: Update Sidebar
- Dynamic navigation based on vendor type
- Role-specific menu items

---

## ✅ Expected Behavior After Fix

1. **Registration:**
   - User selects role → stored in backend
   - Redirects to login page

2. **Login:**
   - API returns token + role
   - Redirects to `/dashboard/{role}` based on user's role
   - Stores token + role in localStorage

3. **Dashboard Access:**
   - `/dashboard/vegetable` → Only VEGETABLE vendors
   - `/dashboard/dairy` → Only DAIRY vendors
   - Unauthorized access → Redirect to login

4. **Navigation:**
   - Navbar shows "Dashboard" → Links to user's role dashboard
   - Logout → Clears all data → Redirects to home

5. **Protected Routes:**
   - All dashboard routes require authentication
   - Role-specific routes check user role
   - Public routes accessible without auth

---

## 🔄 Migration Notes

- Keep existing components, just reorganize
- Update all imports after restructuring
- Test each vendor type dashboard
- Ensure backward compatibility during migration

---

**Ready to proceed?** I'll implement all changes step by step.

