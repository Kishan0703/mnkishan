/**
 * The built-in admin password.
 *
 * Kept in a separate module so it can be imported by client components (to show
 * a hint on the login screen) without pulling in `next/headers` / `node:crypto`.
 *
 * Override it with the `ADMIN_PASSWORD` environment variable before deploying.
 */
export const DEFAULT_ADMIN_PASSWORD = "Kishan@Admin2026";
