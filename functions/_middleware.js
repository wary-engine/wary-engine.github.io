const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

const HTML_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
  "font-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join("; ");

function classifyClient(ua) {
  if (!ua) return "other";
  const s = ua.toLowerCase();
  if (/claude|anthropic|openai|chatgpt|gptbot|perplexity|cursor|codex|antigravity|windsurf|cline|aider|mcp|gemini|googleagent/.test(s)) {
    return "agent";
  }
  if (/curl\/|wget\/|python-|httpx|aiohttp|go-http|node-fetch|undici|powershell|invoke-webrequest/.test(s)) {
    return "cli";
  }
  if (/googlebot|bingbot|duckduckbot|applebot|slurp|yandex|baiduspider|facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|bot\b|spider|crawl/.test(s)) {
    return "crawler";
  }
  if (/mozilla\/|chrome\/|safari\/|firefox\/|edg\//.test(s)) {
    return "browser";
  }
  return "other";
}

function extractRefererHost(rawReferer, currentHost) {
  if (!rawReferer) return "direct";
  try {
    const host = new URL(rawReferer).hostname.toLowerCase();
    if (!host) return "direct";
    if (host === currentHost || host === "waryengine.com" || host === "www.waryengine.com") {
      return "internal";
    }
    return host.slice(0, 96);
  } catch {
    return "other";
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const lowerPath = (url.pathname || "/").toLowerCase();
  if (
    lowerPath === "/readme.md" ||
    lowerPath === "/brand" ||
    lowerPath === "/brand.html" ||
    lowerPath.startsWith("/brand/")
  ) {
    const headers = {
      "Content-Type": "text/html; charset=utf-8",
      ...SECURITY_HEADERS,
      "Content-Security-Policy": HTML_CSP,
    };
    if (env && env.ASSETS) {
      const notFound = await env.ASSETS.fetch(new URL("/404.html", request.url));
      return new Response(notFound.body, { status: 404, statusText: "Not Found", headers });
    }
    return new Response("Not Found", { status: 404, statusText: "Not Found", headers });
  }
  const response = await context.next();

  // Log GET/HEAD requests to Workers Analytics Engine (zero cookies, zero IP/PII).
  if ((request.method === "GET" || request.method === "HEAD") && url.pathname !== "/_e" && env && env.ANALYTICS) {
    try {
      const path = (url.pathname || "/").slice(0, 96);
      const refererHost = extractRefererHost(request.headers.get("Referer"), url.hostname.toLowerCase());
      const clientClass = classifyClient(request.headers.get("User-Agent"));
      const country = (request.cf && request.cf.country) || request.headers.get("CF-IPCountry") || "XX";
      env.ANALYTICS.writeDataPoint({
        indexes: [path],
        blobs: ["pageview", path, refererHost, clientClass, country, String(response.status), request.method],
        doubles: [1],
      });
    } catch {
      // Fail open: never break page delivery if analytics binding is unavailable.
    }
  }

  const isNullBody =
    response.status === 101 ||
    response.status === 204 ||
    response.status === 205 ||
    response.status === 304;

  const out = new Response(isNullBody ? null : response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });

  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    if (!out.headers.has(k)) {
      out.headers.set(k, v);
    }
  }

  const contentType = out.headers.get("Content-Type") || "";
  if (contentType.includes("text/html") && !out.headers.has("Content-Security-Policy")) {
    out.headers.set("Content-Security-Policy", HTML_CSP);
  }

  return out;
}
