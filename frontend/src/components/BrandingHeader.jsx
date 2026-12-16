import CompanyLogo from './CompanyLogo';
import { resolvePrimaryColor } from '../utils/theme';

/**
 * Display tenant branding header with company logo, workspace name, and subdomain badge.
 */
export default function BrandingHeader({
  companyName = 'TenantOS',
  subdomain = '',
  branding = {},
}) {
  const primaryColor = resolvePrimaryColor(branding?.primaryColor);
  const logo = branding?.logo || '';

  return (
    <header
      className="branding-header"
      style={{ '--primary-color': primaryColor }}
    >
      <CompanyLogo
        logo={logo}
        companyName={companyName}
        primaryColor={primaryColor}
      />
      <h1 className="branding-title">{companyName}</h1>
      <p className="branding-subtitle">Sign in to your workspace</p>
      {subdomain ? (
        <span className="branding-subdomain">{subdomain}</span>
      ) : null}
    </header>
  );
}
