import { NextRequest, NextResponse } from "next/server";
import { queryPublications, type PublicationType } from "@/lib/db";
import { getBookmarksFromStore, getOrSetCache } from "@/lib/redis";

const VALID_TYPES = new Set(["all", "journals", "conferences", "patents"]);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawType = searchParams.get("type") ?? "journals";
    const type = (VALID_TYPES.has(rawType) ? rawType : "journals") as PublicationType | "all";
    const q = (searchParams.get("q") ?? "").trim();
    const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const limit = Math.max(1, Math.min(50, Number.parseInt(searchParams.get("limit") ?? "10", 10) || 10));
    const bookmarkedOnly = searchParams.get("bookmarked") === "true";
    const sessionId = request.cookies.get("vgnet_sid")?.value ?? "default";

    if (bookmarkedOnly) {
      const bookmarkedIds = new Set(await getBookmarksFromStore(sessionId));
      const result = queryPublications({ type, q, page, limit, bookmarkedOnly: true, bookmarkedIds });
      return NextResponse.json(
        { ...result, cached: false, cacheBackend: "bypass" },
        { headers: { "Cache-Control": "private, no-store" } }
      );
    }

    const cacheKey = `vgnet:pubs:${type}:q=${q.toLowerCase()}:p=${page}:l=${limit}`;
    const { value, cached, backend } = await getOrSetCache(cacheKey, 300, () =>
      queryPublications({ type, q, page, limit })
    );

    return NextResponse.json(
      { ...value, cached, cacheBackend: backend },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
          "X-Cache": cached ? `HIT (${backend})` : "MISS",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/publications error:", error);
    return NextResponse.json(
      { error: "Failed to fetch publications" },
      { status: 500 }
    );
  }
}
