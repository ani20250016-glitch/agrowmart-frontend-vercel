/**
 * BaseDashboardLayout - Reusable layout wrapper for all vendor dashboards
 * Provides consistent sidebar and main content area structure
 */

import React from "react";
import Sidebar from "../pages/common/Sidebar.jsx";

export default function BaseDashboardLayout({ vendorType, children }) {
  const sidebarWidth = "250px";

  return (
    <div className="dashboard-layout d-flex vh-100 position-relative">
      {/* Sidebar: Fixed positioning */}
      <div
        style={{
          width: sidebarWidth,
          minWidth: sidebarWidth,
          height: "100vh",
          position: "fixed",
          zIndex: 100,
          backgroundColor: "#f8f9fa",
          overflowY: "auto",
        }}
      >
        <Sidebar vendorType={vendorType} />
      </div>

      {/* Main Content Wrapper */}
      <div
        className="main-content-wrapper flex-grow-1 d-flex flex-column"
        style={{
          marginLeft: sidebarWidth,
          width: `calc(100% - ${sidebarWidth})`,
        }}
      >
        {/* Main content area: Renders Nested Routes */}
        <main className="dashboard-content p-3 flex-grow-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
