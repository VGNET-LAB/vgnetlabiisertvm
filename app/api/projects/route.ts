import { NextRequest, NextResponse } from "next/server";
import { queryProjects } from "@/lib/db";
import { getOrSetCache } from "@/lib/redis";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim();
    const funder = (searchParams.get("funder") ?? "all").trim();
    const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const limit = Math.max(1, Math.min(50, Number.parseInt(searchParams.get("limit") ?? "12", 10) || 12));

    const cacheKey = `vgnet:projects:f=${funder.toLowerCase()}:q=${q.toLowerCase()}:p=${page}:l=${limit}`;
    const { value, cached, backend } = await getOrSetCache(cacheKey, 600, () =>
      queryProjects({ q, funder, page, limit })
    );

    return NextResponse.json(
      { ...value, cached, cacheBackend: backend },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
          "X-Cache": cached ? `HIT (${backend})` : "MISS",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}
