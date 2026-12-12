# WCRN maintenance update

## What changed
- Research cards on Home and Research share one accessible clickable component. The Sanity query now includes `paperUrl`. An old record containing only a URL in `excerpt` is supported without displaying the raw link. Missing summaries and links are handled honestly. All six topic filters have been restored.
- The homepage loads the existing JPEG poster immediately (the previous path used `.jpg` rather than `.jpeg`), then fades the video in only when playback begins. Reduced-motion users see the poster. Removed the nonexistent WebM source. The MP4 is now 1280×720, H.264, fast-start, without an audio track, approximately 4.9 MB (previously 20.3 MB).
- Join Us, Stories and Gallery use the same inline form component. Research's existing Apply now link still leads to the internal Join Us route. There are no submission forms on the other routes. Existing Google/Microsoft Forms owns the questions, validation and response storage; the website does not duplicate or store responses.
- Homepage social links use the same Sanity settings as the footer; invalid/placeholder URLs fall back to the existing configured defaults.

## CMS setup (required)
In Sanity Studio, open **Research Paper → Algae—the last hope against Pollution**. Move the existing document URL from **Short summary** to **Research paper link**; enter an accurate 1–3 sentence summary from the paper itself, then publish. The site can read the old link in the meantime. No paper abstract was available in the supplied code, so no invented summary was added. Repeat for any other affected entries.

Open **Site Settings** and set the following fields:
- Join Us — Google or Microsoft Forms URL (`joinFormUrl`)
- Submit a Story — Google or Microsoft Forms URL (`submitStoryFormUrl`)
- Submit a Capture — Google or Microsoft Forms URL (`submitCaptureFormUrl`)

Google: publish the form for intended respondents, choose Embed HTML, and copy only the iframe `src` URL (a full `https://docs.google.com/forms/d/e/.../viewform?embedded=true` link). A full public `viewform` URL also works. Microsoft: Collect responses → Embed; copy the iframe `src` (full HTTPS `.../Pages/ResponsePage.aspx?id=...&embed=true`). Use a public respondent form, not an editor, collaboration, results or shortened sharing URL. The default application link currently ends in `/closedform`; replace it with an open form. Missing, closed and unsupported URLs display an unavailable message rather than a broken link. If a provider closes a normal respondent URL or requires sign-in, its own message appears inside the iframe. File-upload questions can require sign-in or prevent public embedding; test the actual Gallery form and adjust its settings/questions if necessary. Ensure applicants can see the form's privacy notice and know which organization receives the response. This version embeds the providers' own interface, rather than recreating their fields in React; it is not a custom submission API.

Check Instagram URL and LinkedIn URL in Site Settings, publish the settings and confirm both accounts are the official WCRN accounts. The current defaults were taken from the existing source, not independently verified.

## Local verification and deployment
Use the existing Bun workflow and lockfile (Node 22+ for the standalone tests):

```sh
bun install --frozen-lockfile
bun run dev
bun run build
node --experimental-strip-types --test tests/public-links.test.mjs
```

Review the website on desktop and mobile. Check that clicking the research card opens the correct paper; topic filters work; the hero image remains visible on slow network and the video plays afterward; both social buttons open official accounts; each actual form renders and an authorized test response reaches the provider. Do not submit real applicant data in testing. Confirm the correct link sharing permissions. Deploy the updated Sanity schema through your usual Studio workflow if you want the new editor descriptions/validation. The existing schema fields are unchanged, so the website is backwards compatible.

Copy the changed files into your existing Git repository or use this source ZIP as a working copy. The ZIP deliberately excludes Git metadata, dependencies, and generated Sanity cache. Do not overwrite your Git history or force-push. Commit to a branch and review before deploying. Production was not changed by this update.
