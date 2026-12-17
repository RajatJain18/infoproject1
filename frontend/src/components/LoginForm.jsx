import { useState } from 'react';

/**
 * Render the tenant-branded login form and submit credentials via onLogin.
 */
export default function LoginForm({ primaryColor, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      return setError('Enter a valid email and a password of at least 6 characters.');
    }

    setError('');
    setSubmitting(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Invalid credentials for this workspace.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      {error && <p className="form-error">{error}</p>}
      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type={showPwd ? 'text' : 'password'}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="button" onClick={() => setShowPwd(!showPwd)}>
        {showPwd ? 'Hide' : 'Show'}
      </button>
      <button
        type="submit"
        className="login-btn"
        disabled={submitting}
        style={{ backgroundColor: primaryColor }}
      >
        {submitting ? 'Signing In...' : 'Sign In'}
      </button>
    </form>
  );
}
