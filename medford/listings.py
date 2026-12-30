"""Spike: RentCast sale and rental listings for Medford, joined to the assessor table by address.

A whole-city pull is two requests: one for sale listings and one for long-term rentals, each
`city=Medford&state=MA&status=Active&limit=500`. RentCast bills per successful request whatever its
size, the Developer plan has 50 a month, and it charges for more instead of refusing them. So the cap
is kept here, in a ledger file, and every request sent is counted before it leaves.

    python3 medford/listings.py            # plan: what a fetch would send and what the ledger holds. Sends nothing
    python3 medford/listings.py fetch      # at most two requests, and only when the ledger allows
    python3 medford/listings.py match      # offline: join the newest saved pull to data/medford/assessor.csv

The key is read from RENTCAST_API_KEY in the environment or in .env at the repository root. It is
never printed or written. Responses and the ledger stay under sources/medford/rentcast/, which git
ignores: nothing here adds RentCast data to the repository or to the site.

Listings are third-party advertisements, not records. An address match says the listing names that
address; it does not say which building or unit is offered.
"""
import argparse
import csv
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "sources/medford/rentcast"
ASSESSOR = ROOT / "data/medford/assessor.csv"
API = "https://api.rentcast.io/v1"
KINDS = {"sale": "/listings/sale", "rental": "/listings/rental/long-term"}
PAGE = 500  # the API's largest page
PLAN_REQUESTS = 50  # Developer plan, requests a month
CAP = 6  # this script's own monthly cap: two whole-city pulls and two spare
MIN_DAYS = 7  # a kind is not pulled again sooner than this

# What is kept of a listing. Agent, office and builder contacts and the price history are left out.
KEEP = ("id", "formattedAddress", "addressLine1", "addressLine2", "city", "state", "zipCode", "latitude",
        "longitude", "propertyType", "bedrooms", "bathrooms", "squareFootage", "yearBuilt", "status", "price",
        "listingType", "listedDate", "removedDate", "lastSeenDate", "daysOnMarket", "mlsName", "mlsNumber")

SUFFIX = {
    "AVENUE": "AV", "AVE": "AV", "STREET": "ST", "ROAD": "RD", "DRIVE": "DR", "LANE": "LN", "COURT": "CT",
    "PLACE": "PL", "TERRACE": "TER", "TERR": "TER", "CIRCLE": "CIR", "PARKWAY": "PY", "PKWY": "PY", "PKY": "PY",
    "HIGHWAY": "HWY", "BOULEVARD": "BLVD", "SQUARE": "SQ", "PARK": "PK", "WAY": "WY", "LANDING": "LNDG",
    "VALLEY": "VLLY", "VLY": "VLLY", "HEIGHTS": "HTS", "EXTENSION": "EXT", "PATH": "PA",
    "1ST": "FIRST", "2ND": "SECOND", "3RD": "THIRD", "4TH": "FOURTH", "5TH": "FIFTH", "6TH": "SIXTH",
    "7TH": "SEVENTH", "8TH": "EIGHTH", "9TH": "NINTH", "10TH": "TENTH",
    "NORTH": "N", "SOUTH": "S", "EAST": "E", "WEST": "W", "MOUNT": "MT", "SAINT": "ST",
}
UNIT = re.compile(r"\s*(?:#|\b(?:APT|UNIT|STE|SUITE|FL|FLOOR)\b\.?)\s*(\S*).*$")


def street_key(text):
    """('12', 'MYSTIC VLLY PY') for '12-14 Mystic Valley Pkwy, Apt 3'. The number is the first of a range."""
    text = UNIT.sub("", re.sub(r"[.,]", " ", str(text).upper())).strip()
    found = re.match(r"(\d+)\w*(?:\s*-\s*\d+\w*)?\s+(.+)$", text)
    if not found:
        return None
    words = [SUFFIX.get(word, word) for word in found.group(2).split()]
    return found.group(1), " ".join(words)


