# Danish Malhi — Portfolio

Editorial, motion-led portfolio. **Live:** https://danishmalhi.vercel.app

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Framer Motion (menu only) · Resend · Vercel. Spec: [PORTFOLIO_SRS.md](./PORTFOLIO_SRS.md).

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint && npm run format:check
```

| Script                         | What it does                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `npm run icons`                | Regenerates `src/lib/brand-icons.ts` from simple-icons. Run after changing a toolkit `icon` slug. |
| `npm run sequence:placeholder` | Re-renders the placeholder SpaceAR frames (only while there's no real video).                     |

---

## Editing content

**All copy lives in `src/content/site.ts`** (types in `src/content/types.ts`). Components never hardcode text, so editing that file is all you need.

- **Add a project:** add an object to `projects` (copy an existing one), then add its images (see below). Its case-study page `/work/<slug>`, OG image and sitemap entry are generated automatically.
- **Experience / toolkit / stats:** edit `experience`, `toolkit.groups` and `about.stats`.
- **Placeholders:**
  - `TODO_*` values are links or assets you haven't provided. Components **hide or disable** anything still set to one.
  - `TODO(Dani)` marks copy that needs your real wording.

---

## Launch checklist

Everything still to fill before sharing the site widely. All paths are in `src/content/site.ts` unless noted.

### Links & contact (`TODO_*`: hidden or disabled until set)

| Placeholder          | Field             | What happens until it's set                                              | Set it to                                                           |
| -------------------- | ----------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `TODO_EMAIL`         | `email`           | Copy-email boxes, the info-bar "Email" link and JSON-LD email are hidden | Your public email                                                   |
| `TODO_CV_PDF`        | `cv.href`         | CV buttons are disabled with a "CV coming soon" tooltip                  | Add `public/Danish-Malhi-CV.pdf`, then set `"/Danish-Malhi-CV.pdf"` |
| `TODO_LINKEDIN_URL`  | `socials[1].href` | Hidden everywhere (header, hero, menu, contact, footer, JSON-LD)         | Your LinkedIn profile URL                                           |
| `TODO_X_URL`         | `socials[2].href` | Hidden                                                                   | Profile URL, or delete the entry                                    |
| `TODO_INSTAGRAM_URL` | `socials[3].href` | Hidden                                                                   | Profile URL, or delete the entry                                    |

### Assets (picked up automatically when the file exists, no code change)

| Asset                 | Path                                     | Until it exists                                                      |
| --------------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| Portrait              | `public/images/portrait.webp`            | Hero shows the outlined "DM" monogram (see [Portrait](#portrait))    |
| Project cover (16:9)  | `public/images/work/<slug>/cover.webp`   | Generated "project art" tile                                         |
| Project preview (4:3) | `public/images/work/<slug>/preview.webp` | Generated "project art" tile                                         |
| SpaceAR frames        | `public/sequences/spacear/0001.webp …`   | Generated placeholder frames (see [SpaceAR frames](#spacear-frames)) |

### Copy (`TODO(Dani)`)

| Field                               | What to write                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| `name`                              | Confirm the display name                                                          |
| `about.stats`                       | A 4th stat (comment marks the spot)                                               |
| `featured.problem.text`             | Refine the SpaceAR problem statement                                              |
| `featured.sequence`                 | Replace placeholder frames (see below) and update `frames` / `width` / `height`   |
| `projects[*].year`                  | Real year for each project                                                        |
| `projects[*].problem`, `.role`      | Per project: the problem and your role                                            |
| `projects[*].process`, `.decisions` | Steps and tech decisions (empty arrays are hidden on the case study)              |
| `projects[*].results`               | Outcomes, metrics or grades, and what you learned                                 |
| `projects[*].stack`                 | Confirm the AI Search Agents stack (currently just Python)                        |
| `projects[*].links`                 | GitHub / live URLs where they exist                                               |
| `projects[*].gallery`               | 3–5 `{ src, alt }` screenshots per project (shown as a pinned horizontal gallery) |
| `experience[*].start`, `.end`       | Dates for Palyt.ai and Iqra University                                            |
| `experience`                        | Any internship / freelance work (comment marks the spot)                          |
| `toolkit.groups`                    | Trim or add tools (`icon` = simple-icons slug, then `npm run icons`)              |
| `contact.intro`                     | Your contact line                                                                 |

A quick way to see what's left: `grep -n "TODO" src/content/site.ts`. The case-study pages also show any unfinished `TODO(Dani)` text in place.

---

## Portrait

Drop a **background-removed portrait** at **`public/images/portrait.webp`** and rebuild. The hero picks it up automatically, replacing the "DM" monogram:

- Its width and height are read from the file, so there's no layout shift.
- It's **preloaded** with `fetchPriority="high"`, because it becomes the page's LCP element.
- It's served as **AVIF/WebP** at the width it actually renders: about 35vh wide on phones, up to 65vh on desktop.

**Recommended file:**

- **Format:** WebP with transparency (alpha). PNG also works, but WebP is smaller.
- **Size:** about **1200 × 1600 px (3:4)**, at least 1600 px tall. Larger isn't faster; Next.js resizes it, so the source just needs enough resolution.
- **Weight:** aim for **under ~300 KB** (`cwebp -q 85 -alpha_q 90 portrait.png -o portrait.webp`).
- **Framing:** head and shoulders, looking slightly down or to the side, cropped at the chest. The bottom edge sits on the hero's base, and the marquee runs behind the head.

To keep LCP at ~1.1 s, don't add other large images above the fold, and don't put `loading="lazy"` on the portrait.

## Project images

For each project (`slug` from `site.ts`):

```
public/images/work/<slug>/cover.webp     16:9, ~2000×1125 — case-study cover
public/images/work/<slug>/preview.webp   4:3,  ~1200×900  — hover preview, mobile card, "Next project"
```

They're detected at build time; until then a typographic tile is shown. For galleries, add files anywhere under `public/images/work/<slug>/` and list them in that project's `gallery: [{ src: "/images/work/<slug>/1.webp", alt: "…" }]`.

## SpaceAR frames

The scroll sequence currently uses generated placeholder frames. To use a real video (5–8 s):

```bash
rm public/sequences/spacear/*.webp
ffmpeg -i spacear.mp4 -vf "fps=24,scale=1600:-1" -c:v libwebp -quality 80 public/sequences/spacear/%04d.webp
```

Then update `featured.sequence` in `site.ts`:

- `frames`: the number of files.
- `width` / `height`: the frame size.
- `focusX`: the horizontal point to keep in view on narrow screens (0 = left, 1 = right).

Aim for ~120–150 frames and under ~25 KB each. Mobile loads every other frame, and nothing loads until the section is near.

---

## Deploying (Vercel)

The project `portfolio` on the Hobby plan is linked to this repo:

- **Production = `main`:** every merge deploys to https://danishmalhi.vercel.app.
- **Every PR gets a preview deployment.** Previews sit behind Vercel login (Standard Protection), so test them while logged in, or measure after merge on the production URL.
- **Canonical / OG / sitemap URLs** use the production domain automatically. If you add a custom domain later, set `NEXT_PUBLIC_SITE_URL=https://your-domain` in Vercel.

### Environment variables (Vercel → portfolio → Settings → Environment Variables)

| Name                   | Value                            | Notes                                                                                     |
| ---------------------- | -------------------------------- | ----------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | API key from resend.com/api-keys | Mark as **Sensitive**. Production (+ Preview if you want the form on previews)            |
| `CONTACT_TO_EMAIL`     | Where messages arrive            | Without a verified domain, must be **your Resend account email**                          |
| `CONTACT_FROM_EMAIL`   | Optional verified sender         | Leave unset until you verify a custom domain in Resend (`*.vercel.app` can't be verified) |
| `NEXT_PUBLIC_SITE_URL` | Optional                         | Only needed with a custom domain                                                          |

Redeploy after changing variables (Deployments → ⋯ → Redeploy). Locally, put the same keys in `.env.local`; it's gitignored, and `.env.example` lists them.

### Analytics

`@vercel/analytics` and `@vercel/speed-insights` are installed. Enable both in Vercel → portfolio → **Analytics** and **Speed Insights**; the free Hobby tiers are enough.

---

## Notes on performance & accessibility

- PageSpeed (mobile, production): **Performance 100, Accessibility 100, Best Practices 100, SEO 100** (LCP 1.1 s, TBT 10 ms, CLS 0).
- **Initial JS** on `/` is ~150 KB gzip:
  - GSAP and Lenis load after first paint (`src/lib/gsap-loader.ts`, `src/hooks/useGsap.ts`).
  - Lenis only loads for mouse/trackpad users.
  - The SpaceAR engine, contact form, work filters and menu load on demand.
- **No preloader on mobile.** On desktop it plays once per session.
- **Reduced motion:** no preloader, no smooth scroll, no cursor, static marquees, instant transitions, all content visible.
- **Every internal link is a plain `<a>`:** `PageTransition` routes them client-side site-wide (modified/middle clicks stay native).
