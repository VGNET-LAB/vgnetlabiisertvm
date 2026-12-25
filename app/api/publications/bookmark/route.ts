import { NextRequest, NextResponse } from "next/server";
import { getBookmarksFromStore, toggleBookmarkInStore } from "@/lib/redis";

function resolveSessionId(request: NextRequest): { sessionId: string; isNew: boolean } {
  const existing = request.cookies.get("vgnet_sid")?.value;
  if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
    return { sessionId: existing, isNew: false };
  }
  return { sessionId: crypto.randomUUID(), isNew: true };
}

export async function GET(request: NextRequest) {
  try {
    const { sessionId, isNew } = resolveSessionId(request);
    const bookmarks = await getBookmarksFromStore(sessionId);
    const response = NextResponse.json({ bookmarks });
    if (isNew) {
      response.cookies.set("vgnet_sid", sessionId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  } catch (error) {
    console.error("GET /api/publications/bookmark error:", error);
    return NextResponse.json({ error: "Failed to load bookmarks" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const itemId = typeof body?.id === "string" ? body.id.trim() : "";

    if (!itemId) {
      return NextResponse.json({ error: "Missing publication id" }, { status: 400 });
    }

    const { sessionId, isNew } = resolveSessionId(request);
    const result = await toggleBookmarkInStore(sessionId, itemId);
    const response = NextResponse.json(result);

    if (isNew) {
      response.cookies.set("vgnet_sid", sessionId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (error) {
    console.error("POST /api/publications/bookmark error:", error);
    return NextResponse.json({ error: "Failed to update bookmark" }, { status: 500 });
  }
}
