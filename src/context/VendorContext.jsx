/**
 * VendorContext - Authentication and Role Management
 * Handles vendor authentication state, role management, and token storage
 * Syncs with localStorage for persistence across page refreshes
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { getDashboardRoute } from "../utils/constants";

const VendorContext = createContext();

export function VendorProvider({ children }) {
  const [vendor, setVendor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initialize auth state from localStorage on mount
   * Checks for token and vendor data to restore session
   */
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = localStorage.getItem("token");
        const vendorType = localStorage.getItem("vendorType");
        const vendorPhone = localStorage.getItem("vendorPhone");
        const isVendorLoggedIn = localStorage.getItem("isVendorLoggedIn");

        // If token exists and vendor is marked as logged in, restore session
        if (token && isVendorLoggedIn === "true" && vendorType) {
          setVendor({
            phone: vendorPhone || "",
            vendorType: vendorType,
            token: token,
          });
        } else {
          // Clear invalid session data
          clearAuthData();
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        clearAuthData();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Clear all authentication data from state and localStorage
   */
  const clearAuthData = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("vendorType");
    localStorage.removeItem("vendorPhone");
    localStorage.removeItem("isVendorLoggedIn");
    localStorage.removeItem("vendor");
    setVendor(null);
  };

  /**
   * Login function - stores vendor data and token
   * @param {Object} data - { phone, vendorType, token }
   */
  const login = (data) => {
    const { phone, vendorType, token } = data;

    if (!token || !vendorType) {
      console.error("Login failed: Missing token or vendorType");
      return;
    }

    const vendorData = {
      phone: phone || "",
      vendorType: vendorType,
      token: token,
    };

    // Store in state
    setVendor(vendorData);

    // Store in localStorage for persistence
    localStorage.setItem("token", token);
    localStorage.setItem("vendorType", vendorType);
    localStorage.setItem("vendorPhone", phone || "");
    localStorage.setItem("isVendorLoggedIn", "true");
    localStorage.setItem("vendor", JSON.stringify(vendorData));
  };

  /**
   * Logout function - clears all auth data and redirects
   */
  const logout = () => {
    clearAuthData();
    // Redirect will be handled by components using this context
  };

  /**
   * Get current user's role
   * @returns {string|null} Vendor role or null
   */
  const getUserRole = () => {
    return vendor?.vendorType || localStorage.getItem("vendorType") || null;
  };

  /**
   * Check if user has a specific role
   * @param {string} role - Role to check
   * @returns {boolean}
   */
  const hasRole = (role) => {
    return getUserRole() === role;
  };

  /**
   * Get dashboard route for current user
   * @returns {string} Dashboard route path
   */
  const getUserDashboard = () => {
    const role = getUserRole();
    return role ? getDashboardRoute(role) : "/vendor-login";
  };

  return (
    <VendorContext.Provider
      value={{
        vendor,
        isAuthenticated: !!vendor && !!localStorage.getItem("token"),
        isLoading,
        login,
        logout,
        getUserRole,
        hasRole,
        getUserDashboard,
      }}
    >
      {children}
    </VendorContext.Provider>
  );
}

export const useVendor = () => {
  const context = useContext(VendorContext);
  if (!context) {
    throw new Error("useVendor must be used within VendorProvider");
  }
  return context;
};
