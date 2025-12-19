/**
 * API Client - Axios instance with interceptors
 * Handles authentication tokens and error responses
 */

import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api",
  
  // DO NOT SET A GLOBAL CONTENT-TYPE HEADER
  headers: {
    Accept: "application/json",
    
    // ❌ REMOVE THIS LINE: 'Content-Type': 'application/json',
  },
  
});
// Request interceptor: Add auth token to all requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    
    // This check is good: only add token if it exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: Handle auth errors (Unchanged)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Clear auth data
      localStorage.removeItem("token");
      localStorage.removeItem("vendorType");
      localStorage.removeItem("vendorPhone");
      localStorage.removeItem("isVendorLoggedIn");
      localStorage.removeItem("vendor");
      
      // Redirect to login
      if (window.location.pathname !== "/vendor-login") {
        window.location.href = "/vendor-login";
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;