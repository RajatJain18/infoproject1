import axios from 'axios';
import { getApiBaseUrl } from '../config/api';

const TOKEN_KEY = 'tenantos_jwt';

/**
 * Submit tenant user login credentials and persist the returned JWT.
 */
export const loginUser = async (email, password) => {
  const response = await axios.post(`${getApiBaseUrl()}/auth/login`, {
    email,
    password,
  });
  if (response.data?.token) {
    localStorage.setItem(TOKEN_KEY, response.data.token);
  }
  return response.data;
};

/**
 * Return Authorization header object when a stored JWT exists.
 */
export const getAuthHeaders = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Clear the stored tenant JWT from localStorage.
 */
export const logoutUser = () => localStorage.removeItem(TOKEN_KEY);
