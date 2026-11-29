# Portfolio Website — SRS & Build Prompt for Claude Code

> **How to use this file**
> 1. Create an empty folder, put this file in it as `PORTFOLIO_SRS.md`, and open Claude Code there.
> 2. First message to Claude Code:
>    *"Read PORTFOLIO_SRS.md fully. Build the project phase by phase as described in Section 12. After each phase, stop, run the dev server, summarise what you built, and wait for my go-ahead."*
> 3. Fill in every `TODO(Dani)` in `src/content/site.ts` before launch — all copy lives there.

---

## 0. Role & ground rules for Claude Code

You are a senior creative front-end engineer building an **award-quality, animated, but professional** personal portfolio. Follow these rules:

- The site must feel **hand-crafted and editorial**, NOT like a generic AI/template portfolio. Banned: purple-blue gradient blobs, glassmorphism cards everywhere, emoji in headings, "Hi, I'm X 👋", typewriter hero, particle backgrounds, skill progress bars, stock 3D blobs, centered-everything layouts.
- Motion must be **purposeful and smooth** (60fps). Every animation should either guide attention or reveal content. No animation just for the sake of it.
- **Recruiter-first**: in under 5 seconds a visitor must know *who I am, what I do, that I'm available, and how to contact me*.
- All content comes from one typed file (`src/content/site.ts`). No hardcoded copy in components.
- Respect `prefers-reduced-motion` everywhere (see §7.4).
- Ask me before adding any dependency not listed in §3.
- Keep code clean, typed, componentised, minimal comments.

---

## 1. Project overview

| Item | Value |
|---|---|
| Owner | Danish Malhi ("Dani") — `TODO(Dani): confirm display name` |
| Role / positioning | Software Engineer — **Applied AI & Product** (AI/ML engineering + product/marketing sense) |
| Status | Final-year BS Software Engineering, Iqra University, Karachi · open to internships / junior roles |
| Location / TZ | Karachi, PK · UTC+05:00 |
| GitHub | https://github.com/DanishMalhi556 |
| Goal | Get interviews: showcase projects (SpaceAR flagship), skills, experience, and drive contact / CV download |
| Primary audience | Recruiters, hiring managers, startup founders, freelance clients |
| Secondary audience | Fellow devs, university faculty |

