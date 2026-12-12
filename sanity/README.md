# WCRN Sanity Studio

Content workspace for the WCRN site. Project `8yfl4y3l`, dataset `production`.

Document types (these match the GROQ queries in `src/lib/use-content.ts`):
`research`, `story`, `galleryEntry`, `project`, `founder`.

## Deploy the Studio (one time)

Run these on your own machine — Sanity requires a browser login to your account:

```bash
cd sanity
npm install
npx sanity login      # opens the browser; use the account that owns 8yfl4y3l
npx sanity deploy     # publishes to https://wcrn.sanity.studio
```

If `wcrn` is already taken, edit `studioHost` in `sanity.cli.ts` and re-run deploy.

## Edit content locally

```bash
cd sanity && npm run dev   # http://localhost:3333
```

## CORS

Allow the site to read content (also one-time, from sanity.io/manage → API → CORS origins),
or via CLI:

```bash
npx sanity cors add https://wcrn.lovable.app --no-credentials
npx sanity cors add "https://*.lovable.app" --no-credentials
```

## Site Settings

The `siteSettings` document type is a **singleton** — create exactly one and keep editing it.
It drives the logo, footer contact email, Instagram/LinkedIn links, and the three
Google Form URLs (Join Us, Submit a Story, Submit a Capture). Any field left blank falls
back to the launch defaults baked into `src/lib/site-settings.ts`.
