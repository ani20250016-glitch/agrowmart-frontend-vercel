// src/components/layout/MeatLayout.jsx

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BaseDashboardLayout from "./BaseDashboardLayout.jsx";

// Meat Dashboard Components
import MeatDashboard from "../pages/cardslogin/MeatSeafoodPages/MeatDashboard.jsx";
import AddMeatProductPage from "../pages/cardslogin/MeatSeafoodPages/AddMeatProductPage.jsx";
import EditMeatProduct from "../pages/cardslogin/MeatSeafoodPages/EditMeatProduct.jsx";

// Common/Shared Components
import Profile from "../pages/common/Profile.jsx";
import OrdersPage from "../pages/common/Orders.jsx";
import ConsumerPage from "../pages/common/Consumer.jsx";
import TransactionPage from "../pages/common/Transaction.jsx";
import InvoicePage from "../pages/common/Invoice.jsx";
import Settings from "../pages/common/Settings.jsx";
import Notification from "../pages/common/Notification.jsx";
import Products from "../pages/common/Products.jsx"; // Products Component

function MeatLayout({ vendorType }) {
  return (
    <BaseDashboardLayout vendorType={vendorType}>
      <Routes>
        {/* Index Route: Redirect to meat dashboard */}
        <Route index element={<Navigate to="meat-dashboard" replace />} />

        {/* Meat Vendor Specific Routes */}
        <>
          <Route path="meat-dashboard" element={<MeatDashboard />} />
          <Route path="products" element={<Products />} />{" "}
          {/* Products List Route */}
          <Route path="add-product" element={<AddMeatProductPage />} />
          <Route path="edit-product/:id" element={<EditMeatProduct />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="consumer" element={<ConsumerPage />} />
        </>

        {/* Shared/Common Pages */}
        <Route path="profile" element={<Profile />} />
        <Route path="transaction" element={<TransactionPage />} />
        <Route path="invoice" element={<InvoicePage />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notification />} />

        {/* 404 Catch-all - Redirect to meat dashboard */}
        <Route path="*" element={<Navigate to="meat-dashboard" replace />} />
      </Routes>
    </BaseDashboardLayout>
  );
}

export default MeatLayout;
