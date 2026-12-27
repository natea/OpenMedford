// The shared MBTA request budget for the Medford Walk (live-vehicles design decision 2). The
// Departures board and the live vehicle poller both ask it before sending, so together they stay
// under the V3 API's limit for clients without a key: 20 requests a minute for each address.
// Pure: no fetch and no timers. Time is passed in, or read from a clock the caller injects.

/** The unauthenticated V3 API limit, requests a minute. */
export const LIMIT_PER_MINUTE = 20;
/** The budget's own cap, below the limit to leave headroom for a request already in flight. */
export const CAP_PER_MINUTE = 18;
export const WINDOW_MS = 60000;
/** Wait after an HTTP 429 that carries no usable x-ratelimit-reset. */
export const BACKOFF_MS = 30000;

/**
 * When to ask again after a 429. `reset` is the x-ratelimit-reset header value, which the V3 API
 * gives as the end of the current limit window in UTC epoch seconds. A value that is missing, not a
 * number, already past, or more than one window ahead (a clock far off) falls back to BACKOFF_MS.
 */
export function resumeAt(now, reset) {
  const at = reset == null || String(reset).trim() === "" ? NaN : Number(reset) * 1000;
  if (!Number.isFinite(at) || at <= now || at - now > WINDOW_MS) return now + BACKOFF_MS;
  return at;
}

/**
 * A request budget. `check(now)` answers {ok: true} or {ok: false, wait, reason}, reason "cap" or
 * "limited", wait the milliseconds until a request may go. `take(now)` checks and, when allowed,
 * counts a request as sent. `limited(now, reset)` records a 429. `sent(now)` is the count in the last
 * window. `now` may be left out only when a clock is injected.
 */
export function createBudget({cap = CAP_PER_MINUTE, windowMs = WINDOW_MS, clock = null} = {}) {
  const times = [];
  let until = -Infinity;
  const at = now => {
    if (now == null) {
      if (!clock) throw Error("No time given and no clock injected");
      now = clock();
    }
    while (times.length && times[0] <= now - windowMs) times.shift();
    return now;
  };
  const check = now => {
    now = at(now);
    if (now < until) return {ok: false, wait: until - now, reason: "limited"};
    if (times.length >= cap) return {ok: false, wait: times[0] + windowMs - now, reason: "cap"};
    return {ok: true, wait: 0};
  };
  return {
    cap, windowMs, check,
    take(now) {
      now = at(now);
      const answer = check(now);
      if (answer.ok) times.push(now);
      return answer;
    },
    limited(now, reset) {
      now = at(now);
      until = Math.max(until, resumeAt(now, reset));
      return until;
    },
    sent(now) {
      at(now);
      return times.length;
    },
    get delayedUntil() {
      return until;
    },
  };
}
