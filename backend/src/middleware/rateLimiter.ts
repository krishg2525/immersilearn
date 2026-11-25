import type { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

/**
 * In-memory sliding-window rate limiter for sensitive endpoints.
 * Automatically bypassed during automated testing (NODE_ENV === "test").
 */
export function createRateLimiter({
  windowMs = 15 * 60 * 1000, // 15 minutes
  maxRequests = 100,
  message = "Too many requests from this IP, please try again later.",
}: {
  windowMs?: number;
  maxRequests?: number;
  message?: string;
} = {}) {
  const store = new Map<string, RateLimitRecord>();

  // Periodically sweep expired rate-limit records every 5 minutes
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, record] of store.entries()) {
      if (record.resetAt <= now) {
        store.delete(key);
      }
    }
  }, 5 * 60 * 1000);

  // Unref timer so it doesn't block Node.js process exit
  if (cleanupTimer.unref) {
    cleanupTimer.unref();
  }

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.socket.remoteAddress ||
      "unknown-ip";

    const isLocalhost =
      ip === "127.0.0.1" ||
      ip === "::1" ||
      ip === "::ffff:127.0.0.1" ||
      ip === "localhost";

    if (env.NODE_ENV === "test" || (env.NODE_ENV === "development" && isLocalhost)) {
      next();
      return;
    }

    const now = Date.now();
    const existing = store.get(ip);

    if (!existing || existing.resetAt <= now) {
      store.set(ip, {
        count: 1,
        resetAt: now + windowMs,
      });
      res.setHeader("X-RateLimit-Limit", maxRequests);
      res.setHeader("X-RateLimit-Remaining", maxRequests - 1);
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
      res.setHeader("Retry-After", retryAfterSeconds);
      res.setHeader("X-RateLimit-Limit", maxRequests);
      res.setHeader("X-RateLimit-Remaining", 0);
      res.status(429).json({
        detail: message,
        code: "RATE_LIMIT_EXCEEDED",
        retryAfterSeconds,
      });
      return;
    }

    existing.count += 1;
    res.setHeader("X-RateLimit-Limit", maxRequests);
    res.setHeader("X-RateLimit-Remaining", maxRequests - existing.count);
    next();
  };
}
