import { useState } from 'react';
import { loginUser, logoutUser } from '../services/authService';

/**
 * Manage authenticated user state in localStorage and expose signIn/signOut helpers.
 */
export function useAuth() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('tenantos_user') || 'null')
  );
  const [authError, setAuthError] = useState('');

  const signIn = async (email, password) => {
    setAuthError('');
    try {
      const data = await loginUser(email, password);
      localStorage.setItem('tenantos_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (err) {
      const message =
        err.response?.data?.message || 'Invalid credentials for this workspace.';
      setAuthError(message);
      throw err;
    }
  };

  const signOut = () => {
    logoutUser();
    localStorage.removeItem('tenantos_user');
    setUser(null);
  };

  return { user, authError, setAuthError, signIn, signOut };
}
