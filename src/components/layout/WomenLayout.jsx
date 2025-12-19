// src/components/layout/WomenLayout.jsx

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BaseDashboardLayout from "./BaseDashboardLayout.jsx";

// Women Dashboard Components
import WomenDashboard from "../pages/cardslogin/womendashboardpages/WomenDashboard.jsx";
import AddProductPage from "../pages/cardslogin/womendashboardpages/AddProductPage.jsx";
import EditProductPage from "../pages/cardslogin/womendashboardpages/EditProductPage.jsx";

// Common/Shared Components
import Profile from "../pages/common/Profile.jsx";
import OrdersPage from "../pages/common/Orders.jsx";
import ConsumerPage from "../pages/common/Consumer.jsx";
import TransactionPage from "../pages/common/Transaction.jsx";
import InvoicePage from "../pages/common/Invoice.jsx";
import Settings from "../pages/common/Settings.jsx";
import Notification from "../pages/common/Notification.jsx";
import Products from "../pages/common/Products.jsx"; // Products Component

function WomenLayout({ vendorType }) {
  return (
    <BaseDashboardLayout vendorType={vendorType}>
      <Routes>
        {/* Index Route: Redirect to women dashboard */}
        <Route index element={<Navigate to="women-dashboard" replace />} />

        {/* Women Vendor Specific Routes */}
        <>
          <Route path="women-dashboard" element={<WomenDashboard />} />
          <Route path="products" element={<Products />} />{" "}
          {/* Products List Route */}
          <Route path="add-product" element={<AddProductPage />} />
          <Route path="edit-product/:id" element={<EditProductPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="consumer" element={<ConsumerPage />} />
        </>

        {/* Shared/Common Pages */}
        <Route path="profile" element={<Profile />} />
        <Route path="transaction" element={<TransactionPage />} />
        <Route path="invoice" element={<InvoicePage />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notification />} />

        {/* 404 Catch-all - Redirect to women dashboard */}
        <Route path="*" element={<Navigate to="women-dashboard" replace />} />
      </Routes>
    </BaseDashboardLayout>
  );
}

export default WomenLayout;
