"server only";
import type { NextRequest } from "next/server";

type RouteHandler = (
  req: NextRequest,
) => Promise<Response> | Response;

/**
 * Wraps an App Router handler with consistent error handling.
 *
 * - Catches unhandled errors and returns a JSON 500 response.
 * - Logs errors to the console for observability.
 *
 * Usage:
 * ```ts
 * export const GET = withHandler(async (req) => {
 *   // your logic
 *   return Response.json({ ok: true });
 * });
 * ```
 */
export const withHandler = (handler: RouteHandler): RouteHandler => {
  return async (req: NextRequest) => {
    try {
      return await handler(req);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      console.error(`[API ${req.method} ${req.nextUrl.pathname}]`, error);
      return Response.json({ error: message }, { status: 500 });
    }
  };
};

/**
 * Returns a JSON 400 response with a consistent shape.
 */
export const badRequest = (message: string): Response => {
  return Response.json({ error: message }, { status: 400 });
};
