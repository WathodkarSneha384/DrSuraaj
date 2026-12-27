<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Google Analytics & Google Ads tracking — DO NOT REMOVE

- `components/GoogleTags.tsx` loads Google Analytics 4 (`G-8TP7BRBYV5`) and Google Tag Manager (`GTM-NM5GR84D`) on every page through `<GoogleTagsHead />` in `app/layout.tsx`.
- Never remove, replace, "simplify" or move these tags, and never swap them for a different snippet. Doing so once stopped all Analytics data and Google Ads conversions.
- `scripts/check-tags.mjs` runs in `npm run build` (also Vercel's build command) and fails the build if the tags are missing. Do not remove or bypass it.
- To add another Google tag (for example an `AW-` Google Ads ID), add it inside `components/GoogleTags.tsx` alongside the existing ones.
