/**
 * Order API
 * Handles all order-related API calls
 */

import apiClient from "./apiClient";

/**
 * Get all orders for current vendor
 * @returns {Promise} API response with orders array
 */
export const getOrders = () => {
  return apiClient.get("/orders");
};

/**
 * Get order by ID
 * @param {string} orderId - Order ID
 * @returns {Promise} API response with order data
 */
export const getOrderById = (orderId) => {
  return apiClient.get(`/orders/${orderId}`);
};

/**
 * Update order status
 * @param {string} orderId - Order ID
 * @param {Object} data - { status: string }
 * @returns {Promise} API response
 */
export const updateOrderStatus = (orderId, data) => {
  return apiClient.put(`/orders/${orderId}/status`, data);
};

