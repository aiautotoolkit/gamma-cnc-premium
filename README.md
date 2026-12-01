# Gamma CNC — premium company website

Production-ready multi-page website for **GAMMA CNC S.R.L.**, rebuilt from the company’s public content and real imagery. The project is primarily Italian and is designed for deployment on Vercel.

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS for the build pipeline and a bespoke CSS design system
- GSAP + ScrollTrigger + `@gsap/react`
- Lenis smooth scrolling
- Zod server-side validation
- Resend email delivery

## Requirements

- Node.js 22.13 or newer
- npm

## Local development

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Validation and production

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Contact email

Create a Resend account, verify the sender domain, and add these variables locally and in Vercel:

- `RESEND_API_KEY`: Resend API key.
- `CONTACT_TO_EMAIL`: inbox that receives website requests.
- `CONTACT_FROM_EMAIL`: verified Resend sender, for example `Gamma CNC <website@your-domain.it>`.

Without these variables, development mode validates the form and returns a clear local-mode confirmation. Production returns a helpful configuration error rather than crashing.

Optional Cloudflare Turnstile anti-spam support:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

The form also includes a honeypot, minimum completion time, size limits, server-side validation, plain-text email output, and an in-memory request-rate guard.

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel, or run `npx vercel --prod` from the project root.
2. Add the Resend environment variables under **Project Settings → Environment Variables**.
3. Keep the default framework preset (**Next.js**) and deploy.

## Content maintenance

- Company details and navigation: `data/company.ts`
- Services and their image galleries: `data/services.ts`
- Machine inventory, quantities, axes, and images: `data/machines.ts`
- Local imagery: `public/images/`
- Shared layout: `components/layout/`
- Scroll, cursor, magnetic and page-transition systems: `components/animation/ClientSystems.tsx`
- Pinned service storytelling and horizontal machinery rail: `components/sections/`
- Contact endpoint: `app/api/contact/route.ts`

To add or remove a machine, edit only the `machines` array. Keep specifications limited to verified company information and place replacement photos in `public/images/machines/`.