### 1.1 Inspiration (mix of)
1. **sakchamsingh.com** — warm off-white editorial look; top "info bar" header in columns (NAME / STATUS / SITE MAP / LET'S CONNECT) with a thin rule under it; dashed blueprint grid lines in the hero; **giant bold marquee text** ("Developer · Creative Product…") scrolling horizontally *behind* a cut-out portrait photo; green-dot "Open for new roles" badge; round social icon buttons; copy-to-clipboard email box.
2. **nareshkhatri.dev** — dark/light theme toggle, logo-grid tech stack ("Tools I build with"), experience timeline with measurable impact + tech tags, clean project list, big "LET'S WORK TOGETHER" CTA, contact form with friendly privacy microcopy, blog/notes link in footer, subtle 3D/interactive touches.
3. **"Cinematic scroll" technique** (YouTube: tf_yi6DtDOQ) — a video converted to an image sequence and scrubbed on a `<canvas>` as the user scrolls (Apple-product-page style). Use this for the SpaceAR showcase.
4. **Awwwards-level micro-interactions** — smooth (Lenis) scrolling, split-text reveals, magnetic buttons, custom cursor, page transitions.

---

## 2. Functional requirements

| ID | Requirement |
|---|---|
| FR-1 | Single-page home with anchored sections (§5) + dynamic project case-study pages at `/work/[slug]`. |
| FR-2 | Intro preloader (max 1.8s, skippable, shown only on first visit per session). |
| FR-3 | Info-bar header that collapses into a compact sticky nav + full-screen menu on scroll / mobile. |
| FR-4 | Light (default, warm off-white) and dark theme with toggle; persists in `localStorage`; respects system preference on first load; no flash on load. |
| FR-5 | Hero with infinite giant marquee behind cut-out portrait, availability badge, socials, copy-email. |
| FR-6 | Live local time (Karachi) in header, ticking each minute. |
| FR-7 | Featured project (SpaceAR) with scroll-scrubbed canvas image-sequence. |
| FR-8 | Work section: project list with hover image-reveal (desktop) and cards (mobile); filter by tag (All / AI-ML / Mobile / Web / Product). |
| FR-9 | Case-study page per project: hero, problem, role, process, tech, results, gallery, links, next-project link. |
| FR-10 | Experience timeline. |
| FR-11 | Tech stack logo grid with hover tooltips (no progress bars). |
| FR-12 | Contact: form (name, email, subject select, message) with validation, spam honeypot, success/error states; sends email via **Resend** through a Next.js route handler (env `RESEND_API_KEY`, `CONTACT_TO_EMAIL`). |
| FR-13 | CV download button (`/public/Danish-Malhi-CV.pdf`) in header, hero and contact. |
| FR-14 | Copy-email button with toast "Copied ✓". |
| FR-15 | 404 page in the same visual language (giant "404" marquee + back-home magnetic button). |
| FR-16 | Optional `/notes` blog from MDX files (Phase 6, can ship empty with "coming soon"). |

---

## 3. Tech stack (fixed)

- **Next.js 16** (App Router, Turbopack) + **TypeScript** (strict)
- **Tailwind CSS v4** with CSS variables for theme tokens
- **GSAP 3** + **ScrollTrigger** + **SplitText** (GSAP is free incl. plugins) — `@gsap/react` `useGSAP` hook
- **Lenis** — smooth scrolling, synced with ScrollTrigger
- **Framer Motion** — only for page transitions & small UI state (menu, toast). Do not mix with GSAP on the same element.
- **next-themes** — theme switching
- **Resend** + **zod** + **react-hook-form** — contact form
- **next/font** — fonts self-hosted
- **lucide-react** + **simple-icons** (tech logos)
- **@vercel/analytics** + **@vercel/speed-insights**
- Optional (Phase 6): **@react-three/fiber** + **drei** for a single small 3D accent, lazy-loaded
- Deploy: **Vercel**

---

## 4. Design system

### 4.1 Colour tokens (CSS variables)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FBFAF5` (warm off-white) | `#0B0C10` | page background |
| `--surface` | `#F2F0E8` | `#14151B` | cards, inputs |
| `--fg` | `#0E0E0E` | `#F2F0E8` | main text, giant type |
| `--muted` | `#6B6A65` | `#8B8C93` | labels, meta |
| `--line` | `#0E0E0E1F` | `#F2F0E81A` | rules, dashed grid |
| `--accent` | `#6656D6` (brand violet, 5.2:1 on `--bg`) | `#A78BFA` | links, highlights, cursor |
| `--accent-2` | `#2DD4BF` (teal) | `#2DD4BF` | decorative only — dots, tag borders, small details; **never text** |
| `--live` | `#84CC16` | `#A3E635` | "available" dot |

Rules: the site is **mostly monochrome** (bg + fg). Accent is used sparingly (≤ 5% of the screen). Never gradient backgrounds. Text colours must meet WCAG AA against the surface they sit on; `--accent-2` fails AA as text, so it is decorative only.

### 4.2 Typography
- **Display**: `Inter Tight` 800/900, tight tracking (`-0.04em`), line-height 0.9 — giant marquee & section titles (clamp 64px → 220px).
- **Body**: `DM Sans` 400/500, 16–18px, line-height 1.6.
- **Labels / meta**: `JetBrains Mono` 400, 11–12px, UPPERCASE, letter-spacing `0.08em` (e.g. "NAME", "STATUS", "01 — WORK").
- Fluid type with `clamp()`. Max text measure 65ch.

### 4.3 Layout & details
- 12-column grid, max-width 1440px, side padding `clamp(16px, 4vw, 48px)`.
- **Blueprint motif**: dashed 1px `--line` grid lines in hero and section dividers (SVG or CSS `background-image`), slightly offset — like the sakchamsingh hero.
- Section headers: mono label `01 — SELECTED WORK` left + thin full-width rule.
- Border radius: 0–4px (sharp editorial), pills only for tags/badges/social buttons.
- Subtle film-grain noise overlay (CSS, 3% opacity) for a tactile feel.

---

## 5. Information architecture & section specs (home page, in order)

### 5.0 Preloader
- Mono counter 000 → 100 bottom-left, name "DANISH MALHI" letters stagger up center, then the panel slides up (clip-path) revealing the hero. Session-only, skippable on click.

### 5.1 Header (info bar)
Four columns, uppercase, separated by a 1px rule below (exactly the sakchamsingh pattern):

| NAME | STATUS | SITE MAP | LET'S CONNECT |
|---|---|---|---|
| DANISH MALHI | SE STUDENT · APPLIED AI | ABOUT · WORK | RESUME ↓ · GITHUB |
| KARACHI · 05:42 PM (live) | OPEN TO INTERNSHIPS & JUNIOR ROLES | EXPERIENCE · CONTACT | LINKEDIN · EMAIL |

- Theme toggle (sun/moon morph) at far right.
- On scroll > 120px: info bar slides away, replaced by a compact sticky bar (logo "DM", "Menu" button, availability dot). Menu opens a full-screen overlay with huge stacked links (split-text reveal, hover = text slides to italic/accent).
- Mobile: compact bar only.

### 5.2 Hero
- Background: dashed blueprint grid.
- **Giant marquee row** (2 rows, opposite directions, speed reacts to scroll velocity):
  Row 1: `AI Engineer ✦ Product Builder ✦ Software Engineer ✦`
  Row 2: `Machine Learning ✦ AR Experiences ✦ Growth Minded ✦`
- **Cut-out portrait** (transparent PNG/WebP, `TODO(Dani)`) centered, overlapping the marquee — z-index sits *in front* of row 1 text (text passes behind the head). Subtle parallax on scroll and on mouse move (max 12px).
- Bottom-left: short pitch (2 lines max):
  *"I build AI-powered products end-to-end — from model to interface to launch. Final-year Software Engineer from Karachi."*
- Bottom-right stack: green pulsing dot **"Open for new roles"** · round social buttons (GitHub, LinkedIn, X/Instagram optional) with magnetic hover · **copy-email box** (`TODO(Dani)@gmail.com`, click → copy + toast).
- Primary CTAs (bottom-left, below pitch): **[ View my work ↓ ]** (filled, magnetic) and **[ Download CV ]** (outline).
- Scroll indicator: mono "SCROLL" + animated line.
- If no photo yet: fall back to big "DM" monogram in outline type (keep layout).

### 5.3 Intro / About (short)
- Big statement paragraph (display font, ~40–56px) that **reveals word-by-word on scroll** (opacity 0.15 → 1, scrubbed). Accent-highlight 2–3 key words.
  Draft: *"I'm a software engineer who sits between **AI**, **engineering** and **product**. I train models, ship apps, and I've run marketing for a startup — so I build things people actually use."*
- Right column: small stats with count-up: `4+ years of SE study` · `6+ projects shipped` · `1 startup` · `TODO(Dani)` (all editable).
- Link: "More about me →" (scrolls to experience).

### 5.4 Featured project — SpaceAR (cinematic scroll)
- Pinned section (~300vh scroll length). A `<canvas>` scrubs an image sequence (120–180 frames, WebP, `public/sequences/spacear/0001.webp…`) — e.g. a phone rotating and placing AR furniture in a room. `TODO(Dani)`: generate the video (AI video tool or screen recording), convert to frames.
- Text panels fade/slide in at scroll checkpoints:
  1. "FINAL YEAR PROJECT — SpaceAR"
  2. Problem: *"Buying furniture without knowing if it fits."* `TODO(Dani): refine`
  3. What it does: AR room scanning + object detection + virtual placement.
  4. Stack chips: Flutter · ARCore · TensorFlow · OpenCV · FastAPI · Firebase
  5. CTA: **[ Read case study → ]** `/work/spacear`
- Fallback (reduced motion / low-end / sequence missing): static hero image + same text in a normal layout.
- Preload frames progressively; draw with `requestAnimationFrame`; `devicePixelRatio`-aware canvas; cover-fit.

### 5.5 Selected Work
- Header: `02 — SELECTED WORK` + filter pills (All / AI-ML / Mobile / Web / Product).
- **Desktop**: editorial list rows — index `01`, project name (large), category, year, arrow. On hover, a floating preview image follows the cursor (lerped, slight rotation, clip-path reveal); row text shifts right; other rows dim.
- **Mobile**: stacked cards with image, name, tags.
- Filter transition: FLIP animation (GSAP Flip plugin).
- Projects (from `site.ts`, `TODO(Dani)` fill real ones — reuse the four from the old portfolio):
  1. SpaceAR — AR + Computer Vision (Flagship)
  2. Customer Segmentation & Fraud Detection — ML (KNN, K-Means, distance-metric study)
  3. AI Search Agents — A*, BFS, DFS visualiser (8-puzzle, city graph)
  4. Recruitment Portal — ASP.NET Core MVC
  5. Palyt.ai Growth Strategy — Product/Marketing case study
  6. This Portfolio — Next.js + GSAP

### 5.6 Experience
- Header `03 — EXPERIENCE`.
- Vertical timeline; a line draws itself on scroll (scrubbed `scaleY`). Each entry: role, company, dates, location, 2–3 impact bullets, tech tags.
  - **Marketing & Strategy — Palyt.ai** (`TODO(Dani): dates`): social media strategy for a US 21+ enthusiast community platform; content calendar, ad budget tiers, video guides, trend research.
  - **BS Software Engineering — Iqra University** (`TODO(Dani): years`): AI/ML coursework (search, fuzzy logic, neural networks, ML), web engineering (ASP.NET), formal methods.
  - `TODO(Dani)`: any internship / freelance.

### 5.7 Tech Stack — "Tools I build with"
- Header `04 — TOOLKIT`.
- Grid of logo tiles grouped: **AI/ML** (Python, TensorFlow, scikit-learn, OpenCV, NumPy, Pandas) · **Mobile/AR** (Flutter, Dart, ARCore) · **Backend** (FastAPI, Firebase, ASP.NET Core, C#, SQL) · **Web** (HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind) · **Tools** (Git, GitHub, VS Code, Figma, CapCut). `TODO(Dani)`: trim/add.
- Monochrome icons that colour-in on hover + tooltip with name. Tiles stagger in.
- Also a slim infinite logo marquee as section divider.

### 5.8 Big CTA
- Full-viewport section, giant text "LET'S WORK TOGETHER" (split-chars, scale/skew on scroll), with a large circular magnetic button "Get in touch" that rotates text around its edge.
- Below: availability line "Currently open to internships & junior roles — replies within 24h."

### 5.9 Contact
- Header `05 — CONTACT`.
- Left: short text, copy-email box, socials, CV download, live Karachi time.
- Right: form — Name, Email, Subject (Job opportunity / Freelance project / Collaboration / Just saying hi), Message. Floating labels, underline inputs, inline zod errors, honeypot field, rate-limit (simple in-memory/IP) in the route handler.
- Microcopy under button: *"I'll never share your data. Pinky promise."*
- States: loading (button text scramble), success (checkmark draw animation), error (retry).

### 5.10 Footer
- Giant outlined "DANISH MALHI" text spanning full width (reveals on scroll).
- Row: © year · "Designed & built by Dani" · links (GitHub, LinkedIn, Notes) · "Back to top ↑" (smooth scroll).

---

## 6. Case-study page `/work/[slug]`
- Generated from `site.ts` (`generateStaticParams`).
- Sections: hero (title split-reveal, meta row: Role / Year / Stack / Links), cover image with clip-path reveal, **Problem**, **My role**, **Process** (numbered steps), **Tech decisions**, **Results / what I learned**, image gallery (horizontal pinned scroll on desktop), **Next project** large link with image preview.
- Page transition: overlay panel wipes in/out (Framer Motion `AnimatePresence` in template.tsx).

---

## 7. Motion specification

### 7.1 Global
- Lenis smooth scroll (`lerp: 0.1`), synced with `ScrollTrigger.update` via GSAP ticker.
- Default easing: `power3.out` (reveals), `expo.inOut` (overlays). Durations 0.6–1.2s.
- **Custom cursor** (desktop, pointer:fine only): 8px dot + 36px ring (lerped). Grows with label "View" over project rows, "Copy" over email, hides over inputs. `mix-blend-mode: difference`.
- **Magnetic buttons**: element follows cursor within radius (strength 0.3), springs back.

### 7.2 Reveal patterns (reusable hooks/components)
- `<SplitReveal>` — lines/words slide up from masked overflow, stagger 0.04s.
- `<FadeUp>` — y: 40 → 0, opacity 0 → 1.
- `<ScrubText>` — word opacity tied to scroll.
- `<Marquee>` — infinite, direction prop, speed boosted by Lenis velocity, pauses off-screen.
- `<ClipImage>` — `clip-path: inset(100% 0 0 0)` → `inset(0)` + scale 1.2 → 1.
- `<CountUp>` — numbers on enter.
- `<ImageSequence>` — canvas scrub (§5.4).

### 7.3 Performance rules
- Animate only `transform`, `opacity`, `clip-path`.
- Kill/revert all GSAP contexts on unmount (`useGSAP` scope).
- Lazy-load below-the-fold media; `next/image` with AVIF/WebP; preload hero portrait + display font.
- Image sequence: load first 20 frames eagerly, rest in idle callbacks; mobile uses half the frames.

### 7.4 Reduced motion & accessibility
- `prefers-reduced-motion: reduce` → disable Lenis, marquees become static, no cursor, reveals become simple fades (or none), image sequence shows static fallback.
- WCAG AA contrast, visible focus rings (accent outline), full keyboard nav, skip-to-content link, semantic landmarks, `aria-live` for toast & form status, alt text from `site.ts`.

---

## 8. Content model (`src/content/site.ts`)

```ts
export const site = {
  name: "Danish Malhi",
  shortName: "DM",
  role: "Software Engineer — Applied AI & Product",
  location: "Karachi, PK",
  timezone: "Asia/Karachi",
  status: { available: true, label: "Open for new roles", detail: "Internships & junior roles" },
  email: "TODO(Dani)",
  cv: "/Danish-Malhi-CV.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/DanishMalhi556" },
    { label: "LinkedIn", href: "TODO(Dani)" },
  ],
  hero: { marquee: [[...], [...]], pitch: "...", portrait: "/images/portrait.webp" },
  about: { statement: "...", highlights: ["AI", "engineering", "product"], stats: [{ value: 6, suffix: "+", label: "Projects" }] },
  projects: Project[],   // slug, title, category, tags, year, featured, cover, preview, summary, problem, role, process[], stack[], results[], gallery[], links{live, github}
  experience: Experience[],
  stack: { group: string; items: { name: string; icon: string }[] }[],
  seo: { title, description, url, ogImage },
};
```

---

## 9. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-1 | Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100. |
| NFR-2 | LCP < 2.5s, CLS < 0.05, INP < 200ms on 4G mid-range phone. |
| NFR-3 | Responsive: 360px → 2560px. Breakpoints: 640 / 768 / 1024 / 1280 / 1536. Test touch devices (no hover-only info). |
| NFR-4 | Browsers: latest Chrome, Edge, Firefox, Safari (iOS 16+). |
| NFR-5 | Initial JS < 200KB gzip on home (code-split GSAP plugins / 3D). |
| NFR-6 | No console errors/warnings; ESLint + Prettier clean; `tsc --noEmit` passes. |

---

## 10. SEO & sharing
- Metadata API: title "Danish Malhi — Software Engineer, Applied AI & Product", description, canonical.
- Dynamic OG images with `next/og` (off-white bg, giant name, role, green dot) for home and each case study.
- `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema (name, jobTitle, alumniOf, sameAs).
- Favicon set from "DM" monogram (SVG + PNG), `theme-color` per theme.

---

## 11. Project structure

```
src/
  app/
    layout.tsx  page.tsx  template.tsx  not-found.tsx
    work/[slug]/page.tsx
    notes/            (phase 6)
    api/contact/route.ts
    opengraph-image.tsx  sitemap.ts  robots.ts
  components/
    layout/   Header, InfoBar, CompactNav, MenuOverlay, Footer, ThemeToggle, Preloader, Cursor, SmoothScroll
    sections/ Hero, About, FeaturedProject, Work, Experience, Toolkit, BigCTA, Contact
    ui/       Button, MagneticButton, Marquee, SplitReveal, FadeUp, ScrubText, ClipImage, CountUp, ImageSequence, Tag, Toast, CopyEmail, LiveClock, StatusBadge, BlueprintGrid
  content/site.ts
  hooks/      useLenis, useMediaQuery, useReducedMotion, useMousePosition
  lib/        gsap.ts (register plugins once), utils.ts
public/
  images/  sequences/spacear/  Danish-Malhi-CV.pdf
```

---

## 12. Build phases (stop after each for review)

1. **Foundation** — Next.js + TS + Tailwind setup, fonts, theme tokens, next-themes, `site.ts` with placeholder content, Lenis + GSAP registration, layout shell, BlueprintGrid, reduced-motion hook.
2. **Header + Hero** — info bar, live clock, compact nav, menu overlay, theme toggle, marquee, portrait parallax, status badge, socials, copy-email + toast, CTAs, preloader, custom cursor, magnetic buttons.
3. **About + Featured SpaceAR** — scrub text, count-up stats, image-sequence canvas with fallback (use placeholder generated frames until real ones exist).
4. **Work + Case studies** — list with hover preview, filters with Flip, mobile cards, `/work/[slug]` template, page transitions.
5. **Experience + Toolkit + Big CTA + Contact + Footer** — timeline draw, logo grid, rotating CTA button, Resend form with validation/honeypot/rate-limit, footer.
6. **Polish** — 404, OG images, SEO files, JSON-LD, analytics, optional `/notes` MDX and optional single R3F accent, Lighthouse pass, accessibility audit, cross-device QA, README with content-editing + deploy steps.

---

## 13. Acceptance criteria (definition of done)
- [ ] All sections in §5 render correctly in light & dark, desktop & mobile.
- [ ] Every animation has a reduced-motion alternative; site fully usable with keyboard only.
- [ ] Contact form delivers an email in production; errors handled gracefully.
- [ ] CV downloads; email copies; all external links open in new tab with `rel="noopener"`.
- [ ] No hardcoded copy outside `site.ts`; adding a project = adding one object + images.
- [ ] Lighthouse targets (NFR-1) met on deployed Vercel URL.
- [ ] Does not look like a template: passes the §0 "banned" list.

---

## 14. Assets checklist for Dani (prepare before/while building)
- [ ] Portrait photo with background removed (PNG/WebP, ≥ 1600px tall, looking slightly down/side like the inspiration).
- [ ] CV PDF.
- [ ] Email, LinkedIn URL, other socials.
- [ ] Real project list: title, 2-line summary, problem, your role, stack, results, GitHub/live links, 3–5 screenshots each.
- [ ] SpaceAR short video (5–8s) for the image sequence → convert to ~150 WebP frames (ffmpeg: `ffmpeg -i spacear.mp4 -vf "fps=24,scale=1600:-1" public/sequences/spacear/%04d.webp`).
- [ ] Experience dates and bullets.
- [ ] Final tagline / about statement wording.
