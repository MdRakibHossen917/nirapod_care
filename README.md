# Nirapod Care

Nirapod Care is a caregiver-services homepage migrated from the approved [published Webflow design](https://nirapod-232959.webflow.io/). Next.js serves the saved HTML through its Node.js route handler. The homepage includes service cards, the Why Nirapod image marquee, the app ecosystem, a four-step care journey, app download links, and an FAQ. Responsive styling and animations use the original CSS and JavaScript, including Webflow interactions, GSAP, jQuery, and Lenis. Web Font Loader serves Hanken Grotesk from this project.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. On Windows, use `npm.cmd` in place of `npm` if PowerShell blocks npm scripts.

## Run the production build

```powershell
npm ci
npm run build
npm run start
```

Run the Node.js server from the project root with the build output, `snapshot/index.html`, and `public/` present. The server reads the saved homepage locally at request time. The browser still fetches the stylesheet, runtime bundles, and media identified as remote in [ASSET-MAP.md](ASSET-MAP.md).

## Source and assets

- `snapshot/original.html` preserves the approved published HTML.
- `snapshot/index.html` is the served HTML. Its localized paths are applied by the importer, with original script positions and animation code preserved.
- `snapshot/import-report.json` lists the dependencies captured by the source importer. [ASSET-MAP.md](ASSET-MAP.md) includes CSS backgrounds, font subsets, responsive image variants, and conditional runtime services.
- `public/assets/css/` contains local Lenis and Hanken Grotesk stylesheets.
- `public/assets/js/` contains local GSAP and its plugins, Lenis, jQuery, Web Font Loader, and accompanying notices.
- `public/assets/fonts/` contains Hanken Grotesk WOFF2 subsets and their license.
- `public/assets/logo/`, `hero/`, `services/`, `why-nirapod/`, `ecosystem/`, `care-journey/`, `icons/`, and `backgrounds/` reserve the structure for approved media.

To regenerate the served snapshot from the saved reference, run:

```powershell
npm run import:webflow -- snapshot/original.html
```

To refresh the source intentionally, run `npm run import:webflow` (live published homepage) or pass the path to a saved public HTML source. Review any upstream markup, script, or asset URL changes before committing. The importer is designed for the public homepage URL, and other page routes and hosted Webflow services remain outside this migration.

Before moving an external file into the public repository, confirm permission to redistribute the exact asset and review its visible content and metadata for private information. Preserve original pixels and responsive variants. Use an authorized Webflow code export or obtain permission for the exact generated stylesheet and runtime chunks. Verify desktop, tablet, mobile, hard refresh, and the care journey in both directions after replacing resources.
