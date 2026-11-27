# Nirapod Care — original-source migration

This is a fresh Next.js project for **source-first homepage parity**, not a redesign. It is not an official Webflow export. It imports the original published HTML from the user's own site, keeps the original class names, Webflow data attributes, script ordering, inline scripts and external stylesheets, and returns the complete HTML via the Next.js root route. There is no iframe and no React recreation. Original hosted images, fonts, CSS and JS remain referenced; this is not an offline or independent asset export. No changes are made to Webflow.

## Windows / VS Code

Extract and open `nirapod-care-source` (the folder containing `package.json`). In the terminal:

```powershell
npm.cmd install
npm.cmd run import:webflow
npm.cmd run dev
```

Open http://localhost:3000. Do not proceed if import fails. The original website is https://nirapod-232959.webflow.io/ . The local site serves a saved snapshot; it does not fetch the homepage for each request.

If the automated download fails, open the published homepage in Chrome, press Ctrl+U (View Page Source), then Ctrl+S and save the raw source as `nirapod-original.html` into the project folder. Alternatively run `curl.exe -L "https://nirapod-232959.webflow.io/" -o nirapod-original.html` in the project folder. Then run:

```powershell
npm.cmd run import:webflow -- nirapod-original.html
npm.cmd run dev
```

The importer rejects pages that do not appear to contain the published Webflow markup and the care journey. `snapshot/original.html` is the untouched downloaded HTML, `snapshot/index.html` is the served HTML with relative asset and navigation URL adjustments, `snapshot/import-report.json` lists dependencies. Do not copy credentials or authenticated Designer HTML into the project.

## Compare before refactoring

At identical browser zoom and viewport sizes compare navbar, hero entrance, four service cards, image marquee, orbit, care journey (forward and reverse with all phone transitions), app CTA, FAQ and footer. Check mobile/tablet and hard refresh. Open DevTools Network/Console to identify missing assets and domain-bound scripts. Verify real links and form behavior before publishing. Some Webflow runtime functions may depend on the original host; preserve exact source first and address actual failures individually. No claims of exact pixel parity until comparison. Only the homepage is included; other pages and backend integrations need separate migration. Review third-party script behavior and any demo personal data before deployment. For an independent deployment, localize licensed CSS/JS/fonts/images after visual parity and then convert sections to React components one at a time.

Do not replace the previous project without a backup. Do not commit, push or deploy until approved.
