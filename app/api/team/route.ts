import { NextRequest, NextResponse } from "next/server";
import { queryTeamMembers, type TeamGroup } from "@/lib/db";
import { getOrSetCache } from "@/lib/redis";

const VALID_GROUPS = new Set(["all", "pi", "phd", "bsms", "alumni"]);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawGroup = searchParams.get("group") ?? "all";
    const group = (VALID_GROUPS.has(rawGroup) ? rawGroup : "all") as TeamGroup | "all";
    const q = (searchParams.get("q") ?? "").trim();
    const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const limit = Math.max(1, Math.min(50, Number.parseInt(searchParams.get("limit") ?? "24", 10) || 24));

    const cacheKey = `vgnet:team:${group}:q=${q.toLowerCase()}:p=${page}:l=${limit}`;
    const { value, cached, backend } = await getOrSetCache(cacheKey, 600, () =>
      queryTeamMembers({ group, q, page, limit })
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
    console.error("GET /api/team error:", error);
    return NextResponse.json({ error: "Failed to fetch team members" }, { status: 500 });
  }
}
