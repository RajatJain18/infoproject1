import { useEffect, useState } from 'react';

/**
 * Extract up to two uppercase initials from a company name for logo fallback display.
 */
function getCompanyInitials(companyName) {
  if (!companyName || typeof companyName !== 'string') return 'T';
  const words = companyName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'T';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

/**
 * Render the tenant company logo image or fall back to a monogram badge when missing or broken.
 */
export default function CompanyLogo({
  logo,
  companyName = 'TenantOS',
  primaryColor = '#2563eb',
}) {
  const [hasImageError, setHasImageError] = useState(false);
  const normalizedLogo = typeof logo === 'string' ? logo.trim() : '';
  const safeName = companyName?.trim() || 'TenantOS';

  useEffect(() => {
    setHasImageError(false);
  }, [normalizedLogo]);

  if (normalizedLogo && !hasImageError) {
    return (
      <img
        className="company-logo"
        src={normalizedLogo}
        alt={`${safeName} logo`}
        onError={() => setHasImageError(true)}
      />
    );
  }

  return (
    <div
      className="company-logo-fallback"
      style={{ backgroundColor: primaryColor }}
      aria-label={`${safeName} logo`}
    >
      {getCompanyInitials(safeName)}
    </div>
  );
}
