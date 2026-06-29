# CLAUDE.md — Studio Fantiq

This file tells Claude Code everything it needs to build and maintain the Studio Fantiq website consistently. Read this in full before making any edits.

---

## About the Project

**Studio Fantiq** is a motion graphics studio that makes high-quality, 60-second motion graphic videos for SaaS companies. The site exists to showcase video work and convert visitors into discovery calls.

- **What we sell:** 60-second motion graphic videos for SaaS companies, in three flavors:
  1. **Intro Video** — a short brand/product introduction
  2. **Product Launch Video** — built to drive a launch moment (announcing a new product or feature)
  3. **Service Explainer Video** — a more detailed walkthrough of what a product/service does
- **Who it's for:** SaaS founders and marketing teams who need conversion-focused motion graphics, not generic screen recordings.
- **Primary CTA:** Book a call (placeholder link until a real booking link — e.g. Calendly — is provided).
- **No pricing anywhere on the site.** Do not add a pricing section, pricing table, or any $ figures. If asked to add pricing later, check back with the user first — this is an explicit decision, not an oversight.
- **Live URL:** TODO — fill in once deployed to GitHub Pages (e.g. `https://USERNAME.github.io/studio-fantiq/`) or a custom domain.
- **GitHub repo URL:** TODO — fill in once the repo is created.

