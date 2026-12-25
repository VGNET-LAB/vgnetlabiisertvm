import { NextResponse } from "next/server";
import { getCacheHealth } from "@/lib/redis";

export async function GET() {
  const cache = await getCacheHealth();
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      cache,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
