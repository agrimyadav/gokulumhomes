# Gokulum Homes

The website for Gokulum Homes, family-run builders of luxury builder floors in DLF Phase I and Phase IV, Gurugram, since 1990.

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis. Every page is static. It is ready for Vercel.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run media        # re-process photos and video (needs ffmpeg)
```

- `/` is the home page; `/homes/<slug>` is one page per home.
- `/styleguide` shows the colours, type, buttons and motion (hidden from search engines).

---

## How to add a new home

You only touch two things: a folder of photos and one list.

1. **Photos.** Make a folder named after the home in `public/media/`, in lower case with dashes, for example `public/media/the-courtyard-house-dlf-phase-i/`. Put the photos in it as `cover.jpg`, `gallery-01.jpg`, `gallery-02.jpg` and so on. Use large originals (at least 2000px on the long side) where you can: only those open to full screen. Smaller photos are shown inside a thin frame instead.
   *Optional, for a developer:* add the originals to `source-media/` and to the list in `scripts/process-media.mjs`, then run `npm run media`. This resizes them and creates the soft loading placeholders.
2. **Words.** Open `content/projects.ts`. Copy one whole entry (from `{` to `},`), paste it where you want the home to appear in the list, and change:
   - `slug`: the folder name from step 1. It becomes the web address `/homes/<slug>`.
   - `name`, `area` (e.g. `"DLF Phase I"`), `summary` (one sentence), `intro` (one paragraph).
   - `facts`: write `ON_REQUEST` for anything you don't want to publish.
   - `highlights` (two or three short phrases), `features` (a list).
   - `cover` and `gallery`: each photo needs a file path and a short description of the room (`alt`) for people using screen readers.
   - To make it the newest home, give it `latest: true` and remove `latest` from the old one.
3. Save, then deploy (push to GitHub; Vercel publishes automatically). The new page, the home-page chapter, the enquiry dropdown, the sitemap and the search-engine data all update by themselves.

Company details, contact numbers, services and testimonials are all in `content/site.ts`.

---

## Enquiry form (Formspree)

All forms post to `/api/enquire` (`app/api/enquire/route.ts`). It checks the details, drops spam (a hidden "honeypot" field), and forwards them to Formspree.

1. Create a form at [formspree.io](https://formspree.io) that delivers to `info@gokulumhomes.com`.
2. Copy its ID (the part after `/f/`).
3. Set `FORMSPREE_FORM_ID` in Vercel → Project → Settings → Environment Variables, and locally in `.env.local` (see `.env.example`).

Without the variable, the form shows a calm message pointing to Call and WhatsApp, so no enquiry is silently lost.

**Switching to Resend later:** replace only the `deliver()` function in `app/api/enquire/route.ts`. Validation is shared in `lib/enquiry.ts`.

---

## Deploying to Vercel

1. Push this branch to GitHub and import the repository in Vercel. Vercel detects Next.js; no build settings are needed.
2. Add `FORMSPREE_FORM_ID` (above).
3. Point `gokulumhomes.com` at Vercel (Vercel → Domains). `site.url` in `content/site.ts` is already `https://gokulumhomes.com`; it drives the canonical URLs, the sitemap and the Open Graph links.
4. After the first deploy, submit `https://gokulumhomes.com/sitemap.xml` in Google Search Console.

Node 22 or newer (set in `package.json` → `engines`; Vercel uses its latest supported version).

---

## Media

- `public/media/` holds the web-ready files. They are committed and deployed.
- `source-media/latest/` holds the original WhatsApp photos and videos of Gokulum Luxera, untouched (12 MB, committed; never deployed).
- `source-media/projects/` holds the older homes' originals (229 MB). It is **not committed**. They are in git history on the `master` branch under `static/images/perojects/`. To restore them: `git checkout master -- static/images/perojects`, then copy each `projectN` folder into `source-media/projects/`.

`MEDIA.md` lists every asset, its source, and what was trimmed, cropped or dropped.

**Hero video swap:** the hero currently uses the clean 8-second walk-through. When the client sends the caption-free reel, add it to `videos` in `scripts/process-media.mjs`, run `npm run media`, and change `video.src` for `gokulum-luxera` in `content/projects.ts`. Nothing else changes.

---

## Structure