### Inspiration / reference site
[addxstudio.com](https://addxstudio.com/) — a motion design agency for SaaS/coaching. We're taking inspiration from its structure (hero video, work grid, "how it works" steps, testimonials, closing CTA) but **not** copying its copy, pricing, or visual identity verbatim. Studio Fantiq should have its own voice and look.

---

## Tech Stack

- **Plain HTML / CSS / vanilla JS.** No build step, no framework, no bundler.
- No package.json, no node_modules — this is intentional. Keep it that way unless the user explicitly asks to migrate to a framework.
- Video embeds use the standard YouTube iframe embed (`https://www.youtube.com/embed/VIDEO_ID`), not the `/watch?v=` link.
- Fonts loaded via Google Fonts `<link>` tag in `<head>` (see Typography below).
- Icons: inline SVG only (no icon font/library dependency) to keep the project framework-free.

---

## Project File Structure

```
studio-fantiq/
├── index.html              # Home page — hero, work grid, how it works, testimonials, CTA
├── work.html                # (optional, future) full portfolio page if the grid outgrows the homepage
├── css/
│   └── style.css            # All styles live here — single stylesheet, organized by section
├── js/
│   └── main.js               # Nav toggle, scroll behavior, any lightbox/modal logic for videos
├── assets/
│   └── images/                # Logo, og-image, any static images (thumbnails are pulled from YouTube, see below)
├── .github/
│   └── workflows/
│       └── deploy.yml         # Auto-deploy to GitHub Pages on push to main
├── .gitignore
└── CLAUDE.md                  # This file
```

New pages go at the project root as `name.html` and get a corresponding link added to the nav in **every** HTML file (since there's no shared header/include mechanism in plain HTML — see "What Never to Change" for how to handle this safely).

---

## Brand & Design System

Studio Fantiq does not have official colors/fonts locked in yet. Below is a proposed starting system inspired by the reference site's confident, dark, editorial feel — adjust if the user provides specific brand assets, but **do not drift from whatever palette is set without flagging it to the user first.**

### Color Palette (proposed — confirm with user before finalizing)

| Name | Hex | Usage |
|---|---|---|
| `--color-bg` | `#0B0B0E` | Primary background (near-black) |
| `--color-bg-alt` | `#141417` | Section alternation / card backgrounds |
| `--color-text` | `#F5F5F2` | Primary text on dark background |
| `--color-text-muted` | `#9A9A9F` | Secondary/supporting text |
| `--color-accent` | `#7C5CFF` | Primary accent (CTAs, links, highlights) — placeholder violet, swap if user has a brand color |
| `--color-accent-alt` | `#FF5C5C` | Secondary accent for tags/labels (e.g. "Product Launch" pill) |
| `--color-border` | `#26262B` | Dividers, card borders |

All colors must be defined as CSS custom properties in `:root` at the top of `style.css` — never hardcode hex values inline in HTML or scattered through CSS rules.

### Typography

- **Display/headings:** `Bricolage Grotesque` or similar bold geometric sans (TODO: confirm exact font once chosen — placeholder for now). Loaded via Google Fonts.
- **Body text:** `Inter` for body copy and UI text.
- Headings are large, tight line-height, slightly negative letter-spacing — matching the confident, editorial tone of the reference site.
- Italic styling is used for emphasis words within headlines (e.g. "We make *launch* videos...") — replicate this pattern with `<em>` tags styled via CSS, not manual font-style tricks.

### Logo

- TODO: no logo file exists yet. Until one is provided, use a text wordmark: "Studio Fantiq" in the display font, full weight.
- Once a logo file is added, place it at `assets/images/logo.svg` (or `.png`) and reference it consistently in the nav and footer — same file, never a different cropped/resized variant.

### Layout Conventions

- Max content width: `1200px`, centered with `margin: 0 auto`, side padding `24px` on mobile / `48px` on desktop.
- Section vertical padding: `96px` desktop / `64px` mobile — generous whitespace, not cramped.
- Section background alternates between `--color-bg` and `--color-bg-alt` to create visual rhythm down the page (matching the reference site's section-by-section structure).

### Button / CTA Styles

Define one primary and one secondary button class in CSS — do not invent new button styles per section.

```css
.btn-primary {
  background: var(--color-accent);
  color: var(--color-bg);
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  display: inline-block;
}

.btn-secondary {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  display: inline-block;
}
```

### Recurring UI Patterns

- **Category pill/tag** — small rounded label on each video card reading "Intro Video" / "Product Launch Video" / "Service Explainer" — use `--color-accent-alt` background at low opacity, small caps or uppercase text.
- **Section eyebrow** — small uppercase label above each section heading (e.g. "OUR WORK", "HOW IT WORKS", "TESTIMONIALS"), styled in `--color-text-muted`, letter-spaced.

---

## Navbar & Footer

### Navbar
- Logo/wordmark on the left, links in the center or right, primary CTA button ("Book a Call") on the far right.
- Links: Home, Work, How It Works, Testimonials (anchor links to homepage sections, since this is a single-page-first site).
- Mobile: hamburger toggle controlled by `js/main.js`, collapses into a full-width dropdown/overlay.
- **No pricing link in the nav** — this matches the no-pricing rule for the whole site.

### Footer
- Studio Fantiq wordmark/logo.
- Social links: TODO — user has not provided Instagram/YouTube/Twitter/LinkedIn links yet. Leave as placeholder `#` hrefs with a visible `<!-- TODO: add real social link -->` comment until provided. Do not invent URLs.
- Contact: TODO — no email or location provided yet. Leave placeholder with comment.
- Copyright line: `© 2026 Studio Fantiq. All rights reserved.`

---

## Contact & Social Links

**None have been provided yet.** Every contact/social link in the codebase right now is a placeholder. When the user provides real links, update them in exactly these places and nowhere else:

- Navbar "Book a Call" button → `href` in `index.html` nav AND hero CTA AND closing CTA section (search for `BOOK_CALL_URL` placeholder string across files — every instance must be updated together)
- Footer social icons → `index.html` footer block
- Footer contact email/address → `index.html` footer block

Use a single placeholder token like `BOOK_CALL_URL` so a find-and-replace across the codebase is safe and complete. **Never leave some instances updated and others stale.**

---

## Video Content (Portfolio)

All videos below are real client work links provided by the user. Embed using the YouTube `embed/VIDEO_ID` format, not the raw watch link. Each card needs: thumbnail (use `https://i.ytimg.com/vi/VIDEO_ID/sddefault.jpg` or `maxresdefault.jpg`), a project/client name, and a category tag (Intro / Product Launch / Service Explainer).

**The client/project name and category for each video below are NOT yet provided — these are marked TODO. Do not invent client names or categories. Ask the user before publishing real labels, or leave a generic "Client Project" label with an obvious TODO comment until corrected.**

| # | Video URL | Video ID | Client/Project (TODO) | Category (TODO) |
|---|---|---|---|---|
| 1 | https://www.youtube.com/watch?v=GFJ1z7N0JLU | `GFJ1z7N0JLU` | TODO | TODO |
| 2 | https://www.youtube.com/watch?v=aNSDf9mqvcU | `aNSDf9mqvcU` | TODO | TODO |
| 3 | https://www.youtube.com/watch?v=pJVt1bH69sg | `pJVt1bH69sg` | TODO | TODO |
| 4 | https://www.youtube.com/watch?v=kPM08PK0IfI | `kPM08PK0IfI` | TODO | TODO |
| 5 | https://www.youtube.com/watch?v=3t9NA_aiNxQ | `3t9NA_aiNxQ` | TODO | TODO |
| 6 | https://www.youtube.com/watch?v=2J41E0rV_bw | `2J41E0rV_bw` | TODO | TODO |
| 7 | https://www.youtube.com/watch?v=9VGPaI1uV3w | `9VGPaI1uV3w` | TODO | TODO |
| 8 | https://www.youtube.com/watch?v=x2uLtr7r5ug | `x2uLtr7r5ug` | TODO | TODO |

Embed pattern for each card (use as the standard template, do not vary the iframe params card-to-card):

```html
<div class="work-card">
  <div class="work-card__video">
    <iframe
      src="https://www.youtube.com/embed/GFJ1z7N0JLU?iv_load_policy=3&rel=0&modestbranding=1&playsinline=1"
      title="Client Project Name"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      loading="lazy">
    </iframe>
  </div>
  <div class="work-card__meta">
    <span class="tag">Product Launch Video</span>
    <h3>Client Project Name</h3>
  </div>
</div>
```

Use a CSS grid (2 columns desktop, 1 column mobile) for the work section, matching the reference site's grid layout.

---

## Testimonials

Real client testimonials provided by the user. **Use these exact quotes — do not paraphrase or invent new testimonial copy.** A couple of the source quotes had small typos/incomplete punctuation in the raw input; minor copyediting (closing a stray quotation mark, fixing a duplicated word) is fine, but do not change the substance of what a client said.

1. > "This explainer completely transformed our signup ratio. The real-time overview gave us clarity we never had before."
   **— Radwan Fuvi**, CEO, Sign IN HR

2. > "Booking a demo was effortless. Fantiq walked us through every tool we needed and helped us map it directly to our goals."
   **— Sonia**, Founder, ENOV AI

3. > "I wasn't sure if it was the right fit, but the demo call answered every question. Now we use it daily and our conversion rate is up 40%."
   **— Stephen Ezell**, CEO

4. > "Simple to get started, powerful once you go deeper. The expert we spoke with truly understood our industry and suggested tools we hadn't even considered."
   **— Kevin Sr**, CEO, Sandelia.co

5. > "The project manager gave us a clear overview of where our process was breaking down. Within two weeks we had fixed the gaps and closed 3 major deals."
   **— Eoin Mulligan**, CEO, VirtueFit

6. > "Reach sales now and receive an overview of this software platform from a product expert. Discuss your growth process goals and explore tools to advance them by filling out the form. We will be back in touch to help you start."
   **— John Ezell**, CEO, MusicGPT

**Note on testimonial #3 and #6:** these read more like generic SaaS marketing copy than personal testimonials (no company name on #3; #6 is written as a CTA, not a quote about Studio Fantiq specifically). Flag this to the user — they may want to double check these two before publishing, since #6 in particular doesn't read as a testimonial about our video work at all. Do not silently "fix" the wording to make it sound more like a testimonial — surface the concern instead.

Testimonial section layout: card grid or carousel, headshot placeholder circle (TODO: no headshot images provided — use initials in a colored circle as a placeholder avatar until photos are supplied).

---

## Current Pages

| Route | File path | Description |
|---|---|---|
| `/` | `index.html` | Home — hero, work showcase, how it works, testimonials, closing CTA |

No other pages exist yet. If the work grid grows large, consider splitting into a dedicated `work.html`, but keep everything on `index.html` for now per the single-page structure of the reference site.

---

## How to Add a New Page

1. Duplicate `index.html`'s `<head>` and nav/footer markup into the new file (or extract nav/footer into a JS include pattern — see note below).
2. Add the new page's link to the nav `<ul>` in **every** existing HTML file.
3. Link `css/style.css` and `js/main.js` the same way `index.html` does.
4. Add the new route to the **Current Pages** table above.

> **Future improvement to consider:** once there are 2+ pages, ask the user if they want nav/footer extracted into a JS-injected partial (fetch + innerHTML, no framework needed) so they're not edited in N places. Don't do this preemptively — only when it's actually needed.

---

## Images

- **Video thumbnails:** pulled directly from YouTube's CDN (`https://i.ytimg.com/vi/VIDEO_ID/sddefault.jpg`), no local copies needed.
- **Static images** (logo, OG image, any hero background): stored in `assets/images/`, referenced with relative paths (`assets/images/filename.svg`).
- **OG/social preview image:** TODO — none created yet. Should be added at `assets/images/og-image.png` (1200x630px) and referenced in `<meta property="og:image">` once available.
- Naming convention: lowercase, hyphen-separated (`logo-wordmark.svg`, not `Logo_Wordmark.SVG`).

---

## Code Conventions

- Plain HTML5, semantic tags (`<section>`, `<nav>`, `<footer>`, `<article>` for work cards).
- CSS: BEM-ish naming (`.work-card`, `.work-card__video`, `.work-card__meta`) — keep it consistent with what's already used, don't introduce a second naming convention partway through the file.
- JS: vanilla, no jQuery, no framework. Keep `main.js` organized by feature with comments (`// Mobile nav toggle`, `// Scroll-triggered animations`, etc.)
- No inline `style=""` attributes — every style lives in `style.css`.
- No inline `onclick=""` — attach event listeners in `main.js`.

---

## Running & Building

No build step. To preview locally:

```bash
# from the project root
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser — works fine for plain HTML/CSS/JS with no build tooling.

---

## Deployment

- **Target:** GitHub Pages.
- **Trigger:** push to `main` branch.
- **Workflow file:** `.github/workflows/deploy.yml` — since this is plain HTML/CSS/JS with no build step, the workflow simply deploys the root directory as-is (no `npm install` / `npm run build` steps needed).
- **No environment variables required** — there is no backend, no API keys, no build-time secrets.

Example workflow (plain HTML, no build step):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: .
          publish_branch: gh-pages
```

---

## What NEVER to Change

- **No pricing section, ever** — unless the user explicitly asks for one in a future session. This is a deliberate positioning choice, not a missing feature.
- **Never invent client names, testimonial quotes, or video categories** that weren't provided. Always mark unknowns as TODO and ask rather than guessing.
- **Never replace the real testimonial quotes** in this file with rewritten/paraphrased versions in the actual site copy.
- **The `BOOK_CALL_URL` placeholder token** must be updated everywhere at once, never partially.
- **The video IDs in the table above are real client work** — never swap them for stock/demo video IDs, even temporarily for "testing," without flagging it clearly in a code comment.
- **Don't add social/contact links that weren't provided** — leave placeholders rather than fabricating a plausible-looking email or social handle.

---

## Open Questions for the User (resolve before/while building)

These are gaps Claude Code should ask about rather than silently filling in:

1. Final color palette and font choices — current ones in this doc are proposed placeholders.
2. Client/project name + category (Intro / Launch / Explainer) for each of the 8 videos.
3. Booking link (Calendly or similar) for the "Book a Call" CTA.
4. Real social links (Instagram, YouTube, X, LinkedIn) and contact email for the footer.
5. Logo file, if one exists or is being designed.
6. Whether testimonials #3 and #6 (which read like generic SaaS copy rather than feedback about Studio Fantiq's video work) should be edited, replaced, or dropped.
