// Bundle the Medford Walk: medford/walk/src/app.mjs -> medford/walk/app.js, and stamp its digest into index.html.
// Uses esbuild and three from viewer/node_modules (npm ci --prefix viewer --ignore-scripts).
//   node medford/walk/bundle.mjs          write app.js and index.html
//   node medford/walk/bundle.mjs --check  rebuild in memory and fail if either file differs
import {createRequire} from "node:module";
import {createHash} from "node:crypto";
import {readFileSync, writeFileSync} from "node:fs";
import {dirname, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const viewer = resolve(root, "viewer");
const esbuild = createRequire(resolve(viewer, "package.json"))("esbuild");
const read = f => readFileSync(resolve(root, f), "utf8");
const result = await esbuild.build({
  absWorkingDir: root,
  entryPoints: ["medford/walk/src/app.mjs"],
  bundle: true,
  write: false,
  minify: true,
  format: "iife",
  platform: "browser",
  target: "es2022",
  nodePaths: [resolve(viewer, "node_modules")],
  legalComments: "none",
  // Shared Open Cambridge modules come in from viewer/; keep the licences of the code they carry.
  banner: {js: "/*! Medford Walk. " + [["three.js", "viewer/THREE-LICENSE"], ["earcut", "viewer/EARCUT-LICENSE"],
    ["Boston Drive (sky cloud banks in viewer/lighting.js)", "viewer/BOSTON-DRIVE-LICENSE"]]
    .map(([name, f]) => name + ": " + read(f).trim().replace(/\*\//g, "* /")).join("\n\n") + " */"},
});
const js = result.outputFiles[0].text;
const digest = createHash("sha256").update(js).digest("hex").slice(0, 12);
const page = read("medford/walk/index.html").replace(/app\.js\?v=[^"]+/, "app.js?v=" + digest);
const outputs = {"medford/walk/app.js": js, "medford/walk/index.html": page};
if (process.argv.includes("--check")) {
  const bad = Object.entries(outputs).filter(([f, text]) => {
    try {
      return read(f) !== text;
    } catch {
      return true;
    }
  });
  if (bad.length) {
    console.error("FAIL " + bad.map(b => b[0]).join(", ") + " differ from a rebuild; run node medford/walk/bundle.mjs");
    process.exit(1);
  }
  console.log("medford/walk/app.js matches a rebuild · " + digest);
} else {
  for (const [f, text] of Object.entries(outputs)) writeFileSync(resolve(root, f), text);
  console.log("medford/walk/app.js " + js.length + " bytes · " + digest);
}
