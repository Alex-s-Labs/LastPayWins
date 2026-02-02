/**
 * Centralized environment variable access for Convex functions.
 *
 * Convex runs in its own runtime and cannot import from `src/`.
 * All `process.env` references in the `convex/` directory should
 * go through this file.
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Convex environment variable ${name} is not set`);
  }
  return value;
};

const optionalEnv = (name: string): string | undefined => {
  return process.env[name] || undefined;
};

const intEnv = (name: string, fallback: number): number => {
  return parseInt(process.env[name] ?? String(fallback)) || fallback;
};

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export const CLOCK_DURATION_MS = intEnv("NEXT_PUBLIC_CLOCK_DURATION", 60) * 1000;
export const INVOICE_AMOUNT = intEnv("INVOICE_AMOUNT", 100);

// ---------------------------------------------------------------------------
// LNBits
// ---------------------------------------------------------------------------

export const LNBITS_URL = requireEnv("LNBITS_URL");
export const LNBITS_API_KEY = requireEnv("LNBITS_API_KEY_ADMIN");
export const LNBITS_WALLET_ID = requireEnv("LNBITS_WALLET_ID");

// ---------------------------------------------------------------------------
// Convex
// ---------------------------------------------------------------------------

export const CONVEX_SITE_URL = requireEnv("CONVEX_SITE_URL");

// ---------------------------------------------------------------------------
// Optional integrations
// ---------------------------------------------------------------------------

export const ZAPIER_WEBHOOK_URL = optionalEnv("ZAPIER_WEBHOOK_URL");
