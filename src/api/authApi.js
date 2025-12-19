/**
 * Authentication API
 * Handles all authentication-related API calls
 */

import apiClient from "./apiClient";

/**
 * Login user
 * @param {Object} data - { login: string, password: string }
 * @returns {Promise} API response with token and user data
 */
export const loginUser = (data) => {
  return apiClient.post("/auth/login", data);
};

/**
 * Register new vendor
 * @param {FormData} data - Registration form data
 * @returns {Promise} API response
 */
export const registerUser = (data) => {
  // apiClient.js handles the Content-Type header for FormData
  return apiClient.post("/auth/register", data);
};

/**
 * Send OTP for phone verification
 * @param {Object} data - { phone: string, purpose: string }
 * @returns {Promise} API response
 */
export const sendOtp = (data) => {
  return apiClient.post("/auth/send-otp", data);
};

/**
 * Verify OTP
 * @param {Object} data - { phone: string, code: string, purpose: string }
 * @returns {Promise} API response
 */
export const verifyOtp = (data) => {
  return apiClient.post("/auth/verify-otp", data);
};

/**
 * Forgot password - Send OTP
 * @param {Object} data - { phone: string }
 * @returns {Promise} API response
 */
export const forgotPassword = (data) => {
  return apiClient.post("/auth/forgot-password", data);
};

/**
 * Reset password with OTP
 * @param {Object} data - { phone: string, code: string, newPassword: string }
 * @returns {Promise} API response
 */
export const resetPassword = (data) => {
  return apiClient.post("/auth/verify-otp", {
    ...data,
    purpose: "FORGOT_PASSWORD",
  });
};