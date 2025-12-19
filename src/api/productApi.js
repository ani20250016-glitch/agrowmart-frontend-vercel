/**
 * Product API
 * Handles all product-related API calls
 */

import apiClient from "./apiClient";

/**
 * Get all products for current vendor
 * @returns {Promise} API response with products array
 */
export const getProducts = () => {
  return apiClient.get("/products");
};

/**
 * Get product by ID
 * @param {string} productId - Product ID
 * @returns {Promise} API response with product data
 */
export const getProductById = (productId) => {
  return apiClient.get(`/products/${productId}`);
};

/**
 * Create new product
 * @param {FormData} data - Product data
 * @returns {Promise} API response
 */
export const createProduct = (data) => {
  return apiClient.post("/products", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * Update product
 * @param {string} productId - Product ID
 * @param {FormData} data - Updated product data
 * @returns {Promise} API response
 */
export const updateProduct = (productId, data) => {
  return apiClient.put(`/products/${productId}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * Delete product
 * @param {string} productId - Product ID
 * @returns {Promise} API response
 */
export const deleteProduct = (productId) => {
  return apiClient.delete(`/products/${productId}`);
};