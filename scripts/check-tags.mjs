// Build guard: stops the build (and the Vercel deploy) if Google Analytics /
// Google Tag Manager tracking has been removed or broken.
//   node scripts/check-tags.mjs          -> checks the source code
//   node scripts/check-tags.mjs --built  -> checks the exported HTML in out/
// DO NOT REMOVE this check from package.json or vercel.json.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const GA = "G-8TP7BRBYV5";
const GTM = "GTM-NM5GR84D";
const fail = (msg) => {
  console.error(`\n✖ Google tag check failed: ${msg}\n  Analytics and Google Ads conversions would stop working.\n  Restore components/GoogleTags.tsx and its use in app/layout.tsx.\n`);
  process.exit(1);
};

if (process.argv.includes("--built")) {
  const files = [];
  const walk = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === "index.html") files.push(p);
  });
  if (!existsSync("out")) fail("out/ folder not found after build");
  walk("out");
  if (!files.length) fail("no pages found in out/");
  for (const f of files) {
    const html = readFileSync(f, "utf8");
    if (!html.includes(`gtag/js?id=${GA}`) || !html.includes(`gtag('config', '${GA}')`)) fail(`${f} is missing Google Analytics ${GA}`);
    if (!html.includes("gtm.start") || !html.includes(GTM)) fail(`${f} is missing Google Tag Manager ${GTM}`);
  }
  console.log(`✔ Google tags present on all ${files.length} pages (${GA}, ${GTM})`);
} else {
  const tags = readFileSync("components/GoogleTags.tsx", "utf8");
  const layout = readFileSync("app/layout.tsx", "utf8");
  if (!tags.includes(`"${GA}"`)) fail(`components/GoogleTags.tsx no longer has ${GA}`);
  if (!tags.includes(`"${GTM}"`)) fail(`components/GoogleTags.tsx no longer has ${GTM}`);
  if (!tags.includes("gtag('config'") || !tags.includes("gtm.start")) fail("the tag start code was changed");
  if (!layout.includes("<GoogleTagsHead />")) fail("app/layout.tsx no longer renders <GoogleTagsHead />");
  console.log(`✔ Google tags found in source (${GA}, ${GTM})`);
}
