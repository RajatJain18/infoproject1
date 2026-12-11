/**
 * Build the backend API base URL from the active browser hostname
 * so tenant subdomains resolve to their corresponding API host.
 */
export const getApiBaseUrl = () => `http://${window.location.hostname}:5000/api`;
