# ADD Creatives — Agency Website (`addcreatives-v3`)

Website for **ADD Creatives**, a Lahore-based creative and digital agency connecting strategy, design, technology, and marketing.

> **Tagline:** Digital Solutions That Drive Growth  
> **Studio:** 405 E Block PIA Main Boulevard, Block C PIA Housing Scheme, Lahore 54000, Pakistan  
> **Phone:** +92 332 4687045 · **WhatsApp:** +92 322 4687045 · **Email:** info@addcreatives.com

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + CSS Design Tokens (`/styles/tokens.ts`, `/app/globals.css`)
- **Motion & 3D:** Framer Motion, GSAP + ScrollTrigger, Lenis Smooth Scroll, React Three Fiber / Three.js (lazy-loaded), Lottie (`lottie-react`)
- **Forms & Validation:** `react-hook-form` + `zod` + `/api/contact`
- **Email & Data:** Nodemailer (SMTP) + Firebase Client & Admin SDK (Firestore)
- **Content:** Modular `/data/*.ts` configs + MDX blog posts (`/data/blog/*.mdx`) via `next-mdx-remote`
- **UX & SEO:** `next-themes` (Light default + Dark mode), `cmdk` (`Cmd/Ctrl+K`), JSON-LD structured data, dynamic Open Graph images, `sitemap.xml`, `robots.txt`

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your credentials when ready:
   ```bash
   cp .env.example .env.local
   ```
   > The website runs and builds cleanly even before SMTP or Firebase keys are filled (warnings are logged gracefully without crashing).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Useful verification scripts:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm run format
   ```

---

## Editing Content Without Touching Components

All agency facts, feature flags, and sample content live inside `/data`:

- **`/data/site-config.ts`**: Company details, Lahore office address, WhatsApp/phone links, social handles, and sample visibility flags:
  - `SHOW_STATS`
  - `SHOW_TESTIMONIALS`
  - `SHOW_TEAM_MEMBERS`
  - `logo.useCustomLogoFile` (set to `true` after placing your real logo SVG/PNG in `/public/logo/`)
- **`/data/services.ts`**: All 7 service pages (`/services/[slug]`)
- **`/data/case-studies.ts`**: Sample illustrative concept studies (labeled `"Illustrative concept"`)
- **`/data/stats.ts`**, **`/data/testimonials.ts`**, **`/data/team.ts`**: Clearly marked sample placeholders with `TODO` notes
- **`/data/blog/*.mdx`**: Add or edit `.mdx` articles; Table of Contents, reading time, and `sitemap.xml` update automatically.

---

## Gmail SMTP Setup (Nodemailer)

`/api/contact` handles enquiries from the Contact page, Interactive Project Planner, Free Website & SEO Audit form, and Footer Newsletter using `type`: `"contact" | "planner" | "audit" | "newsletter"`.

To send through **Gmail**:
1. Enable **2-Step Verification** on the Google account you want to send from.
2. Create a 16-character **App Password** at `https://myaccount.google.com/apppasswords`.
3. Add these variables to `.env.local`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your-gmail@gmail.com
   SMTP_PASS=your-16-char-app-password
   OWNER_EMAIL=info@addcreatives.com
   MAIL_FROM="ADD Creatives <your-gmail@gmail.com>"
   ```

---

## Firebase & Firestore Setup

1. Create a Firebase project and enable **Cloud Firestore**.
2. Add your Web App keys (`NEXT_PUBLIC_FIREBASE_*`) and Service Account keys (`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) to `.env.local`.
3. Collections written automatically by `/lib/firebaseAdmin.ts`:
   - `contact_submissions` (Contact form & Project Planner briefs)
   - `audit_requests` (Free Website & SEO Audit leads)
   - `newsletter_subscribers` (Footer newsletter signups)

### Suggested Firestore Security Rules

Because all lead writes happen server-side through the Firebase Admin SDK inside `/api/contact`, lock down client-side reads/writes completely until you add Firebase Auth for an Admin Dashboard:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contact_submissions/{document=**} {
      allow read, write: if false;
    }
    match /audit_requests/{document=**} {
      allow read, write: if false;
    }
    match /newsletter_subscribers/{document=**} {
      allow read, write: if false;
    }
  }
}
```

When you later build an `/admin` dashboard authenticated with Firebase Auth custom claims (`admin == true`), replace `if false` on `read` with `if request.auth != null && request.auth.token.admin == true`.

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Next.js`).
3. Add all variables from `.env.example` under **Project Settings → Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL=https://www.addcreatives.com` and deploy.
