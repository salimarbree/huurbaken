export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  maxKeys?: number;
}): (key: string) => boolean {
  const hits = new Map<string, { count: number; resetAt: number }>();
  const { windowMs, max, maxKeys = 5000 } = options;

  return (key: string) => {
    const now = Date.now();
    const current = hits.get(key);

    if (!current || current.resetAt < now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }

    current.count += 1;
    if (hits.size > maxKeys) hits.clear();
    return current.count > max;
  };
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}
