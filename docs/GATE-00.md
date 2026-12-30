# GATE-00 — Privacy, Measurement & Compliance Readiness

Status: **Draft / Pre-Launch Hold** (No legal pages published yet; pending lawyer review and explicit user approval.)

## 1. Current Data Collection Inventory (v1.1)
| Component | Status | Data Collected | Notes |
| :--- | :--- | :--- | :--- |
| HTML Forms | None | None | Do not add forms until purpose notice, privacy link, and consent wording are approved. |
| GTM / GA4 / Meta Pixel | Not installed | None | Must remain off until consent-management rules are finalized. |
| `localStorage` / `IndexedDB` | None | None | Zero browser storage used in v1.1. |
| Netlify Hosting | Active (when deployed) | Server request logs (IP, user agent, timestamps) | Disclose hosting processor in future Privacy Policy. |
| Google Fonts (`Inter`, `IBM Plex Mono`) | External request | Visitor IP / request metadata | Consider self-hosting fonts before commercial launch to remove third-party requests. |

## 2. Asset & License Register
| Asset | Source | License | Commercial Use | Status |
| :--- | :--- | :--- | :--- | :--- |
| `Inter` font | Google Fonts | SIL OFL 1.1 (verify local license copy if self-hosted) | Yes | Remote load |
| `IBM Plex Mono` font | Google Fonts | SIL OFL 1.1 (verify local license copy if self-hosted) | Yes | Remote load |
| `favicon.svg` | Original inline SVG | Project-owned | Yes | Verified |

## 3. Evidence & Claim Classification Policy
- **Self-directed sample:** Mock campaigns, sample landing pages, and simulated funnel audits.
- **Technical demonstration:** Verified functionality tested in a controlled sandbox environment.
- **Real-world project:** Work performed for an actual business, with written permission to disclose.
- **Measured campaign result:** Verified campaign data with documented attribution methodology and outcome.

## 4. Open Pre-Launch Blockers (Requires Approval + Lawyer Review)
- Privacy Policy, Terms of Service, and Cookie Notice tailored to Saudi PDPL and target jurisdictions (EU/UK/US).
- Publisher contact details and business email (`you@mechanictomediabuyer.com`).
- Refund, cancellation, and service-scope terms before selling any diagnostic or digital product.
- Consent-before-tracking layer before enabling GA4, GTM, or Meta Pixel.
