/**
 * DoctorLayout - Layout for Doctor Vendor Dashboard
 * Handles all routes specific to doctor vendors
 */

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BaseDashboardLayout from "./BaseDashboardLayout.jsx";

// Doctor Dashboard Components
import DoctorDashboard from "../pages/cardslogin/doctordashboardpages/DoctorDashboard.jsx";
import Appointments from "../pages/cardslogin/doctordashboardpages/Appointments.jsx";
import NewAppointment from "../pages/cardslogin/doctordashboardpages/NewAppointment.jsx";
import AppointmentDetails from "../pages/cardslogin/doctordashboardpages/AppointmentDetails.jsx";
import Patients from "../pages/cardslogin/doctordashboardpages/Patients.jsx";
import PatientRecords from "../pages/cardslogin/doctordashboardpages/PatientRecords.jsx";
import AddPetient from "../pages/cardslogin/doctordashboardpages/AddPetient.jsx";
import Prescriptions from "../pages/cardslogin/doctordashboardpages/Prescriptions.jsx";
import Payment from "../pages/cardslogin/doctordashboardpages/Payment.jsx";
import Notifications from "../pages/cardslogin/doctordashboardpages/Notifications.jsx";
import Profile from "../pages/cardslogin/doctordashboardpages/Profile.jsx";
import Settings from "../pages/cardslogin/doctordashboardpages/Settings.jsx";
import DoctorSearchResults from "../pages/cardslogin/doctordashboardpages/DoctorSearchResults.jsx";
// Note: Doctors do not have a Products List or Add Product route

function DoctorLayout({ vendorType }) {
  const isDoctor = vendorType === "DOCTOR";

  return (
    <BaseDashboardLayout vendorType={vendorType}>
      <Routes>
        {/* Index Route: Redirect to doctor dashboard */}
        <Route index element={<Navigate to="doctor-dashboard" replace />} />

        {/* Doctor Vendor Specific Routes */}
        {isDoctor && (
          <>
            <Route path="doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="appointments/new" element={<NewAppointment />} />
            <Route path="appointments/:id" element={<AppointmentDetails />} />
            <Route path="patients" element={<Patients />} />
            <Route path="patients/add" element={<AddPetient />} />
            <Route path="patients/:id" element={<PatientRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            {/* Note: Financial and settings pages are shared below, but these doctor-specific ones were in your original code */}
            <Route path="payment" element={<Payment />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="search" element={<DoctorSearchResults />} />
          </>
        )}

        {/* Shared/Common Pages (Doctors use their specific components for Profile/Settings/Notifications if available, otherwise common routes are usually set up) */}
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />

        {/* 404 Catch-all - Redirect to doctor dashboard */}
        <Route path="*" element={<Navigate to="doctor-dashboard" replace />} />
      </Routes>
    </BaseDashboardLayout>
  );
}

export default DoctorLayout;
