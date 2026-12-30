// Make the Walk's listings copy from a pull already saved by medford/listings.py. Sends nothing.
//
//   node deploy/listings-seed.mjs
//
// Reads the newest sources/medford/rentcast/<date>/sale.json and rental.json and writes
// sources/medford/rentcast/snapshot.json (git ignores sources/medford/). The Walk reads that file when
// it is served from this machine. To load the same copy into the site without spending a request:
//
//   npx wrangler kv key put snapshot --path sources/medford/rentcast/snapshot.json --binding LISTINGS --remote --config deploy/wrangler.jsonc
//
// (after the first deploy has created the LISTINGS namespace)
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { snapshot } from "../medford/walk/src/listings.mjs";

const store = resolve(dirname(fileURLToPath(import.meta.url)), "../sources/medford/rentcast");
const days = existsSync(store) ? readdirSync(store).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && existsSync(resolve(store, d, "sale.json")) && existsSync(resolve(store, d, "rental.json"))).sort() : [];
if (!days.length) {
  console.error("No saved pull. Run: python3 medford/listings.py fetch");
  process.exit(1);
}
const read = kind => JSON.parse(readFileSync(resolve(store, days.at(-1), kind + ".json"), "utf8"));
const sale = read("sale"), rental = read("rental");
const copy = snapshot({ sale: sale.listings, rental: rental.listings, retrieved: sale.retrieved, totals: { sale: sale.total, rental: rental.total } });
writeFileSync(resolve(store, "snapshot.json"), JSON.stringify(copy) + "\n");
console.log(`Pull of ${days.at(-1)}: kept ${copy.counts.sale} for sale and ${copy.counts.rental} for rent, left out ${copy.counts.left_out}. Wrote sources/medford/rentcast/snapshot.json (${Math.round(JSON.stringify(copy).length / 1024)} KB).`);
