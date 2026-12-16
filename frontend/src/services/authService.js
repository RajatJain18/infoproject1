import axios from 'axios';
import { getApiBaseUrl } from '../config/api';

/**
 * Submit tenant user login credentials to the backend authentication endpoint.
 */
export const loginUser = async (email, password) => {
  const response = await axios.post(`${getApiBaseUrl()}/auth/login`, {
    email,
    password,
  });
  return response.data;
};
