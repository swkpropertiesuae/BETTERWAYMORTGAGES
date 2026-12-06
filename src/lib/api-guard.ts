// Shared protection for the public POST endpoints (lead form, live chat).
// shortcut: rate buckets live in each function instance's memory, so limits are per instance;
// add a Vercel Firewall rate-limit rule on /api/os/* for a global cap (see docs/GROWTH_AND_SECURITY_PLAN.md).
import { SITE } from '@/data/site';

/**
 * Client IP. Cloudflare (where the site runs) always overwrites cf-connecting-ip; Vercel sets x-real-ip /
 * x-vercel-forwarded-for itself. All are preferred over the spoofable x-forwarded-for.
 */
export function clientIp(req: Request): string {
  return (
    req.headers.get('cf-connecting-ip')?.trim() ||
    req.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip')?.trim() ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

/** Fixed-window limiter: returns a check(ip) that is false once `max` hits land within `windowMs`. */
export function createRateLimiter(max: number, windowMs: number, maxKeys = 5000) {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  return (ip: string, now = Date.now()): boolean => {
    const entry = buckets.get(ip);
    if (!entry || now > entry.resetAt) {
      if (buckets.size >= maxKeys) buckets.clear();
      buckets.set(ip, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (entry.count >= max) return false;
    entry.count += 1;
    return true;
  };
}

const ALLOWED_HOSTS = new Set([new URL(SITE.url).host, `www.${new URL(SITE.url).host}`, 'localhost:3000']);

/**
 * Blocks cross-site form posts: browsers always send Origin on POST, so a foreign Origin means
 * another website is submitting into our lead pipeline. Requests without Origin (server-to-server,
 * curl) still pass the rate limit and validation.
 */
export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    // Same host as the request covers Vercel preview URLs without trusting every *.vercel.app site.
    return ALLOWED_HOSTS.has(host) || host === new URL(req.url).host;
  } catch {
    return false;
  }
}

/** Content-Length pre-check so oversized bodies are refused before they are read. */
export function tooLarge(req: Request, maxBytes: number): boolean {
  return Number(req.headers.get('content-length') || 0) > maxBytes;
}