```
app/                 pages, metadata, sitemap, robots, /api/enquire
components/home/     the home page, section by section
components/project/  lightbox
components/layout/   header, footer, menus, enquiry form and panel, page transitions, cursor, motion root
components/ui/       Img, LoopVideo, Lines (line-rise heading), CountUp, icons
content/             ← all the words: site.ts, projects.ts, nav.ts (+ generated media-manifest.json)
lib/                 gsap and scroll helpers, enquiry validation, SEO / JSON-LD
scripts/             process-media.mjs
```

**Design tokens** (colours, type scale, spacing, easing) are CSS variables in `app/globals.css` → `@theme`, available as Tailwind classes (`bg-ivory`, `text-taupe-ink`, `text-h1`, `ease-gk`).

**Motion safety.** Reveal animations only hide content when `<html>` has the `.motion` class, which a tiny script adds before first paint. If the app hasn't started within 4 seconds, the class is removed and everything shows. With `prefers-reduced-motion` there is no intro, no pinning and no scrubbing, only simple fades. Without JavaScript, everything is visible and usable.

---

## TODO(client): placeholders to confirm

Search the code for `TODO(client)`. In one place:

| # | Item | Where | Shown on the site as |
|---|---|---|---|
| 1 | **Names of the five older homes.** Working titles: The Park Residence, The Classic Residence, The Terrace Residence, The Garden Residence, The Triplex | `content/projects.ts` (`placeholderName: true`) | The working titles |
| 2 | **Terrace vs Garden Residence:** the old site describes them almost identically. What sets them apart (block, floors, year)? Kept both for now. | `content/projects.ts` | Two separate homes |
| 3 | **Configuration, size and status** of every home | `content/projects.ts` → `facts` | "On request" |
| 4 | **Gokulum Luxera's features:** confirm and add (lift, parking, rooftop, etc.). Current list is only what is visible in the media. | `content/projects.ts` | Current list |
| 5 | **"Two" vs "three" generations:** the brief says three; the known facts (Amarjeet Yadav → Agrim Yadav) support two. Site says two. | `content/site.ts` → `about.heading` | "Two generations." |
| 6 | **Office PIN code** (122002 assumed) | `content/site.ts` | In search-engine data only |
| 7 | **Office hours** | `content/site.ts` | "Visits by appointment" |
| 8 | **Exact map coordinates** (approximate now) | `content/site.ts` → `geo` | In search-engine data only. The map itself searches the address. |
| 9 | **Triplex photographs** (renders today, labelled as such) | `public/media/the-triplex-dlf-phase-i/` | "Architectural visualisation" |
| 10 | **Caption-free hero reel** | see "Hero video swap" | The walk-through video |
| 11 | **More and higher-resolution photos** of the Garden Residence (960px today) | `public/media/garden-residence-dlf-phase-i/` | Framed, not full-bleed |
| 12 | **Formspree form ID** | Vercel env `FORMSPREE_FORM_ID` | Form asks people to call or WhatsApp instead |
| 13 | Twitter/Facebook were dropped; add URLs to `site.social` if wanted | `content/site.ts` | Instagram only |

Confirmed and in use: phone and WhatsApp +91 98995 69126, 25+ homes delivered, Instagram `@gokulumhomes`, Gokulum Luxera in DLF Phase IV.

---

## Quality checks (last run)

Production build, Lighthouse with mobile emulation and simulated slow 4G:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/homes/gokulum-luxera` | 99 | 100 | 100 | 100 | 2.3 s | 0 |
| `/homes/classic-residence-dlf-phase-i` | 98 | 100 | 100 | 100 | 2.4 s | 0 |
| `/homes/the-triplex-dlf-phase-i` | 98 | 100 | 100 | 100 | 2.3 s | 0 |
| `/` (desktop preset) | 99 | 100 | 100 | 100 | 0.4 s | 0 |

Tested with scripts in headless Chrome: reduced motion (no intro, no pinning, content visible), JavaScript disabled (all content visible), the mobile menu (opens, closes with Esc), the enquiry panel (opens with the home prefilled, inline validation, focus on the first error, failure message, closes with Esc), the lightbox from the keyboard (Enter opens, arrow keys move, Esc closes and returns focus), and page transitions. Screenshots were checked at 390px and 1440px.

**Still to test by hand:** a full keyboard-only pass (skip link, focus trap in the menu),  video autoplay on iOS Safari (Low Power Mode shows the poster still, by design), and a real Formspree submission once the ID is set.

The optional WebGL hover effect was not added. Every page meets the performance targets without it, and the brief allowed skipping it.
