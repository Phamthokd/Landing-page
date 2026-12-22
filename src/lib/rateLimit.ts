interface RateBucket {
  timestamps: number[];
}

const buckets = new Map<string, RateBucket>();
const MAX_BUCKETS = 5_000;

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (buckets.size > MAX_BUCKETS) {
    for (const [k, bucket] of buckets) {
      if (
        bucket.timestamps.length === 0 ||
        bucket.timestamps[bucket.timestamps.length - 1] < cutoff
      ) {
        buckets.delete(k);
      }
    }
  }

  const existing = buckets.get(key) ?? { timestamps: [] };
  const active = existing.timestamps.filter((t) => t > cutoff);

  if (active.length >= limit) {
    const oldest = active[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, { timestamps: active });
    return { allowed: false, retryAfterSec };
  }

  active.push(now);
  buckets.set(key, { timestamps: active });
  return { allowed: true, retryAfterSec: 0 };
}
