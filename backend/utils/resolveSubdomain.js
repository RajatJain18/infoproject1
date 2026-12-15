const resolveSubdomain = (hostname) => {
  if (!hostname) return null;

  const parts = hostname.split('.');

  if (parts.length < 2) return null;
  if (parts[0] === 'localhost') return null;

  return parts[0];
};

module.exports = resolveSubdomain;