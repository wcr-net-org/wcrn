# Wildlife Hub

Build a website for WCRN — Wildlife Conservation & Research Network, a non-profit wildlife conservation and research organization. A full PRD is attached — read it fully before generating anything, and follow it as the source of truth for content structure, brand, and requirements.

Project summary

A clean, professional, mobile-first marketing/content website (not an app) with a lightweight CMS-driven content layer for three sections that get updated weekly by a non-technical founder: Research, Stories, and Gallery. No user accounts, no login for visitors, no payment/donation flow.

Brand

Colors: Primary Dark #243319 (nav/header/footer), Primary Green #2b3d1f (section headings/accents), Accent Green #4a6b34 (buttons/highlights), Cream #f3ecd9 (page background/cards)

Headings: bold, condensed sans-serif. Body: clean sans-serif (Inter or Helvetica Neue style)

Logo will be supplied as a PNG — leave a clearly marked placeholder slot top-left in the nav and in the footer

Aesthetic: clean, minimal, professional, nature/conservation feel — NOT generic AI stock-photo placeholders. Use simple illustrative placeholders or solid-color blocks with labels until real photos are supplied, never fake stock imagery that looks AI-generated.

No heavy animations. Subtle transitions only.

Pages (8, in a sticky forest-dark-green top nav)

Home — Hero with tagline "A global community documenting, researching, and protecting wildlife." Teaser sections pulling highlights from Research, Stories, Gallery, and Projects. Social links.

About — Mission statement, vision statement, a Founders section (two founders: name + title, photo placeholder).

Research — Card/grid of intern research papers. Each card: title, author name, date, topic tag (Marine / Megafauna / Birds / etc., filterable if easy to add). CTA at the bottom: "Join as a Research Intern" linking to the Join Us page.

Stories — Grid/list of intern experience stories and community wildlife-capture stories. Each entry: title, author/role tag, short excerpt, "read more". CTA: "Submit a Story".

Gallery — Photo/video grid of community-submitted wildlife captures. Each entry: species name, location, date, photographer credit. CTA: "Submit a Wildlife Capture".

Projects — Cards for WCRN projects, each with a status badge (Ongoing / Upcoming), title, short description.

Resources — A clean list of external links (name, short description, external-link icon) to: IUCN Red List, WWF, GBIF, Kaggle Ecology Datasets, Google Scholar, UNEP, National Geographic. Links open in a new tab.

Join Us — A CTA section that embeds a Google Form (use an iframe placeholder with a clearly marked {{GOOGLE_FORM_EMBED_URL}} variable I will fill in) for internship/volunteer applications.

Content management (important)

Research, Stories, and Gallery entries need to be addable/editable by a non-technical founder without touching code, on a weekly basis. Set this up using a headless CMS (Sanity preferred for its generous free tier and clean editor UI; Contentful is an acceptable alternative). Model three content types matching the fields above (Research paper, Story, Gallery entry), plus a Project and a Founder content type. Do not build a custom database/admin panel from scratch for this — use the CMS's own dashboard.

Technical requirements

Fully responsive, mobile-first (majority of traffic will arrive from Instagram on phones)

Sticky top navigation bar, fixed on scroll

Fast page loads — Research and Gallery pages will grow over time with images/PDFs, so use lazy-loading images, pagination or "load more", and optimized image formats

Footer with: Instagram link, LinkedIn link, and a contact email (placeholder {{CONTACT_EMAIL}} — do not hardcode a real address yet, see security notes)

No custom accounts, login, or payment/donation integration — explicitly out of scope for this build

Security requirements — please implement all of these, no exceptions

This site will publicly display community-submitted content and an organizational contact point, so:

No API keys, CMS tokens, or secrets anywhere in client-side/frontend code. All CMS/API credentials must be stored as server-side environment variables, never committed to the repo or shipped to the browser.

No public write access to the CMS or any database. All Research/Stories/Gallery content is entered by the founder via the CMS's private dashboard only — do not build any public-facing upload or submission endpoint that writes directly to the CMS/database without a moderation step.

If a public "submit a story/capture" form is added later, it must go to a private, unpublished review queue by default — never auto-publish user-submitted content.

Do not expose or link the CMS admin/login URL anywhere on the public site — it should be a separate, unlinked path known only to the founder.

Contact email in the footer: render it in a way that resists basic scraping (e.g., don't output the raw address as plain visible text/mailto in the initial HTML; construct it client-side or route through a simple contact form instead) — use the {{CONTACT_EMAIL}} placeholder for now.

All embeds (Google Form, Instagram, YouTube) must load over HTTPS only, no mixed content.

Sanitize/escape any dynamically rendered CMS content to prevent XSS — never render raw unsanitized HTML from CMS fields.

Keep dependencies to well-maintained, minimal packages — no unused or unaudited third-party libraries.

Enforce HTTPS across the deployed site.

Hosting

Deploy in a way that works on Vercel or Netlify's free tier, with no custom domain required initially (should work fine on the platform's default subdomain, and be easy to attach a custom domain later without a rebuild).

