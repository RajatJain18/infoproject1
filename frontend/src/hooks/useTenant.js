import { useState, useEffect } from 'react';
import { fetchCurrentTenant } from '../services/tenantService';

/**
 * Fetch the active tenant workspace configuration on mount along with loading and HTTP error state.
 */
export function useTenant() {
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCurrentTenant()
      .then((data) => setTenant(data))
      .catch((err) => {
        const status = err.code === 'ECONNABORTED' ? 408 : err.response?.status || 500;
        setError(status);
      })
      .finally(() => setLoading(false));
  }, []);

  return { tenant, loading, error };
}
