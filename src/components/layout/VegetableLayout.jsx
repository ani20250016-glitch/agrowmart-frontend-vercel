// src/components/layout/VegetableLayout.jsx

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BaseDashboardLayout from "./BaseDashboardLayout.jsx";

// Vegetable Dashboard Components
import VegetableDashboard from "../pages/cardslogin/vegetabledashboardpages/VegetableDashboard.jsx";
import AddProductPage from "../pages/cardslogin/vegetabledashboardpages/AddProductPage.jsx";
import EditProductPage from "../pages/cardslogin/vegetabledashboardpages/EditProductPage.jsx";
import Products from "../pages/common/Products.jsx";

// Common/Shared Components
import Profile from "../pages/common/Profile.jsx";
import OrdersPage from "../pages/common/Orders.jsx";
import ConsumerPage from "../pages/common/Consumer.jsx";
import TransactionPage from "../pages/common/Transaction.jsx";
import InvoicePage from "../pages/common/Invoice.jsx";
import Settings from "../pages/common/Settings.jsx";
import Notification from "../pages/common/Notification.jsx";

function VegetableLayout({ vendorType }) {
  const isVegetable = vendorType === "VEGETABLE";

  return (
    <BaseDashboardLayout vendorType={vendorType}>
      <Routes>
        {/* Index Route: Redirect to vegetable dashboard */}
        <Route index element={<Navigate to="vegetable-dashboard" replace />} />

        {/* Vegetable Vendor Specific Routes */}
        {isVegetable && (
          <>
            <Route
              path="vegetable-dashboard"
              element={<VegetableDashboard />}
            />
            <Route path="products" element={<Products />} />
            <Route path="add-product" element={<AddProductPage />} />
            <Route path="edit-product/:id" element={<EditProductPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="consumer" element={<ConsumerPage />} />
          </>
        )}

        {/* Shared/Common Pages */}
        <Route path="profile" element={<Profile />} />
        <Route path="transaction" element={<TransactionPage />} />
        <Route path="invoice" element={<InvoicePage />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notification />} />

        {/* 404 Catch-all - Redirect to vegetable dashboard */}
        <Route
          path="*"
          element={<Navigate to="vegetable-dashboard" replace />}
        />
      </Routes>
    </BaseDashboardLayout>
  );
}

export default VegetableLayout;
