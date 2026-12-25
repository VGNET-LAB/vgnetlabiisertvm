import Redis from "ioredis";

interface MemoryCacheEntry<T> {
  value: T;
  expiresAt: number;
}

const MAX_MEMORY_ENTRIES = 500;
const memoryCache = new Map<string, MemoryCacheEntry<unknown>>();
const memoryBookmarks = new Map<string, Set<string>>();

let redisClient: Redis | null = null;
let redisAvailable = false;
let redisConnectPromise: Promise<boolean> | null = null;

async function ensureRedisReady(): Promise<Redis | null> {
  if (redisAvailable && redisClient) return redisClient;

  const url = process.env.REDIS_URL;
  if (!url && process.env.NODE_ENV === "test") {
    return null;
  }

  if (!redisClient) {
    try {
      const client = new Redis(url || "redis://127.0.0.1:6379", {
        lazyConnect: true,
        maxRetriesPerRequest: 1,
        connectTimeout: 5000,
        enableOfflineQueue: false,
        retryStrategy: () => null,
      });

      client.on("ready", () => {
        redisAvailable = true;
      });

      client.on("error", () => {
        redisAvailable = false;
      });

      client.on("close", () => {
        redisAvailable = false;
      });

      redisClient = client;
      redisConnectPromise = client
        .connect()
        .then(() => {
          redisAvailable = true;
          return true;
        })
        .catch(() => {
          redisAvailable = false;
          return false;
        });
    } catch {
      redisAvailable = false;
      return null;
    }
  }

  if (redisConnectPromise) {
    await redisConnectPromise;
  }

  return redisAvailable ? redisClient : null;
}

function setMemoryCache<T>(key: string, value: T, ttlSeconds: number) {
  if (memoryCache.size >= MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryCache.delete(oldestKey);
    }
  }
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

function getMemoryCache<T>(key: string): T | null {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

export async function getCache<T>(key: string): Promise<T | null> {
  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      const raw = await client.get(key);
      if (raw !== null) {
        return JSON.parse(raw) as T;
      }
    } catch {
      redisAvailable = false;
    }
  }
  return getMemoryCache<T>(key);
}

export async function setCache<T>(key: string, value: T, ttlSeconds = 300): Promise<void> {
  setMemoryCache(key, value, ttlSeconds);
  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      await client.set(key, JSON.stringify(value), "EX", ttlSeconds);
    } catch {
      redisAvailable = false;
    }
  }
}

export async function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T> | T
): Promise<{ value: T; cached: boolean; backend: "redis" | "memory" | "miss" }> {
  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      const raw = await client.get(key);
      if (raw !== null) {
        return { value: JSON.parse(raw) as T, cached: true, backend: "redis" };
      }
    } catch {
      redisAvailable = false;
    }
  }

  const memHit = getMemoryCache<T>(key);
  if (memHit !== null) {
    return { value: memHit, cached: true, backend: "memory" };
  }

  const fresh = await fetcher();
  await setCache(key, fresh, ttlSeconds);
  return { value: fresh, cached: false, backend: "miss" };
}

export async function deleteCacheByPrefix(prefix: string): Promise<void> {
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }

  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      let cursor = "0";
      do {
        const [nextCursor, keys] = await client.scan(cursor, "MATCH", `${prefix}*`, "COUNT", 100);
        cursor = nextCursor;
        if (keys.length > 0) {
          await client.del(...keys);
        }
      } while (cursor !== "0");
    } catch {
      redisAvailable = false;
    }
  }
}

export async function getBookmarksFromStore(sessionId: string): Promise<string[]> {
  const redisKey = `vgnet:bookmarks:${sessionId}`;
  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      return await client.smembers(redisKey);
    } catch {
      redisAvailable = false;
    }
  }
  return Array.from(memoryBookmarks.get(sessionId) ?? []);
}

export async function toggleBookmarkInStore(
  sessionId: string,
  itemId: string
): Promise<{ bookmarked: boolean; bookmarks: string[] }> {
  const redisKey = `vgnet:bookmarks:${sessionId}`;
  const client = await ensureRedisReady();
  if (client && redisAvailable) {
    try {
      const isMember = await client.sismember(redisKey, itemId);
      if (isMember) {
        await client.srem(redisKey, itemId);
      } else {
        await client.sadd(redisKey, itemId);
      }
      await client.expire(redisKey, 60 * 60 * 24 * 30);
      const bookmarks = await client.smembers(redisKey);
      return { bookmarked: !isMember, bookmarks };
    } catch {
      redisAvailable = false;
    }
  }

  let set = memoryBookmarks.get(sessionId);
  if (!set) {
    set = new Set<string>();
    memoryBookmarks.set(sessionId, set);
  }
  const existed = set.has(itemId);
  if (existed) {
    set.delete(itemId);
  } else {
    set.add(itemId);
  }
  return { bookmarked: !existed, bookmarks: Array.from(set) };
}

export async function getCacheHealth() {
  await ensureRedisReady();
  return {
    redisConnected: redisAvailable,
    memoryEntries: memoryCache.size,
    mode: redisAvailable ? "redis+memory" : "memory-fallback",
  };
}
