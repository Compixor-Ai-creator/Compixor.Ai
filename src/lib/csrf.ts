/**
 * Origin verification helper for CSRF defense-in-depth on state-changing API routes.
 */
export function isValidSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();

  // If Origin header is present (sent by browsers on cross-origin and fetch POST/PATCH/DELETE),
  // verify it strictly matches the request host.
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (!host) return false;
      return originHost === host;
    } catch {
      return false;
    }
  }

  // If Origin is absent, check Referer if present.
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      if (!host) return false;
      return refererHost === host;
    } catch {
      return false;
    }
  }

  // Non-browser clients (e.g. curl, server-to-server) may omit both Origin and Referer.
  return true;
}
