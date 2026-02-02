import type { NextRequest } from "next/server";
import { badRequest, withHandler } from "@/lib/api-helpers";
import { readLnurl } from "@/lib/lightning";

export const GET = withHandler(async (req: NextRequest) => {
  const lnurl = req.nextUrl.searchParams.get("lnurl");
  if (!lnurl) {
    return badRequest("Missing lnurl");
  }
  const data = await readLnurl(lnurl);
  return Response.json(data);
});
