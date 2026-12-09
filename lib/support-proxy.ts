const BACKEND =
  process.env.SUPPORT_API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "https://api.teamshastra.com";

/** Client IP as seen by this Next edge/node — never trust a body field. */
function visitorIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cf = request.headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  return null;
}

export async function proxySupport(
  path: string,
  request: Request,
  method: string
): Promise<Response> {
  const url = new URL(request.url);
  const target = `${BACKEND.replace(/\/$/, "")}/api/v1/support${path}${url.search}`;
  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const session = request.headers.get("x-visitor-session");
  if (session) headers.set("x-visitor-session", session);

  const ip = visitorIp(request);
  if (ip) {
    headers.set("x-forwarded-for", ip);
    headers.set("x-real-ip", ip);
  }
  const ua = request.headers.get("user-agent");
  if (ua) headers.set("user-agent", ua);

  const init: RequestInit = { method, headers };
  if (method !== "GET" && method !== "HEAD") {
    init.body = await request.text();
  }

  try {
    const resp = await fetch(target, init);
    // 204 / empty bodies must not be forced to application/json with "".
    if (resp.status === 204 || resp.status === 205) {
      return new Response(null, { status: resp.status });
    }
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: {
        "content-type": resp.headers.get("content-type") ?? "application/json"
      }
    });
  } catch {
    return new Response(JSON.stringify({ detail: "Support is temporarily unavailable." }), {
      status: 502,
      headers: { "content-type": "application/json" }
    });
  }
}
