# KICCHI-Care Reform and Reintegration Kisii — Website (Version 1)

Website for **KICCHI-CARE REFORM AND REINTEGRATION KISII** ("KICCHI-Care"), a community-based, non-profit coalition of registered Children Charitable Institutions (CCIs) in Kisii Central, Kisii County, Kenya.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, React Router, Tailwind CSS v4, Motion (`motion/react`), Lucide icons
- **Backend API**: Express (`server.ts`) with Zod validation, honeypot bot filtering, sliding-window rate limiting, and Resend/SMTP email dispatch (`src/lib/email.ts`)
- **Content**: Typed TypeScript modules in `src/content/` (ready to migrate to a headless CMS if needed)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your mail transport credentials (`RESEND_API_KEY` or `SMTP_*`, `MAIL_FROM`, `CONTACT_TO_EMAIL`, `SAFEGUARDING_TO_EMAIL`).
3. Start development server on port 3000:
   ```bash
   npm run dev
   ```
4. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Editing Content

All editable content and placeholder configuration live in `src/content/`:

- `src/content/siteConfig.ts`: Office address, phone, email, registration number, M-Pesa Paybill/Till & bank transfer placeholders, social URLs, core values, partners, and EN/SW translations.
- `src/content/stats.ts`: Configurable impact numbers (leave `value: null` until verified).
- `src/content/members.ts`: Member institution directory (confirm every profile with the institution before publication; never publish child residence counts or identifying child data).
- `src/content/leadership.ts`: Executive Committee names/roles and constitutional objectives.
- `src/content/programmes.ts`: Programme activities and referral/support guidance.
- `src/content/reintegration.ts`: Care reform approach steps, alternative care options, caregiver support, and FAQs.
- `src/content/stories.ts`: Anonymised placeholder stories (replace only with documented consent).
- `src/content/news.ts` & `src/content/resources.ts`: News articles and governance/policy documents.

## Child Safety & Imagery Rules

- **All real photographs require documented parental/guardian consent, child assent, and safeguarding review before publishing.**
- **Strip EXIF metadata** from every image before uploading to the repository.
- Never publish children's full names, schools, case details, or residential child counts.
- Safeguarding concern submissions (`/api/report`) are never stored in public logs.

## Pre-Launch Checklist

- [ ] Replace all `[ADD ...]` placeholders in `src/content/siteConfig.ts`, `leadership.ts`, `members.ts`, and `stats.ts`.
- [ ] Confirm official CCI registration numbers for every member institution.
- [ ] Verify Childline Kenya (`116`) and local emergency contact numbers in `src/content/siteConfig.ts` and `/report`.
- [ ] Confirm M-Pesa Paybill/Till and bank transfer details in `src/content/siteConfig.ts`.
- [ ] Replace sample anonymised stories in `src/content/stories.ts` only with consented, safeguarding-reviewed stories.
- [ ] Replace draft policy summaries in `src/content/resources.ts` / `/public/documents/` with signed PDFs.
- [ ] Have the Privacy Policy (`/privacy`, Kenya Data Protection Act, 2019) reviewed by qualified Kenyan legal counsel.
- [ ] Configure `RESEND_API_KEY` or `SMTP_*` environment variables and test all forms (`/api/contact`, `/api/volunteer`, `/api/partner`, `/api/report`, `/api/newsletter`, `/api/receipt-request`).
