import { useState } from 'react';

/**
 * Render tenant login form with controlled email and password inputs.
 */
export default function LoginForm({
  onSubmit,
  isSubmitting = false,
  submitError = '',
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit({ email: email.trim(), password });
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {submitError ? (
        <div className="login-alert login-alert-error" role="alert">
          {submitError}
        </div>
      ) : null}

      <div className="form-group">
        <label className="form-label" htmlFor="login-email">
          Work Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          className="form-input"
          placeholder="you@company.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="login-password">
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          className="form-input"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
