// Medford's kerbside collection calendar, pure: which collection a date brings, and the day a street has.
//
// Records
//   calendar  City of Medford, "Waste and Recycling Services, July 2026 - June 2027" (the booklet's
//             "Medford Collection Schedule" page and its text), read 2026-12-28:
//             https://resources.finalsite.net/images/v1781539455/medfordmaorg/dxpxe1yoyz6en6sdnaua/2026-27_MedfordWasteBooklet_pages.pdf
//             Trash weekly; recycling every other week, on the Blue or the Green week by the cart's lid;
//             yard and leaves on the opposite week, 1 July to 18 December 2026 and 29 March to 30 June 2027;
//             a delay holiday on a collection day moves that day's and every later collection of the week
//             one day on. The booklet covers 1 July 2026 to 30 June 2027; outside it nothing is known here.
//   streets   City of Medford, "Recycling - by street", list F only
//             (https://www.medfordma.org/for-residents/recycling/street-lists), from the owner's saved copy of
//             the page of 2026-12-28. The list is an image the City dated 17 July 2013. First read from the
//             Internet Archive's copy of 2023-02-17, then all 25 rows checked against the saved page: no
//             difference. A SAMPLE: one list of sixteen. Rows the
//             City splits by house number or by stretch (Fellsway, Forest St, Fulton St, Fulton Spring Rd) are
//             left out. A street not listed here has no day in this file.
//   compost   Garbage to Garden, the City's compost hauler, read 2026-12-28: collection is weekly "on your regular
//             trash day", Monday to Friday (https://garbagetogarden.org/), in a 12 gallon bin with a latching lid
//             (https://medfordcomposts.com/faq/), for households that opted in; its "Medford Curbside Composting
//             2026 Holiday Delay Schedule" (https://garbagetogarden.org/img/calendar/Medford-2026-Calendar.jpg)
//             gives the same delays as the booklet for July to December 2026. So compost follows the trash day
//             here. No record says which households opted in.
// The booklet does not say what hour a truck reaches a street, so no hour is used.

const day = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);

export const COVERS = [day(2026, 7, 1), day(2027, 6, 30)];
// The yellow days on the calendar. 4 July 2026 is a Saturday and delays nothing.
const HOLIDAYS = [day(2026, 9, 7), day(2026, 11, 26), day(2026, 12, 25), day(2027, 1, 1), day(2027, 5, 31)];
const GREEN_MONDAY = day(2026, 7, 6); // a Green recycling week starts here; the weeks alternate
const YARD = [[day(2026, 7, 1), day(2026, 12, 18)], [day(2027, 3, 29), day(2027, 6, 30)]];
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

/** A calendar date as a day number. Takes "YYYY-MM-DD", or a Date read as the date it is in Medford. */
export function dayNumber(when) {
  if (typeof when === "string") {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(when);
    return m ? day(+m[1], +m[2], +m[3]) : null;
  }
  const p = new Intl.DateTimeFormat("en-CA", {timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit"}).format(when);
  return dayNumber(p);
}

/**
 * What the calendar says of day `n`, or null outside the booklet.
 * {weekday, week, yard, holiday}: `weekday` is the usual collection day served that date (0 Monday to
 * 4 Friday; a Saturday serves Friday's streets in a delayed week) or null when nothing is collected;
 * `week` is "blue" or "green"; `yard` whether yard and leaves are in season.
 */
export function service(n) {
  if (!Number.isInteger(n) || n < COVERS[0] || n > COVERS[1]) return null;
  const dow = (n + 3) % 7, monday = n - dow; // 0 Monday ... 6 Sunday
  const held = HOLIDAYS.find(h => h >= monday && h <= monday + 4);
  const hd = held === undefined ? 9 : held - monday;
  const weekday = dow === 6 || dow === hd ? null : dow < hd ? (dow <= 4 ? dow : null) : dow - 1;
  return {
    weekday, week: ((monday - GREEN_MONDAY) / 7) % 2 === 0 ? "green" : "blue",
    yard: YARD.some(([a, b]) => n >= a && n <= b), holiday: dow === hd,
  };
}

// List F: B or G for the lid, then the day (M, T, W, TH, F).
const LIST = {
  "fairfield street": "GTH", "fairmont street": "GTH", "farragut avenue": "GM", "fairview road": "GT", "fells avenue": "GT",
  "fells terrace": "GT", "fellsview avenue": "BT", "fellsway west": "GT", "fern road": "GT", "fifth street": "BM",
  "first street": "BM", "fleming street": "GF", "florence avenue": "GT", "florence street": "GF", "foss street": "BT",
  "foster court": "BM", "fountain court": "BT", "fountain street": "BT", "fountain terrace": "BT", "fourth street": "BM",
  "franklin avenue": "GW", "franklin street": "GM", "frederick avenue": "GF", "frye road": "GT", "fulbright street": "BF",
};
const SHORT = {st: "street", ave: "avenue", av: "avenue", rd: "road", ct: "court", ter: "terrace", terr: "terrace"};
const plain = name => String(name || "").toLowerCase().replace(/[.,]/g, "").trim().split(/\s+/).map(w => SHORT[w] || w).join(" ");
export const LISTED = Object.keys(LIST).length;

/** The listed day of a street by its name: {weekday (0 Monday to 4 Friday), lid ("blue" or "green"), code}, or null. */
export function streetDay(name) {
  const code = LIST[plain(name)];
  return code ? {weekday: ["M", "T", "W", "TH", "F"].indexOf(code.slice(1)), lid: code[0] === "B" ? "blue" : "green", code} : null;
}

/**
 * What stands at the kerb of a listed street on day `n`: {trash, recycling, yard, compost, lid}, each stream
 * true when it is collected that day (compost only from the households that opted in). Null when the street is not listed or the booklet does not cover the day.
 */
export function collection(name, n) {
  const st = streetDay(name), s = service(n);
  if (!st || !s) return null;
  const today = s.weekday === st.weekday;
  return {trash: today, recycling: today && s.week === st.lid, yard: today && s.yard && s.week !== st.lid, compost: today, lid: st.lid};
}
