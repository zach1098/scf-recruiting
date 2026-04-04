# SCF Recruiting Site Rebuild

## MISSION
Complete redesign of the Steel City Financial recruiting website to match the main site (teamscf.com) branding. The current site has random neon colors and dark theme that looks nothing like the parent brand. Rebuild ALL pages.

## BRANDING (from teamscf.com — MUST MATCH)
### Colors
- Primary (navy): #0d253e
- Primary container: #253b55
- Secondary (blue): #005faf
- Secondary container: #67a8ff
- Background: #f8f9ff
- Surface: #f8f9ff
- Surface container: #e5eeff
- Surface container high: #dce9ff
- On-surface: #031c35
- On-primary: #ffffff
- Outline: #74777e
- Error: #ba1a1a

### Fonts
- Headlines: Manrope (variable: --font-manrope)
- Body/Labels: Inter (variable: --font-inter)
- NO Bebas Neue, NO Oswald, NO Barlow

### Style
- LIGHT background (not dark!)
- Clean, professional, trustworthy
- Subtle blue gradients and soft shadows
- Glass-nav with blur backdrop
- Animated fade-ins on scroll (keep the intersection observer pattern)
- NO neon glows, NO orange/yellow/cyan/green neon scheme
- Accent color for CTAs: #005faf (the secondary blue)

## COPY FIXES (CRITICAL)
- "First sale within 45 days" or "60 days" → **"Your first week on the phone, you get a sale"**
- "500+ Agents Nationwide" → **"100+ Agents Nationwide"** (matches main site)
- "$85K+ Avg First-Year Earnings" → keep this, it's aspirational but fine
- "50 States Licensed" → keep
- Gas up SCF hard. This is a recruiting site — make people WANT to join. Be bold, confident, exciting.
- Keep the "No cold calling" / "Inbound leads" messaging — that's real and the #1 selling point
- Testimonials: keep the sample ones but update the stats to match the new copy (first week sale, etc.)

## PAGES TO REBUILD (all 5 + API)
1. **Home (page.tsx)** — Hero, stats ticker, why-SCF highlights, testimonials, final CTA
2. **Why SCF (why-scf/page.tsx)** — Deep dive on 8 benefits
3. **Become an Agent (become-an-agent/page.tsx)** — Step-by-step licensing guide
4. **Stories (stories/page.tsx)** — Agent testimonials/profiles
5. **Apply (apply/page.tsx)** — Application form with confetti success state
6. **API route (api/contact/route.ts)** — Keep as-is, it works fine with Resend

## FILES TO MODIFY
- `src/app/globals.css` — Complete rewrite for light theme matching teamscf.com
- `src/app/layout.tsx` — Switch fonts to Manrope + Inter
- `src/app/page.tsx` — Complete rewrite
- `src/app/why-scf/page.tsx` — Complete rewrite
- `src/app/become-an-agent/page.tsx` — Complete rewrite
- `src/app/stories/page.tsx` — Complete rewrite
- `src/app/apply/page.tsx` — Complete rewrite (keep form logic, update visual theme)
- `src/components/Nav.tsx` — Rewrite for light theme
- `src/components/Footer.tsx` — Rewrite for light theme
- `tailwind.config.ts` — Update color palette to match teamscf.com

## DO NOT MODIFY
- `api/contact/route.ts` — email sending works, leave it alone
- `.env.local` — has RESEND_API_KEY
- `package.json` — dependencies are fine
- `next.config.ts`
- `tsconfig.json`

## TECH STACK (already set up)
- Next.js 15, React 19, TypeScript
- Tailwind CSS v3 (NOT v4 — v4 had issues)
- Resend for email

## DESIGN REFERENCE
The main teamscf.com site uses:
- Subtle radial gradients on the body (rgba blues)
- Noise texture overlay at very low opacity
- Glass nav with backdrop blur
- Hover cards that lift on hover with shadows
- Gradient buttons with hover transforms
- Section dividers with subtle gradient lines
- A carrier marquee ticker
- Review carousel
- Material symbols icons (can use or switch to simple SVG/emoji)

## TONE
This is a RECRUITING site. It should feel:
- Exciting but not cheesy
- Professional but not corporate
- Bold claims backed by real value props
- "This is the best decision you'll make" energy
- Direct, confident, no hedging

## IMPORTANT
- Do NOT commit to git
- Make sure the site builds with `npm run build`
- All pages must be functional
- Keep all the animation/scroll patterns (intersection observer, counters, etc.)
- The confetti on form submit is fun — keep it but in on-brand colors
