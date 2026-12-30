// The openmedford.org Worker. It serves the static site from the ASSETS binding and answers one route:
//
// POST /api/contact { name, email, topic, message, website } emails the message to the address in the
//   secret CONTACT_TO, through the send_email binding EMAIL, from contact@openmedford.org, with the
//   writer as Reply-To. Nothing is stored. "website" is a hidden field a person never fills: when it
//   has a value the Worker answers as if it worked and sends nothing.
//
// GET /anything.md renders the committed Markdown file as a page with the site header (deploy/markdown.js).
//   /anything.md?raw returns the file itself as plain text.
//
// GET /api/listings returns this site's saved copy of RentCast's Medford sale and rental listings, for
//   the Walk's "For sale and for rent" panel. The Worker asks RentCast itself once a week (the cron in
//   wrangler.jsonc, two requests) with the secret RENTCAST_API_KEY and keeps the trimmed copy and a
//   request ledger in the KV namespace LISTINGS. A page view never causes a RentCast request. See
//   deploy/listings.js.
//
// Everything else (pages, data, _redirects) is the static assets in deploy/site/, staged by deploy/stage.sh.

import { page } from "./markdown.js";
import { listings, refresh } from "./listings.js";

const FROM = "contact@openmedford.org";
const TOPICS = new Set(["A question", "A correction or a source", "The Walk", "Helping out", "Something else"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ error: "method not allowed" }, 405, { allow: "POST" });
      return contact(request, env);
    }
    if (url.pathname === "/api/listings") {
      if (request.method !== "GET" && request.method !== "HEAD") return json({ error: "method not allowed" }, 405, { allow: "GET, HEAD" });
      return listings(request, env);
    }
    if (url.pathname.toLowerCase().endsWith(".md") && (request.method === "GET" || request.method === "HEAD")) {
      return markdown(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
  // The weekly listings pull. It sends nothing when the ledger says a pull is recent or the month's cap is reached.
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(refresh(env, Date.now()).then(result => console.log("listings", JSON.stringify(result))));
  },
};

async function markdown(request, env, url) {
  const res = await env.ASSETS.fetch(request);
  if (!res.ok) return res;
  if (url.searchParams.has("raw")) {
    const h = new Headers(res.headers);
    h.set("content-type", "text/plain; charset=utf-8");
    return new Response(res.body, { status: res.status, headers: h });
  }
  const html = page(url.pathname, await res.text());
  return new Response(request.method === "HEAD" ? null : html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff",
    },
  });
}

function json(body, status, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

export async function contact(request, env) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ error: "bad request" }, 400);
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: "forbidden" }, 403);
  let b = null;
  try {
    b = await request.json();
  } catch {
    return json({ error: "bad request" }, 400);
  }
  if (!b || typeof b !== "object") return json({ error: "bad request" }, 400);
  const clean = (v, max) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);
  const name = clean(b.name, 120).replace(/[\n<>"]/g, " ");
  const email = clean(b.email, 254).toLowerCase();
  const topic = TOPICS.has(b.topic) ? b.topic : "Something else";
  const message = clean(b.message, 5000);
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) return json({ error: "invalid email" }, 422);
  if (message.length < 10) return json({ error: "message too short" }, 422);
  if (clean(b.website, 200)) return json({ ok: true }, 200);
  if (!env.EMAIL || !env.CONTACT_TO) return json({ error: "contact form not configured" }, 503);
  const at = new Date().toISOString();
  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: { email: FROM, name: "Open Medford contact form" },
      replyTo: name ? { email, name } : email,
      subject: `Open Medford: ${topic} from ${name || email}`,
      text: `From: ${name ? name + " " : ""}<${email}>\nAbout: ${topic}\nSent: ${at}\n\n${message}\n\n-- \nSent from https://openmedford.org/medford/contact/. Reply to this email to answer.`,
    });
  } catch (e) {
    console.log("contact email failed", e?.code, e?.message);
    return json({ error: "could not send" }, 503);
  }
  return json({ ok: true }, 200);
}
