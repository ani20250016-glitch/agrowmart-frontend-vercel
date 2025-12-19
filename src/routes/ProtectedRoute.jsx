// src/routes/ProtectedRoute.jsx

import { Navigate, useLocation } from "react-router-dom";
import { useVendor } from "../context/VendorContext";
import { getDashboardRoute } from "../utils/constants"; // assuming getDashboardRoute is here

export default function ProtectedRoute({
  children,
  requiredRole = null,
  redirectTo = "/vendor-login",
}) {
  const { isAuthenticated, vendor, isLoading } = useVendor();
  const location = useLocation();

  // 1. Loading state handle करा
  if (isLoading) {
    // Auth data load होत असताना थोडा वेळ थांबेल
    return <div>Loading authentication state...</div>;
  } // 2. Authentication check

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  } // 3. Role check

  if (requiredRole) {
    const userRole = vendor?.vendorType || localStorage.getItem("vendorType");
    if (!userRole || userRole !== requiredRole) {
      // If role mismatch, redirect to the user's actual dashboard
      const userDashboard = getDashboardRoute(userRole);
      return <Navigate to={userDashboard} replace />;
    }
  }

  return children;
}
