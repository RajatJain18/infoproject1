import axios from 'axios';
import { getApiBaseUrl } from '../config/api';

/**
 * Fetch the active tenant workspace configuration from the backend API.
 */
export const fetchCurrentTenant = async () => {
  const response = await axios.get(`${getApiBaseUrl()}/tenant/me`, {
    timeout: 5000,
  });
  return response.data.tenant;
};
