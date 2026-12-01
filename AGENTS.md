# Nirapod Care migration rules
Master: https://nirapod-232959.webflow.io/
Do not redesign. First run source import and local server. Preserve original HTML, CSS, script execution order, data attributes, responsive behavior, images and animation timings. Compare at matching viewport sizes, including forward and reverse care journey and hard refresh. Do not replace the root route with a recreated React page until the user approves visual parity. Report network, domain-bound runtime or asset issues explicitly. Avoid unrelated changes; do not deploy or push without approval.

Move one section at a time into reusable React components and compare each section with the reference before moving on. Check the hero entrance, service cards, marquee, ecosystem orbit and hover states, floating phone, care journey pin and crossfades, and FAQ at matching desktop, tablet, and mobile sizes. Exercise the scroll-driven interactions in both directions, then verify direct navigation and hard refresh.

Keep cleared asset files under `public/assets` and record the source URL and redistribution basis in `ASSET-MAP.md`. Preserve original image bytes and responsive candidates. Reimplement behavior independently where the Webflow source is unavailable for redistribution. Check the candidate in a fresh browser context with Webflow requests blocked and confirm that images, fonts, styles, and interactions work using only the production server. Run a clean install from a fresh clone, TypeScript checks, and the production build before reporting independence.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
