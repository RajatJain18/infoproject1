import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTenant } from '../hooks/useTenant';
import Loading from '../components/Loading';
import TenantNotFound from '../components/TenantNotFound';
import Login from '../pages/Login';

/**
 * Root application router guarded by tenant resolution state.
 */
export default function AppRouter() {
  const { tenant, loading, error } = useTenant();

  if (loading) return <Loading />;
  if (error || !tenant) return <TenantNotFound />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Login tenant={tenant} />} />
      </Routes>
    </BrowserRouter>
  );
}
