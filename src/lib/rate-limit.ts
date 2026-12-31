const hits = new Map<string, { count: number; reset: number }>();

export function tooMany(request: Request, action: string, limit: number) {
  const key = `${action}:${request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"}`;
  const now = Date.now();
  let hit = hits.get(key);
  if (!hit || hit.reset < now) hits.set(key, (hit = { count: 0, reset: now + 15 * 60_000 }));
  if (++hit.count <= limit) return null;
  return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
}
