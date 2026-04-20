/**
 * Centralized API endpoint constants.
 * Usage: import { API_ENDPOINTS } from '../../constants/api-endpoints';
 *
 * Benefits:
 * - Single source of truth; changing a URL only requires one edit here.
 * - Prevents typos in endpoint strings across multiple test files.
 */

export const API_ENDPOINTS = {
  // Products
  PRODUCTS_LIST: '/api/productsList',
  BRANDS_LIST: '/api/brandsList',

  // User Authentication
  VERIFY_LOGIN: '/api/verifyLogin',

  // User Account Management
  CREATE_ACCOUNT: '/api/createAccount',
  UPDATE_ACCOUNT: '/api/updateAccount',
  DELETE_ACCOUNT: '/api/deleteAccount',
  GET_USER_BY_EMAIL: '/api/getUserDetailByEmail',

  // Search
  SEARCH_PRODUCT: '/api/searchProduct',
} as const;
