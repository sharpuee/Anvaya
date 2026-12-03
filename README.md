# Anvaya — website

Architecture and delivery for SAP® S/4HANA®.

A static, dependency-free marketing site: `index.html`, `app.js` (ECC countdown, path finder, upgradeability quiz) and `favicon.svg`. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy

Any static host works. Recommended:

- **Cloudflare Pages** — Create project → Connect to Git → pick this repo → framework preset "None", build command empty, output directory `/`.
- **Vercel** — Add New Project → import this repo → framework "Other" → Deploy.
- **GitHub Pages** — Settings → Pages → Deploy from branch `main`, folder `/ (root)`.

Then point your domain (for example anvayacore.com) at the host from its custom-domain settings.

## Before going live

- **Contact form:** create a free form at formspree.io and replace `YOUR_FORM_ID` in the `<form action>` in `index.html` (or swap in a HubSpot form embed).
- **Placeholders:** search `index.html` for `[` and fill in founder name, photo, addresses, phone, email, India city, company type (Inc./LLC), government registrations (UEI, CAGE, NAICS), case studies and certifications — or remove sections you are not ready to show.
- **Insights links** currently point to `#insights`; replace them once articles are published.

SAP, S/4HANA, SAP BTP, Joule and other SAP products are trademarks or registered trademarks of SAP SE. Anvaya is an independent company.
