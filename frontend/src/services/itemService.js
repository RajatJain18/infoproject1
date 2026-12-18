import axios from 'axios';
import { getApiBaseUrl } from '../config/api';
import { getAuthHeaders } from './authService';

const itemsUrl = (id) =>
  id != null ? `${getApiBaseUrl()}/items/${id}` : `${getApiBaseUrl()}/items`;

const authConfig = () => ({ headers: getAuthHeaders() });

/**
 * Fetch all items belonging to the active authenticated tenant.
 */
export const fetchItems = async () => {
  const response = await axios.get(itemsUrl(), authConfig());
  return response.data.items;
};

/**
 * Create a new item in the active tenant workspace.
 */
export const createItem = async (payload) => {
  const response = await axios.post(itemsUrl(), payload, authConfig());
  return response.data.item;
};

/**
 * Update an existing workspace item by id.
 */
export const updateItem = async (id, payload) => {
  const response = await axios.patch(itemsUrl(id), payload, authConfig());
  return response.data.item;
};

/**
 * Delete a workspace item by id.
 */
export const deleteItem = async (id) =>
  axios.delete(itemsUrl(id), authConfig());
