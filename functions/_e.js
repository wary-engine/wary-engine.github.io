const ALLOWED_EVENTS = new Set([
  "copy_prompt",
  "share_prompt",
  "click_github",
  "click_pypi",
  "click_sponsor",
  "click_x",
  "click_install",
  "click_install_md",
  "print_guide",
  "print_page",
]);

function isTrustedSource(request) {
  const origin = request.headers.get("Origin") || request.headers.get("Referer") || "";
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    return host === "waryengine.com" || host === "www.waryengine.com" || host.endsWith(".pages.dev");
  } catch {
    return false;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (env && env.ANALYTICS && isTrustedSource(request)) {
    try {
      const raw = await request.text();
      if (raw && raw.length <= 256) {
        const data = JSON.parse(raw);
        const eventName = typeof data.e === "string" ? data.e.trim() : "";
        const pagePath = typeof data.p === "string" ? data.p.trim().slice(0, 96) : "/";
        if (ALLOWED_EVENTS.has(eventName)) {
          const country = (request.cf && request.cf.country) || request.headers.get("CF-IPCountry") || "XX";
          env.ANALYTICS.writeDataPoint({
            indexes: [eventName],
            blobs: ["event", eventName, pagePath, "", country, "204", "POST"],
            doubles: [1],
          });
        }
      }
    } catch {
      // Fail open on malformed beacons.
    }
  }

  return new Response(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequestGet() {
  return new Response("Not Found", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
