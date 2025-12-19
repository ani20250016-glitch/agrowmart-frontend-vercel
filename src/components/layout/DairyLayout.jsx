// src/components/layout/DairyLayout.jsx

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BaseDashboardLayout from "./BaseDashboardLayout.jsx";

// Dairy Dashboard Components
import DairyDashboard from "../pages/cardslogin/dairydashboardpages/DairyDashboard.jsx";
import AddDairyProduct from "../pages/cardslogin/dairydashboardpages/AddDairyProduct.jsx";
import EditDairyProductPage from "../pages/cardslogin/dairydashboardpages/EditDairyProductPage.jsx";

// Common/Shared Components
import Profile from "../pages/common/Profile.jsx";
import OrdersPage from "../pages/common/Orders.jsx";
import ConsumerPage from "../pages/common/Consumer.jsx";
import TransactionPage from "../pages/common/Transaction.jsx";
import InvoicePage from "../pages/common/Invoice.jsx";
import Settings from "../pages/common/Settings.jsx";
import Notification from "../pages/common/Notification.jsx";
import Products from "../pages/common/Products.jsx"; // Products Component

function DairyLayout({ vendorType }) {
  return (
    <BaseDashboardLayout vendorType={vendorType}>
      <Routes>
        {/* Index Route: Redirect to dairy dashboard */}
        <Route index element={<Navigate to="dairy-dashboard" replace />} />

        {/* Dairy Vendor Specific Routes */}
        <>
          <Route path="dairy-dashboard" element={<DairyDashboard />} />
          <Route path="products" element={<Products />} />{" "}
          {/* Products List Route */}
          <Route path="add-product" element={<AddDairyProduct />} />
          <Route path="edit-product/:id" element={<EditDairyProductPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="consumer" element={<ConsumerPage />} />
        </>

        {/* Shared/Common Pages */}
        <Route path="profile" element={<Profile />} />
        <Route path="transaction" element={<TransactionPage />} />
        <Route path="invoice" element={<InvoicePage />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notification />} />

        {/* 404 Catch-all - Redirect to dairy dashboard */}
        <Route path="*" element={<Navigate to="dairy-dashboard" replace />} />
      </Routes>
    </BaseDashboardLayout>
  );
}

export default DairyLayout;
