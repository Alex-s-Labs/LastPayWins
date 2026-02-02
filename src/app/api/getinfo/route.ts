import { Agent } from "node:https";
import fetch from "node-fetch";
import { withHandler } from "@/lib/api-helpers";
import { LND_HOST, MACAROON } from "@/config";

export const GET = withHandler(async () => {
  const url = `${LND_HOST}/v1/getinfo`;
  const data = await fetch(url, {
    method: "GET",
    headers: {
      "Grpc-Metadata-macaroon": MACAROON,
      "Content-Type": "application/json",
    },
    agent: new Agent({
      rejectUnauthorized: false,
    }),
  });
  return Response.json(await data.json());
});
