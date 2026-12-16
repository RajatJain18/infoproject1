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
 * Render the tenant company logo image or a monogram badge when no logo URL is set.
 */
export default function CompanyLogo({
  logo,
  companyName = 'TenantOS',
  primaryColor = '#2563eb',
}) {
  if (logo) {
    return (
      <img
        className="company-logo"
        src={logo}
        alt={`${companyName} logo`}
      />
    );
  }

  return (
    <div
      className="company-logo-fallback"
      style={{ backgroundColor: primaryColor }}
      aria-label={`${companyName} logo`}
    >
      {getCompanyInitials(companyName)}
    </div>
  );
}
