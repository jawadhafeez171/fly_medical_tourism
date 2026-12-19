# FlyMedical Tourism website

This is a standalone project. The `CLAUDE.md` in the parent Downloads folder
belongs to a different project (a UPSC exam app); its stack and rules do not apply here.

## Product
Enquiry site for medical, dental and wellness travel to India. Services lead the
design; doctors are a growing list and play a supporting role.

## Stack
Next.js App Router, TypeScript, Tailwind CSS 4, Radix UI, Motion, next-intl,
React Hook Form + Zod, Resend, Turnstile. Approved but not added yet: Payload CMS
with PostgreSQL, Cloudinary, Plausible, Sentry, Vercel hosting.

## Content rules
- Services live in `src/content/services.ts`, doctors in `src/content/doctors.ts`.
- A doctor appears only when `published: true`. Set it only with their consent and
  verified details.
- No success rates, savings claims, prices or accreditation claims without evidence.
- Never use an AI-generated face for a real doctor. Current photos are illustrative.
- `flymedical-webp/` is the original design pack: use it for subject matter and photos.
  The design rules below replace its colours and fonts.
- `public/photos/from-screens/` holds small stand-ins cropped from those screens.
  Replace them with full-size originals, and keep them at card size until then.

## Design rules (client design system, December 2026)
Audience: United Kingdom, United States, Canada, Australia and Western Europe.
Direction: premium international healthcare and luxury wellness travel. Elegant, warm,
minimal, trustworthy. Generous whitespace, editorial layouts, mobile first.
- Tokens and type sizes live in `src/app/globals.css`. Playfair Display 600 for headings,
  500 italic for decorative lines (`flourish`); Manrope for everything else.
  Prices and statistics, when added: Manrope 700, 32px desktop / 26px mobile.
- Colour balance: 60% ivory and white, 15% navy, 12% teal and forest, 8% mint and sand, 5% gold.
- Medical pages use navy, teal, glacier and mint. Wellness pages use the `wellness` class
  with forest, eucalyptus, sand and alabaster.
- Primary buttons are teal with white text; on dark panels use `btn-light`. No orange buttons,
  decorative gradients or heavy shadows.
- Gold is decoration only on light backgrounds (2.3:1). Small teal text on mint or glacier
  uses `teal-deep`. Form inputs use a `muted` border because `line` is too faint (1.3:1).
- Cards 20px radius, buttons and inputs 10px, icons 1.5px outline, transitions 250ms.
- Photos: hyperrealistic, natural light, real skin texture, Indian locations, international visitors.
- `CurvedPhoto` (the logo's swoosh as a photo edge) is the signature; use it for main photos only.
- The flight path is the one showpiece animation. Respect reduced motion.
- The logo is `src/components/Logo.tsx`: symbol image plus live text in Montserrat, `light` on navy.
  Montserrat, `logo-blue` and `logo-teal` are for the logo only.
