export const DEFAULT_PRIMARY_COLOR = '#2563eb';

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/**
 * Validate and normalize a tenant primary hex color, falling back to TenantOS blue.
 */
export function resolvePrimaryColor(color) {
  if (typeof color !== 'string') return DEFAULT_PRIMARY_COLOR;
  const trimmed = color.trim();
  return HEX_COLOR_REGEX.test(trimmed) ? trimmed : DEFAULT_PRIMARY_COLOR;
}
