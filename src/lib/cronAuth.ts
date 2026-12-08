import { timingSafeEqual } from "node:crypto";

export function isCronAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer ([^\s]+)$/i.exec(header);
  if (!match) return false;
  const expected = Buffer.from(secret, "utf8");
  const actual = Buffer.from(match[1], "utf8");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
