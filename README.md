# Mechanic to Media Buyer (`mechanictomediabuyer.com`) — v1.1

Static informational website built with clean HTML/CSS and an industrial-technical palette (navy, light crisp white, accessible safety orange).

## What Changed in v1.1 (Pre-Launch Audit Remediation)
- **WCAG 2.2 AA Contrast:** Darkened orange text (`#B54400`, 5.54:1 on white / 5.21:1 on `#F6F8FB`) and badge text (`#9F3B00`, 6.22:1 on `#FFF3EB`); kept bright `#E85D04` for borders and dark-navy accents (4.76:1 on `#0F1E36`).
- **Keyboard & Screen-Reader Accessibility:** Added skip-to-content links, `:focus-visible` outlines, `prefers-reduced-motion`, `aria-current="page"`, and external `assets/site.js` handling `aria-controls`, `aria-expanded` sync, and Escape-key menu close.
- **Claims & Consistency:** Aligned homepage competency count to 6 gates (`GATE-00` through `GATE-05`), matched `GATE-00` / `GATE-01` status across Home and Notes, tightened wording on `/audits` and `/about`, and clearly labeled future work as self-directed samples.
- **SEO & Governance:** Added canonical URLs, Open Graph metadata, `favicon.svg`, `robots.txt`, `sitemap.xml`, and `docs/GATE-00.md`.
- **Legal Pages Intentionally Deferred:** No Privacy Policy, Terms, Cookie Notice, forms, or tracking scripts are added yet. Keep legal pages behind lawyer review and explicit approval before collecting data, installing GTM/GA4/Meta Pixel, or selling paid offers.

## Deploy to GitHub (`lefthernia/mechanic-to-media-buyer`) + Netlify
1. Create repository `lefthernia/mechanic-to-media-buyer` on GitHub.
2. Upload all files in this folder (preserving folders) to `main`.
3. Import the repo in Netlify: leave **Build command** blank, set **Publish directory** to `.`.
