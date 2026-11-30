# Cannon Contracting Website

Production-ready five-page Next.js (App Router, TypeScript, Tailwind CSS, Framer Motion) website for **Cannon Contracting** — plumbing, drainage and excavation across Newcastle, Lake Macquarie and the Hunter Region, NSW.

## Pages

- `/` — Home
- `/about` — About Us
- `/services` — Services (with AEO FAQ)
- `/projects` — Projects & Gallery (with category filters & accessible lightbox)
- `/contact` — Contact / Request a Quote (with validation, honeypot spam protection, and file upload)
- `/privacy-policy` — Privacy Policy

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm start
```

## Environment Variables & Integrations

Copy `.env.example` to `.env.local` and configure:

1. **Email Notifications (`/api/contact`):**
   - `RESEND_API_KEY`: API key from [Resend](https://resend.com).
   - `CONTACT_TO_EMAIL`: Verified Cannon Contracting destination email address.
   - `CONTACT_FROM_EMAIL`: Verified sender address on your domain.
   *(When unset, the form validates submissions and returns a clear status message without pretending an email was sent.)*

2. **Headless CMS (Sanity):**
   - Schemas are located in `sanity/schemas/` (`siteSettings`, `service`, `project`).
   - `project` includes an explicit `isIllustrative` boolean to distinguish capability showcase imagery from verified completed client projects.
   - Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local` to connect live CMS content.

3. **Brand Logo & Project Photography:**
   - Replace `public/brand/cannon-logo.svg` or `src/components/BrandLogo.tsx` with the official client-supplied logo file if desired.
   - Replace illustrative images in `public/images/` or publish verified project photos via Sanity CMS.
