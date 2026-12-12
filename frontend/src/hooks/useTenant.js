import { useState, useEffect } from 'react';
import { fetchCurrentTenant } from '../services/tenantService';

/**
 * Fetch and expose the active tenant workspace configuration on mount.
 */
export function useTenant() {
  const [tenant, setTenant] = useState(null);

  useEffect(() => {
    fetchCurrentTenant().then((data) => setTenant(data));
  }, []);

  return { tenant };
}
