import { useState } from 'react';
import BrandingHeader from '../components/BrandingHeader';
import LoginForm from '../components/LoginForm';
import { loginUser } from '../services/authService';
import { resolvePrimaryColor } from '../utils/theme';
import '../styles/login.css';
import '../styles/responsive.css';

/**
 * Tenant-branded login page assembling header branding and credential submission.
 */
export default function Login({ tenant }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState('');

  const companyName = tenant?.companyName || 'TenantOS';
  const subdomain = tenant?.subdomain || '';
  const branding = tenant?.branding || {};
  const primaryColor = resolvePrimaryColor(branding.primaryColor);

  const handleLoginSubmit = async ({ email, password }) => {
    setIsSubmitting(true);
    setSubmitError('');
    setLoginSuccess('');

    try {
      await loginUser(email, password);
      setLoginSuccess(`Signed in to ${companyName}.`);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        'Unable to sign in. Please check your credentials.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      className="login-page"
      style={{ '--primary-color': primaryColor }}
    >
      <section className="login-card" aria-label={`${companyName} sign in`}>
        <BrandingHeader
          companyName={companyName}
          subdomain={subdomain}
          branding={branding}
        />

        {loginSuccess ? (
          <div className="login-alert login-alert-success" role="status">
            {loginSuccess}
          </div>
        ) : null}

        <LoginForm
          onSubmit={handleLoginSubmit}
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      </section>
    </main>
  );
}
