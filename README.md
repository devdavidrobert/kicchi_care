# KICCHI-Care Reform and Reintegration Kisii — Website

Website for **KICCHI-CARE REFORM AND REINTEGRATION KISII** ("KICCHI-Care"), a community-based, non-profit coalition of registered Children Charitable Institutions (CCIs) in Kisii Central, Kisii County, Kenya (Reg. No. `DSD/45/267/02/261519`).

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, React Router, Tailwind CSS v4, Motion (`motion/react`), Lucide icons, self-hosted `@fontsource/fraunces` & `@fontsource/plus-jakarta-sans`
- **Backend API**: Express (`server.ts`) and Vercel Serverless functions (`api/*.ts`) with Zod validation, honeypot bot filtering, sliding-window rate limiting, and Resend/SMTP email dispatch (`src/lib/email.ts`)
- **Static Route Metadata Prerendering**: `scripts/prerender-routes.mjs` runs automatically during `npm run build` to write tailored per-route Open Graph, Twitter Card, canonical URL, and title metadata into `dist/<route>/index.html` for WhatsApp, Facebook, LinkedIn, and search engine crawlers
- **Content**: Typed TypeScript modules in `src/content/`

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure your mail transport credentials (`RESEND_API_KEY` or `SMTP_*`, `MAIL_FROM`, `CONTACT_TO_EMAIL`, `SAFEGUARDING_TO_EMAIL`).
3. Start development server on port 3000:
   ```bash
   npm run dev
   ```
4. Type-check, build, and prerender route metadata:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Editing Content

All editable configuration and copy live in `src/content/`:

- `src/content/siteConfig.ts`: Office address, phone, email (`info@kicchi.org`), CBO registration record, M-Pesa Paybill (`522522`) & KCB Bank transfer details, gift allocations, collaborating statutory/community partners, donor FAQs, core values, and EN/SW translations.
- `src/content/stats.ts`: Verified, non-sensitive coalition figures backed by published directory records and founding histories (never publish resident child counts).
- `src/content/members.ts`: Registered CCI directory (4 member institutions — confirm every profile update with the institution before publishing).
- `src/content/leadership.ts`: Executive Committee biographies, roles, and constitutional objectives.
- `src/content/programmes.ts`: Programme activities and referral/support guidance.
- `src/content/reintegration.ts`: Care reform approach steps, alternative care options, caregiver support, and FAQs.

## Child Safety & Imagery Rules

- **All real documentary photographs and leadership portraits require documented parental/guardian consent (where applicable), child assent, and safeguarding review before publishing.**
- **Strip EXIF metadata** from every image before committing to the repository.
- Any illustrative images used prior to a local documentary shoot must remain clearly labeled `"Illustrative image"`.
- Never publish children's full names, schools, case details, or residential child counts.
- Safeguarding concern submissions (`/api/report`) are never stored in public logs.

## Production & Field Roadmap

- [ ] Complete local consent-cleared half-day photography shoot across Kisii County to replace remaining illustrative scenes.
- [ ] Re-shoot the four Executive Committee portraits under uniform window lighting against a plain neutral wall (`4:5` crop).
- [ ] Review `/privacy` (Kenya Data Protection Act, 2019) with qualified Kenyan legal counsel.
- [ ] Connect live M-Pesa STK Push (Daraja API or Pesapal/IntaSend) and card settlement if instant automated receipts are desired alongside KCB Paybill transfers.