def unit_of(listing):
    """The unit a listing names, from addressLine2 or the tail of addressLine1, without its label."""
    for text in (listing.get("addressLine2") or "", listing.get("addressLine1") or ""):
        found = UNIT.search(text.upper())
        if found and found.group(1):
            return found.group(1)
    return ""


def assessor_index(path=ASSESSOR):
    """street_key -> assessor rows. A condominium building has one row a unit at the same key."""
    index = {}
    with open(path, newline="") as handle:
        for row in csv.DictReader(handle):
            key = street_key(row["site_addr"])
            if key:
                index.setdefault(key, []).append(row)
    return index


def match(listings, index):
    """Each kept listing with the parcels (loc_id) its street address names. No match is kept as none."""
    out = []
    for listing in listings:
        kept = {field: listing.get(field) for field in KEEP}
        key = street_key(listing.get("addressLine1") or listing.get("formattedAddress") or "")
        rows = index.get(key, []) if key else []
        kept["loc_ids"] = sorted({row["loc_id"] for row in rows})
        kept["unit"] = unit_of(listing)
        kept["assessor_rows"] = len(rows)
        kept["match"] = "none" if not rows else "one parcel" if len(kept["loc_ids"]) == 1 else "several parcels"
        out.append(kept)
    return out


class Ledger:
    """Every request this script has sent, by calendar month. RentCast's own count is the real one."""

    def __init__(self, path=None, cap=CAP):
        self.path = Path(path or STORE / "ledger.json")
        self.cap = cap
        self.rows = json.loads(self.path.read_text()) if self.path.exists() else []

    def sent(self, month):
        return sum(1 for row in self.rows if row["at"].startswith(month))

    def left(self, now):
        return max(0, self.cap - self.sent(now.strftime("%Y-%m")))

    def take(self, now, what):
        """Count a request before it is sent. Raises when the month's cap is reached."""
        if not self.left(now):
            raise SystemExit(f"Stopped: {self.cap} requests already sent in {now:%Y-%m}, this script's cap. Nothing sent.")
        self.rows.append({"at": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "what": what})
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(json.dumps(self.rows, indent=1) + "\n")


def api_key(env=os.environ, dotenv=ROOT / ".env"):
    if env.get("RENTCAST_API_KEY"):
        return env["RENTCAST_API_KEY"].strip()
    if dotenv.exists():
        for line in dotenv.read_text().splitlines():
            name, _, value = line.partition("=")
            if name.strip().removeprefix("export ").strip() == "RENTCAST_API_KEY":
                return value.strip().strip("'\"")
    return ""


def url_for(kind, offset=0):
    query = {"city": "Medford", "state": "MA", "status": "Active", "limit": PAGE, "offset": offset}
    if not offset:
        query["includeTotalCount"] = "true"
    return API + KINDS[kind] + "?" + urllib.parse.urlencode(query)


def pulls(store=STORE):
    """Saved pulls, newest last: (date, kind, path)."""
    return sorted((path.parent.name, path.stem, path) for path in Path(store).glob("*/*.json")
                  if path.stem in KINDS and re.fullmatch(r"\d{4}-\d{2}-\d{2}", path.parent.name))


def due(kind, now, store=STORE, min_days=MIN_DAYS):
    """Days to wait before this kind may be pulled again, 0 when it is due."""
    dates = [date for date, saved, _ in pulls(store) if saved == kind]
    if not dates:
        return 0
    age = (now.date() - dt.date.fromisoformat(dates[-1])).days
    return max(0, min_days - age)


