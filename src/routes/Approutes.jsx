import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useVendor } from "../context/VendorContext";
import ProtectedRoute from "./ProtectedRoute";
import { getDashboardRoute } from "../utils/constants";

// Layout Components
import Navbar from "../components/ui/Navbar.jsx";
import DairyLayout from "../components/layout/DairyLayout.jsx";
import VegetableLayout from "../components/layout/VegetableLayout.jsx";
import MeatLayout from "../components/layout/MeatLayout.jsx";
import WomenLayout from "../components/layout/WomenLayout.jsx";
import DoctorLayout from "../components/layout/DoctorLayout.jsx";

// Public Pages
import HomePage from "../components/pages/websitepages/HomePage.jsx";
import About from "../components/pages/websitepages/About.jsx";
import Features from "../components/pages/websitepages/Features.jsx";
import Contact from "../components/pages/websitepages/Contact.jsx";
import Feedback from "../components/pages/websitepages/Feedback.jsx";

// Auth Pages
import VendorLoginPage from "../components/pages/Auth/VendorLoginPage.jsx";
import VendorRegistration from "../components/pages/Auth/VendorRegistrationPage.jsx";

/**
 * WebpageLayout - Layout wrapper for public pages (includes Navbar)
 */
function WebpageLayout() {
  return (
    <>
            <Navbar />
            <Outlet />   {" "}
    </>
  );
}

/**
 * DashboardRedirect - Redirects authenticated users to their role-specific dashboard
 */
function DashboardRedirect() {
  const { getUserRole, getUserDashboard } = useVendor();
  const role = getUserRole();
  const dashboard = getUserDashboard();
  return <Navigate to={dashboard} replace />;
}

/**
 * AppRoutes - Main routing component
 */
export default function Approutes() {
  return (
    <Routes>
           {" "}
      {/* ================= PUBLIC PAGES (With Navbar) ================= */}   
       {" "}
      <Route element={<WebpageLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/feedback" element={<Feedback />} />               {" "}
        {/* Auth Pages (Public) */}
                <Route path="/vendor-login" element={<VendorLoginPage />} />
               {" "}
        <Route path="/vendor-registration" element={<VendorRegistration />} /> 
           {" "}
      </Route>
           {" "}
      {/* ================= PROTECTED DASHBOARD ROUTES ================= */}   
              {/* Dashboard Root - Redirects to role-specific dashboard */}
           {" "}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
                        <DashboardRedirect />         {" "}
          </ProtectedRoute>
        }
      />
            {/* Vegetable Vendor Dashboard */}
           {" "}
      <Route
        path="/dashboard/vegetable/*"
        element={
          <ProtectedRoute requiredRole="VEGETABLE">
                        <VegetableLayout vendorType="VEGETABLE" />         {" "}
          </ProtectedRoute>
        }
      />
            {/* Dairy Vendor Dashboard */}
           {" "}
      <Route
        path="/dashboard/dairy/*"
        element={
          <ProtectedRoute requiredRole="DAIRY">
                        <DairyLayout vendorType="DAIRY" />         {" "}
          </ProtectedRoute>
        }
      />
            {/* Meat & Seafood Vendor Dashboard */}
           {" "}
      <Route
        path="/dashboard/meat/*"
        element={
          <ProtectedRoute requiredRole="SEAFOODMEAT">
                        <MeatLayout vendorType="SEAFOODMEAT" />         {" "}
          </ProtectedRoute>
        }
      />
            {/* Women Vendor Dashboard */}
           {" "}
      <Route
        path="/dashboard/women/*"
        element={
          <ProtectedRoute requiredRole="WOMEN">
                        <WomenLayout vendorType="WOMEN" />         {" "}
          </ProtectedRoute>
        }
      />
            {/* Doctor Vendor Dashboard */}
           {" "}
      <Route
        path="/dashboard/doctor/*"
        element={
          <ProtectedRoute requiredRole="DOCTOR">
                        <DoctorLayout vendorType="DOCTOR" />         {" "}
          </ProtectedRoute>
        }
      />
           {" "}
      {/* Legacy /vendor/* route - Redirects to new dashboard structure */}
           {" "}
      <Route
        path="/vendor/*"
        element={
          <ProtectedRoute>
                        <DashboardRedirect />         {" "}
          </ProtectedRoute>
        }
      />
            {/* 404 - Global Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />   {" "}
    </Routes>
  );
}
