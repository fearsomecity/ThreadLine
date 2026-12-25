/**
 * Small dependency-free fixed-window limiter for the API's sensitive endpoints.
 * Bounds memory by pruning expired buckets; production multi-instance
 * deployments should pair this with a shared store or gateway limiter.
 */
export function createRateLimiter({ windowMs, max, keyPrefix = 'rate-limit', maxBuckets = 10_000 }) {
  const buckets = new Map();

  const pruneExpired = (now) => {
    for (const [entryKey, entry] of buckets.entries()) {
      if (entry.resetAt <= now) {
        buckets.delete(entryKey);
      }
    }
    while (buckets.size >= maxBuckets) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey === undefined) break;
      buckets.delete(oldestKey);
    }
  };

  return (req, res, next) => {
    const now = Date.now();
    const key = `${keyPrefix}:${req.ip || req.socket.remoteAddress || 'unknown'}`;
    const current = buckets.get(key);

    if (!current || current.resetAt <= now) {
      if (buckets.size >= maxBuckets) pruneExpired(now);
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      res.set('RateLimit-Limit', String(max));
      res.set('RateLimit-Remaining', String(max - 1));
      return next();
    }

    current.count += 1;
    const retryAfter = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    res.set('RateLimit-Limit', String(max));
    res.set('RateLimit-Remaining', String(Math.max(0, max - current.count)));
    res.set('RateLimit-Reset', String(Math.ceil(current.resetAt / 1000)));

    if (current.count > max) {
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({
        success: false,
        error: 'RateLimitExceeded',
        message: 'Too many requests. Please try again shortly.',
      });
    }

    return next();
  };
}
