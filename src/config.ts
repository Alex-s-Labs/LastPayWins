/**
 * Centralized environment variable access for the Next.js application.
 *
 * Import from here instead of using `process.env` directly.
 * Server-only variables will throw at import time if missing,
 * keeping failures loud and early.
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value || typeof value !== "string") {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
};

// ---------------------------------------------------------------------------
// Public (NEXT_PUBLIC_*) — available on both client and server
// ---------------------------------------------------------------------------

export const NEXT_PUBLIC_CONVEX_URL = requireEnv("NEXT_PUBLIC_CONVEX_URL");

export const NEXT_PUBLIC_CLOCK_DURATION = requireEnv(
  "NEXT_PUBLIC_CLOCK_DURATION",
);

// ---------------------------------------------------------------------------
// Server-only — accessed only from API routes / server components
// ---------------------------------------------------------------------------

export const LNBITS_API_KEY = requireEnv("LNBITS_API_KEY_ADMIN");
export const LNBITS_URL = requireEnv("LNBITS_URL");
export const LND_HOST = requireEnv("LND_HOST");
export const MACAROON = requireEnv("MACAROON");
export const INVOICE_AMOUNT = requireEnv("INVOICE_AMOUNT");
