/**
 * Role Constants and Route Mappings
 * Centralized configuration for vendor roles and dashboard routes
 */

// Backend vendor role constants (as returned from API)
export const VENDOR_ROLES = {
  VEGETABLE: 'VEGETABLE',
  FRUIT: 'FRUIT',
  SEAFOODMEAT: 'SEAFOODMEAT', // Meat & Seafood
  DAIRY: 'DAIRY',
  WOMEN: 'WOMEN',
  DOCTOR: 'DOCTOR'
};

// Frontend role display names
export const ROLE_DISPLAY_NAMES = {
  VEGETABLE: 'Vegetable Vendor',
  FRUIT: 'Fruit Vendor',
  SEAFOODMEAT: 'Meat & Seafood Vendor',
  DAIRY: 'Dairy Vendor',
  WOMEN: 'Women Vendor',
  DOCTOR: 'Doctor Vendor'
};

// Dashboard route mapping based on role
export const ROLE_DASHBOARD_MAP = {
  VEGETABLE: '/dashboard/vegetable',
  FRUIT: '/dashboard/fruit',
  SEAFOODMEAT: '/dashboard/meat',
  DAIRY: '/dashboard/dairy',
  WOMEN: '/dashboard/women',
  DOCTOR: '/dashboard/doctor'
};

// Registration form role values to backend role mapping
export const REGISTRATION_ROLE_MAP = {
  'vegetable': 'VEGETABLE',
  'seafood-meat': 'SEAFOODMEAT',
  'dairy-merchant': 'DAIRY',
  'woman-empowerment': 'WOMEN',
  'doctor-merchant': 'DOCTOR'
};

// Reverse mapping: backend role to registration form value
export const BACKEND_TO_REGISTRATION_MAP = {
  'VEGETABLE': 'vegetable',
  'SEAFOODMEAT': 'seafood-meat',
  'DAIRY': 'dairy-merchant',
  'WOMEN': 'woman-empowerment',
  'DOCTOR': 'doctor-merchant'
};

/**
 * Get dashboard route for a given role
 * @param {string} role - Backend role (e.g., 'VEGETABLE', 'DAIRY')
 * @returns {string} Dashboard route path
 */
export const getDashboardRoute = (role) => {
  return ROLE_DASHBOARD_MAP[role] || '/dashboard/vegetable';
};

/**
 * Check if role is valid
 * @param {string} role - Role to validate
 * @returns {boolean}
 */
export const isValidRole = (role) => {
  return Object.values(VENDOR_ROLES).includes(role);
};