def send(url, key):
    request = urllib.request.Request(url, headers={"X-Api-Key": key, "Accept": "application/json",
                                                   "User-Agent": "listings-spike/0.1"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response), response.headers.get("X-Total-Count")


def fetch(kinds, now, key, ledger, store=STORE, sender=send, again=False, pages=1, say=print):
    """Pull each kind once. Pages after the first are sent only when asked for with `pages`."""
    for kind in kinds:
        wait = 0 if again else due(kind, now, store)
        if wait:
            say(f"{kind}: pulled less than {MIN_DAYS} days ago; due in {wait} days. Nothing sent. (--again overrides)")
            continue
        rows, total, offset = [], None, 0
        for page in range(pages):
            ledger.take(now, f"{kind} offset {offset}")
            try:
                body, count = sender(url_for(kind, offset), key)
            except urllib.error.HTTPError as error:
                raise SystemExit(f"{kind}: HTTP {error.code} from RentCast. Stopped; the request is counted in the ledger.")
            total = int(count) if count and total is None else total
            rows += body
            offset += PAGE
            if len(body) < PAGE:
                break
        out = Path(store) / now.strftime("%Y-%m-%d") / f"{kind}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"retrieved": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "kind": kind,
                                   "total": total, "listings": rows}) + "\n")
        say(f"{kind}: {len(rows)} listings saved to {out.relative_to(ROOT) if out.is_relative_to(ROOT) else out}"
            + (f"; RentCast counts {total}" if total is not None else ""))
        if total is not None and total > len(rows):
            more = -(-(total - len(rows)) // PAGE)
            say(f"{kind}: {total - len(rows)} more exist. Reading them takes {more} more request(s): --pages {pages + more} --again")
    return ledger


def report(store=STORE, say=print):
    """Join the newest pull of each kind to the assessor table and say how well addresses match."""
    newest = {}
    for date, kind, path in pulls(store):
        newest[kind] = path
    if not newest:
        raise SystemExit("No saved pull. Run: python3 medford/listings.py fetch")
    index = assessor_index()
    for kind, path in sorted(newest.items()):
        saved = json.loads(path.read_text())
        rows = match(saved["listings"], index)
        counts = {}
        for row in rows:
            counts[row["match"]] = counts.get(row["match"], 0) + 1
        located = sum(1 for row in rows if row["latitude"] is not None and row["longitude"] is not None)
        say(f"{kind} ({path.parent.name}): {len(rows)} listings, {located} with a point; address match: "
            + ", ".join(f"{count} {name}" for name, count in sorted(counts.items())))
        for row in [row for row in rows if row["match"] == "none"][:15]:
            say(f"  no match: {row['formattedAddress']}")
        out = path.with_name(f"{kind}-matched.json")
        out.write_text(json.dumps({"retrieved": saved["retrieved"], "kind": kind, "listings": rows}, indent=1) + "\n")
        say(f"  wrote {out.relative_to(ROOT) if out.is_relative_to(ROOT) else out}")


def plan(now, ledger, store=STORE, say=print):
    month = now.strftime("%Y-%m")
    say(f"Ledger {month}: {ledger.sent(month)} sent by this script, cap {ledger.cap}, RentCast plan {PLAN_REQUESTS}.")
    say(f"Key: {'found' if api_key() else 'not found (set RENTCAST_API_KEY in .env)'}")
    for kind in KINDS:
        wait = due(kind, now, store)
        say(f"{kind}: {'would send 1 request' if not wait else f'not due for {wait} days, would send nothing'}: GET {url_for(kind)}")
    say("Nothing sent. `fetch` sends.")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("command", nargs="?", default="plan", choices=("plan", "fetch", "match"))
    parser.add_argument("--kind", choices=tuple(KINDS), action="append", help="sale, rental or both (default both)")
    parser.add_argument("--again", action="store_true", help=f"pull even if the last pull is under {MIN_DAYS} days old")
    parser.add_argument("--pages", type=int, default=1, choices=range(1, 5), help="pages of 500 to read, one request each")
    args = parser.parse_args(argv)
    now = dt.datetime.now(dt.timezone.utc)
    if args.command == "match":
        return report()
    ledger = Ledger()
    if args.command == "plan":
        return plan(now, ledger)
    key = api_key()
    if not key:
        raise SystemExit("No RENTCAST_API_KEY in the environment or .env. Nothing sent.")
    fetch(args.kind or list(KINDS), now, key, ledger, again=args.again, pages=args.pages)
    print(f"Ledger {now:%Y-%m}: {ledger.sent(now.strftime('%Y-%m'))} of {ledger.cap} sent.")


if __name__ == "__main__":
    sys.exit(main())
