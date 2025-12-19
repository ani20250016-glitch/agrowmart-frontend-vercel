# Quick Start Guide - Authentication & Routing

## 🎯 Overview

The application now has complete role-based authentication and routing. Users can register with one of 5 vendor types and are automatically redirected to their role-specific dashboard after login.

---

## 🔑 Key Features

1. **Role-Based Authentication**: 5 vendor types (Vegetable, Dairy, Meat, Women, Doctor)
2. **Protected Routes**: Automatic redirects for unauthorized access
3. **Dynamic Navigation**: Navbar and Sidebar adapt based on user role
4. **Persistent Sessions**: Authentication state persists across page refreshes

---

## 📋 Vendor Roles

| Role | Display Name | Dashboard Route |
|------|-------------|-----------------|
| VEGETABLE | Vegetable Vendor | `/dashboard/vegetable` |
| DAIRY | Dairy Vendor | `/dashboard/dairy` |
| SEAFOODMEAT | Meat & Seafood Vendor | `/dashboard/meat` |
| WOMEN | Women Vendor | `/dashboard/women` |
| DOCTOR | Doctor Vendor | `/dashboard/doctor` |

---

## 🚀 Usage Examples

### Using VendorContext

```javascript
import { useVendor } from '../context/VendorContext';

function MyComponent() {
  const { 
    isAuthenticated, 
    vendor, 
    getUserRole, 
    getUserDashboard,
    logout 
  } = useVendor();

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  // Get user's role
  const role = getUserRole(); // Returns: "VEGETABLE", "DAIRY", etc.

  // Get user's dashboard route
  const dashboard = getUserDashboard(); // Returns: "/dashboard/vegetable"

  // Logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return <div>Welcome, {role} vendor!</div>;
}
```

### Using ProtectedRoute

```javascript
import ProtectedRoute from '../routes/ProtectedRoute';

// Protect route for any authenticated user
<ProtectedRoute>
  <MyComponent />
</ProtectedRoute>

// Protect route for specific role
<ProtectedRoute requiredRole="VEGETABLE">
  <VegetableOnlyComponent />
</ProtectedRoute>

// Protect route for multiple roles
<RoleProtectedRoute allowedRoles={["VEGETABLE", "DAIRY"]}>
  <SharedComponent />
</RoleProtectedRoute>
```

### Using Constants

```javascript
import { 
  VENDOR_ROLES, 
  ROLE_DASHBOARD_MAP, 
  getDashboardRoute 
} from '../utils/constants';

// Get dashboard route for a role
const route = getDashboardRoute("VEGETABLE"); // "/dashboard/vegetable"

// Check if role is valid
import { isValidRole } from '../utils/constants';
if (isValidRole(userRole)) {
  // Role is valid
}
```

---

## 🔄 Authentication Flow

### 1. Registration
```javascript
// User selects vendor type in registration form
// Form value: "vegetable" → Backend receives: "VEGETABLE"
// After successful registration → Redirect to login
```

### 2. Login
```javascript
// API Response:
{
  token: "jwt_token",
  vendorType: "VEGETABLE",
  phone: "9876543210"
}

// Context stores:
login({ phone, vendorType, token });

// Redirects to: /dashboard/vegetable
```

### 3. Dashboard Access
```javascript
// User tries to access /dashboard/dairy but has role VEGETABLE
// ProtectedRoute redirects to /dashboard/vegetable
```

### 4. Logout
```javascript
logout(); // Clears all data
// Component should redirect: navigate('/');
```

---

## 🛠️ Backend Integration

### Login Endpoint
**URL**: `POST /api/auth/login`

**Request**:
```json
{
  "login": "9876543210",
  "password": "password123"
}
```

**Response** (Required):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "vendorType": "VEGETABLE",
  "phone": "9876543210"
}
```

### Registration Endpoint
**URL**: `POST /api/auth/register`

**Request** (FormData):
```
name: "John Doe"
email: "john@example.com"
phone: "+919876543210"
password: "password123"
vendorType: "VEGETABLE"  // Must be one of: VEGETABLE, DAIRY, SEAFOODMEAT, WOMEN, DOCTOR
address: "123 Main St"
bankAccountNumber: "1234567890"
ifscCode: "SBIN0001234"
idProof: <file>
```

---

## 🐛 Troubleshooting

### Issue: User redirected to wrong dashboard
**Solution**: Check that backend returns correct `vendorType` in login response

### Issue: Protected route not working
**Solution**: Ensure `VendorProvider` wraps your app in `main.jsx`

### Issue: Logout doesn't clear data
**Solution**: Check that `logout()` is called and component navigates after

### Issue: Page refresh loses authentication
**Solution**: VendorContext automatically restores from localStorage on mount

---

## 📚 File Structure Reference

```
src/
├── utils/
│   └── constants.js          # Role constants & utilities
├── routes/
│   ├── AppRoutes.jsx         # Main routing configuration
│   └── ProtectedRoute.jsx    # Route protection component
├── components/
│   ├── context/
│   │   └── VendorContext.jsx # Authentication context
│   ├── layout/
│   │   ├── BaseDashboardLayout.jsx
│   │   ├── VegetableLayout.jsx
│   │   ├── DairyLayout.jsx
│   │   ├── MeatLayout.jsx
│   │   ├── WomenLayout.jsx
│   │   └── DoctorLayout.jsx
│   ├── pages/
│   │   └── Auth/
│   │       ├── VendorLoginPage.jsx
│   │       └── VendorRegistrationPage.jsx
│   └── ui/
│       └── Navbar.jsx         # Dynamic navigation
```

---

## ✅ Testing Checklist

- [ ] Register new vendor → Should redirect to login
- [ ] Login → Should redirect to correct dashboard based on role
- [ ] Access wrong dashboard → Should redirect to correct one
- [ ] Logout → Should clear data and redirect to home
- [ ] Page refresh → Should maintain login state
- [ ] Navbar dashboard link → Should go to correct dashboard
- [ ] Sidebar navigation → Should show correct routes

---

**Ready to use!** 🎉

