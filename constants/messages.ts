/**
 * Centralized API response message constants.
 * Usage: import { MESSAGES } from '../../constants/messages';
 *
 * Benefits:
 * - Changing a backend message string only requires one edit here.
 * - Provides readable intent in assertions (e.g., MESSAGES.USER_CREATED vs 'User created!')
 */
export const MESSAGES = {
  // User Account
  USER_CREATED: 'User created!',
  USER_UPDATED: 'User updated!',
  USER_EXISTS: 'User exists!',
  ACCOUNT_DELETED: 'Account deleted!',
  USER_NOT_FOUND: 'User not found!',

  // Login
  LOGIN_INCORRECT: 'Your email or password is incorrect!',

  // Method Not Allowed
  METHOD_NOT_SUPPORTED: 'This request method is not supported.',
} as const;