What I'll provide separately

Logo PNG

Real founder names/titles/photos

Real Research/Stories/Gallery content (to be entered via the CMS once set up)

The actual Google Form embed URL

The confirmed contact email

Please ask me clarifying questions if anything above is ambiguous before generating the full app, and flag anything in my request that would be a security risk so we can fix it together.

# Product Requirements Document (PRD)
## Wildlife Conservation & Research Network (WCRN) — Website

**Version:** 2.0 (Consolidated — supersedes v1, now based on the founder's official Website Development Brief)
**Date:** July 27, 2026
**Status:** Draft for review

> **Note on this revision:** The founder's brief is lighter-weight and more concrete than the v1 assumptions. Notably: **no donation/payment feature is requested**, and the "Join Us" flow uses an **embedded Google Form** rather than a custom application backend with accounts. This version reflects the founder's brief as source of truth. Discrepancies and open questions are flagged in Section 11.

---

## 1. Background & Context

WCRN is a global, youth-led non-profit initiative focused on wildlife conservation through community-submitted research, storytelling, and documentation. The website's job is to be the credible "front door" for the organization — showcasing intern research, community wildlife stories/photos, ongoing projects, and a simple path for new people to join.

## 2. Goals

- Present a professional, trustworthy public presence for WCRN
- Showcase intern research papers and community stories/gallery content
- Make it easy for a **non-technical founder** to add new content weekly without touching code
- Keep the build lightweight, fast, mobile-first (most traffic from Instagram), and low/no-cost to host

## 3. Brand Identity

**Colors**
| Name | Hex | Usage |
|---|---|---|
| Primary Dark | `#243319` | Navigation bar, headers, footer |
| Primary Green | `#2b3d1f` | Section headings, accents |
| Accent Green | `#4a6b34` | Buttons, highlights |
| Cream/Background | `#f3ecd9` | Page background, cards |

**Typography**
- Headings: Bold, condensed sans-serif
- Body: Clean sans-serif (Inter, Helvetica Neue, or similar)

**Logo**
- Provided separately as PNG
- Used top-left in nav bar and in footer

## 4. Site Structure & Navigation

Sticky top nav, forest dark green (`#243319`), 8 pages:

1. Home
2. About
3. Research
4. Stories
5. Gallery
6. Projects
7. Resources
8. Join Us

## 5. Page-by-Page Requirements

### Home
- Hero section, tagline: *"A global community documenting, researching, and protecting wildlife."*
- Highlights/teasers pulling from Research, Stories, Gallery, Projects
- Links to social channels

### About
- Mission statement
- Vision statement
- Founders section (name + title, two founders)

### Research
- Grid of published intern research papers
- Each entry: title, author name, date, topic tag (Marine / Megafauna / Birds / etc.)
- CTA at bottom: "Join as a Research Intern" → links to Join Us

### Stories
- Intern experience stories + community wildlife-capture stories
- Each entry: title, author/role tag, short excerpt (with link to full story)
- CTA: "Submit a Story"

### Gallery
- Photo/video grid of community-submitted wildlife captures
- Each entry: species name, location, date, photographer credit
- CTA: "Submit a Wildlife Capture"

### Projects
- Cards for ongoing/upcoming WCRN projects
- Each card: status badge (Ongoing/Upcoming), title, short description

### Resources
- Curated external link list (name, short description, external-link icon):
  - IUCN Red List, WWF, GBIF, Kaggle Ecology Datasets, Google Scholar, UNEP, National Geographic

### Join Us
- CTA button → embedded Google Form for internship/volunteer applications
- No custom account system or application backend required for v1

## 6. Technical Requirements

- Fully mobile responsive (mobile-first — majority of traffic arrives from Instagram)
- Sticky top navigation, fixed on scroll
- Embedded Google Form on Join Us page
- Footer: Instagram link, LinkedIn link, contact email
- Fast loading, since Gallery/Research will grow over time with images and PDFs (image optimization, lazy loading, pagination required)
- No heavy animations — clean, minimal, professional
- **No generic AI stock-photo placeholders** — use real or clearly-labeled placeholder content until real assets are supplied

## 7. Content Management (Critical Requirement)

The founder is **non-technical** and needs to add new Research, Stories, and Gallery entries **weekly** without editing code.

**Recommendation: Headless CMS (Sanity or Contentful, free tier)**
- Founder gets a simple web dashboard (no code) to add/edit/remove entries
- Structured content types map directly to Research / Stories / Gallery fields above
- Free tier comfortably covers a small nonprofit's traffic and content volume
- Scales cleanly if WCRN later wants a custom "Submit a Story/Capture" public form with a moderation queue

**Alternative: Google Sheets as a backend**
- Lower setup effort, zero cost, founder already comfortable with Sheets
- Works fine at small scale but is harder to scale, has weaker structure/validation, and is more prone to accidental breakage (a deleted row/column can break the live site) — moderation is manual by nature

Given the founder's stated priority (something reliable, weekly updates, non-technical), a **headless CMS is the recommended default**, with Google Sheets as an acceptable fallback if budget/setup time is the deciding factor. This should be confirmed before build (see Open Questions).

## 8. Hosting & Domain

- **Hosting:** Vercel or Netlify (free tier is sufficient for this scope — static/CMS-driven site, no heavy backend)
- **Domain:** None required for v1; site should work on the platform's default subdomain, with a custom domain added later without a rebuild
- **Estimated ongoing cost (v1, low-traffic nonprofit site):**
  - Hosting: $0/month (free tier)
  - CMS (Sanity/Contentful free tier): $0/month
  - Google Form: $0/month
  - Domain (when added later): ~$12–20/year
  - **Total ongoing: ~$0/month until traffic/content volume outgrows free tiers**
- Development cost depends on the build approach (agency vs. AI vibe-coding platform vs. freelance) — out of scope for this PRD to quote, but flagged as an Open Question for the founder's budget expectations.

## 9. Security & Data-Protection Requirements

Since this site will accept community submissions and display contact info publicly, the build **must avoid these common leak/abuse vectors**:

1. **No secrets in client-side code.** CMS API tokens, any private keys, or credentials must live in environment variables on the server/hosting platform — never hard-coded in frontend JS or committed to a public Git repo.
2. **Google Form for Join Us keeps PII off WCRN's own infrastructure** — applicant data is stored in Google's system, not a custom database, which reduces the site's own attack surface. Access to the underlying Form/Sheet responses should be restricted to the founder's account only (not "anyone with the link").
3. **Moderation before publish.** If Stories/Gallery ever accept direct public submissions (vs. the founder manually adding via CMS), submissions must land in a private review queue — never auto-publish — to prevent spam, inappropriate content, or malicious file uploads appearing live.
4. **File upload safety.** Research PDFs and Gallery images should be uploaded only by the admin/founder through the CMS (not via an open public upload endpoint), and the CMS's built-in file-type/size validation should be relied on rather than a custom uploader, to avoid arbitrary file upload vulnerabilities.
5. **Contact email exposure.** Displaying a raw email in the footer invites scraping/spam bots. Recommend either a lightweight obfuscation technique (e.g., rendered via JS rather than raw `mailto:` text) or routing general inquiries through a simple contact form that emails the founder, keeping the public-facing address harder to harvest.
6. **HTTPS only**, no mixed content (all embeds — Google Form, Instagram, YouTube — loaded over HTTPS).
7. **Rate limiting / spam protection** (e.g., a CAPTCHA on the Google Form, which Google Forms supports natively) to prevent bot spam on submissions.
8. **No admin routes or CMS login exposed/linked from the public site** — CMS dashboard access should be a separate, unlinked URL known only to the founder/admin.
9. **Regular backups** of CMS content (most headless CMS free tiers retain version history; confirm export capability so content isn't a single point of failure).
10. **Dependency hygiene** — if built with a framework (React/Next.js etc.), keep dependencies updated; the vibe-coding platform should be asked not to include unused/unaudited third-party packages.

## 10. Sitemap

```
Home
About
Research (→ CTA: Join Us)
Stories (→ CTA: Submit a Story)
Gallery (→ CTA: Submit a Wildlife Capture)
Projects
Resources
Join Us (→ Embedded Google Form)
```

## 11. Open Questions / Discrepancies to Confirm with Founder

1. **Donations:** The founder's brief does not mention a donation/payment feature at all, unlike the earlier draft — confirm whether donations are out of scope for v1 or were simply omitted from this brief.
2. **Contact email mismatch:** The brief lists the footer email as `wcr.net.otg@gmail.com` in Section 4, but signs off with `wcrn.network@gmail.com`. Confirm which is correct before launch.
3. **CMS choice:** Confirm headless CMS (recommended) vs. Google Sheets backend — see Section 7 tradeoffs.
4. **Stories/Gallery submission flow:** Will the public ever submit directly (needing a moderation queue), or will the founder always manually curate and enter content via the CMS?
5. **Founders section:** Need names, titles, and photos/bios for the About page.
6. **Existing HTML prototype:** The founder mentioned a clickable HTML reference prototype will be shared separately — this should be treated as a structural/content reference only, not final design, per the brief.
7. **Budget/timeline for development** — needed to finalize hosting/CMS tier choice and whether a custom domain is purchased at launch.

## 12. Milestones

| Phase | Deliverable |
|---|---|
| Phase 1 | Confirm open questions (CMS choice, donation scope, email) |
| Phase 2 | Set up CMS content models (Research, Stories, Gallery, Projects, Founders) |
| Phase 3 | Build all 8 pages per brand identity + content specs |
| Phase 4 | Wire up Google Form embed, social links, security hardening (Section 9) |
| Phase 5 | QA on mobile (priority), performance pass on Gallery/Research pages, launch |

---

*This PRD consolidates the founder's official Website Development Brief with the earlier planning draft. Where they conflicted, the founder's brief took precedence, and conflicts are logged in Section 11 for confirmation before build.*

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://wcrn.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d58ff3c0-2fcf-45ed-838c-0a44b80427bf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
