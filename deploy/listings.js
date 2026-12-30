// RentCast listings for the openmedford.org Worker: the weekly pull and the route that serves its copy.
//
// RentCast bills each successful request, allows 50 a month on the Developer plan and charges for more
// instead of refusing them, so the cap is kept here. Every request is written to a ledger in KV before
// it is sent. A pull is two requests (sale, rental) and is refused within six days of the last one or
// when the calendar month already holds the cap (medford/walk/src/listings.mjs: CAP_PER_MONTH,
// MIN_GAP_MS). Nothing a visitor does can cause a request: the only caller is the cron.
//
// KV namespace LISTINGS: "snapshot" is the trimmed copy served to the Walk, "ledger" the request times.
// A failed or empty pull leaves the last good copy in place.

import { mayPull, mayRequest, pull, record } from "../medford/walk/src/listings.mjs";

const headers = { "content-type": "application/json; charset=utf-8", vary: "sec-fetch-site" };
const reply = (body, status, more = {}) => new Response(JSON.stringify(body), { status, headers: { ...headers, "cache-control": "no-store", ...more } });

/** Ask RentCast for the whole city if the ledger allows. Returns {ok, counts} or {ok: false, reason}. */
export async function refresh(env, now, fetcher = fetch) {
  if (!env.LISTINGS || !env.RENTCAST_API_KEY) return { ok: false, reason: "not configured" };
  let ledger = (await env.LISTINGS.get("ledger", "json")) || [];
  const may = mayPull(ledger, now);
  if (!may.ok) return may;
  const take = async () => {
    if (!mayRequest(ledger, now).ok) return false;
    ledger = record(ledger, now);
    await env.LISTINGS.put("ledger", JSON.stringify(ledger));
    return true;
  };
  const send = async url => {
    const res = await fetcher(url, { headers: { "X-Api-Key": env.RENTCAST_API_KEY, accept: "application/json" } });
    if (!res.ok) return { ok: false, status: res.status };
    const count = res.headers.get("x-total-count");
    return { ok: true, status: res.status, rows: await res.json(), total: count == null ? undefined : Number(count) };
  };
  const result = await pull({ send, take, now });
  if (!result.ok) return result;
  const { counts } = result.snapshot;
  if (!counts.sale && !counts.rental) return { ok: false, reason: "RentCast returned no Medford listings" };
  await env.LISTINGS.put("snapshot", JSON.stringify(result.snapshot));
  return { ok: true, counts, requests: ledger.length };
}

/** GET /api/listings: the saved copy, for this site's own pages. */
export async function listings(request, env) {
  // The copy is for the Walk. A request another site's page makes, or a bare visit to the address, is refused.
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return reply({ error: "This copy is for openmedford.org's own pages. Listings come from rentcast.io." }, 403);
  const body = env.LISTINGS ? await env.LISTINGS.get("snapshot") : null;
  if (!body) return reply({ error: "no saved listings yet" }, 503);
  return new Response(request.method === "HEAD" ? null : body, { headers: { ...headers, "cache-control": "public, max-age=3600" } });
}
