# WCRN native email forms — setup and deployment

This is a merge-only patch for the uploaded `wcrn(1).zip` source. Do not replace the repository or its entire `src` folder. The homepage, hero, gallery image rendering, routes, Vercel configuration and package lockfiles are unchanged. No additional npm dependencies are needed.

## 1. Configure Cloudflare Turnstile

In the Cloudflare dashboard, open Turnstile and add a widget. Use a name such as **WCRN Submission Forms**, choose Managed mode, and add the hostnames on which you will actually submit forms:

- `wildlifeconservationresearchnetwork.org`
- `www.wildlifeconservationresearchnetwork.org`
- `wcrn-alpha.vercel.app` (only if you also use this testing address)

Use bare hostnames, without `https://`, slash or path. Keep pre-clearance disabled. Copy the site key and secret key separately. Do not publish the secret. The widget is displayed on the last form step; the server verifies every token including its action and hostname. Official guide: https://developers.cloudflare.com/turnstile/get-started/

## 2. Vercel environment variables

Use WCRN's official website project, Settings > Environment Variables. Set Production. For a preview deployment, configure its environment separately and explicitly allow its hostname in both Turnstile and `WCRN_FORMS_ALLOWED_HOSTS`.

| Name | Type | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Secret | Existing sending-access API key |
| `WCRN_FORMS_FROM` | Config | `WCRN Forms <submissions@mail.wildlifeconservationresearchnetwork.org>` |
| `WCRN_FORMS_TO` | Config | `wcr.net.org@gmail.com` |
| `TURNSTILE_SITE_KEY` | Config | Turnstile public site key |
| `TURNSTILE_SECRET_KEY` | Secret | Turnstile private secret key |
| `WCRN_FORMS_ENABLED` | Config | `true` when the owner approves the questions and privacy notice and is ready to test/accept submissions |
| `WCRN_FORMS_ALLOWED_HOSTS` | Config (optional) | Comma-separated exact hostnames, default `wildlifeconservationresearchnetwork.org,www.wildlifeconservationresearchnetwork.org,wcrn-alpha.vercel.app` |

Retain `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`. All secrets are read only on the server. The previous `WCRN_FORMS_SECRET` and `WCRN_FORMS_SCRIPT_URL` are no longer used and can be removed after migration. The new backend uses the same `/api/wcrn-forms?kind=...` endpoint.

## 3. Merge and build

Extract the patch and copy its `src`, `sanity` and `tests` directories into their counterparts in the official Git working copy, replacing matching files only. Keep all other files. On macOS, if the extracted `WCRN-native-forms` folder is beside your repository, open the terminal **inside the repository** and use:

```bash
cp -R ../WCRN-native-forms/src/. src/
cp -R ../WCRN-native-forms/sanity/. sanity/
cp -R ../WCRN-native-forms/tests/. tests/
cp ../WCRN-native-forms/WCRN-RESEND-SETUP.md .
bun run build
bun --test tests/native-forms.test.mjs tests/public-links.test.mjs
```

The folder path may differ depending on where you unzip. The tests mock external services, so no email or DNS changes occur. Alternatively, Node 22+ supports `node --experimental-strip-types --test tests/native-forms.test.mjs tests/public-links.test.mjs`.

After the build succeeds:

```bash
git add src/components/embedded-form.tsx src/components/turnstile-widget.tsx src/lib/native-form-schema.ts src/lib/forms-gateway.server.ts sanity/schemas/index.ts sanity/schemas/siteSettings.ts sanity/schemas/submissionForm.ts tests/native-forms.test.mjs WCRN-RESEND-SETUP.md
git commit -m "Add native WCRN forms and Resend email delivery"
git push
```

Verify Vercel deploys the new commit. If environment variables were added after that deployment, redeploy again. Never commit `.env` files or API keys.

## 4. Edit questions through Sanity (optional)

Built-in starter questions work without creating CMS documents once the environment is configured. They are proposed questions, not imported from the existing Google Forms. Review them and approve them before enabling. Name and email are built in; Gallery always requires a photograph and permission to share it. All three forms require a processing acknowledgement and Turnstile verification.

To enable editing in Studio, deploy the existing Studio with the new schema from the repository:

```bash
cd sanity
npm ci
npm run build
npm run deploy
```

Use the existing Sanity project and existing Studio hostname. If the CLI prompts for authorization, use the authorized WCRN Sanity account. Do not create a second dataset or project. The existing site settings and external form URLs remain intact. If your existing Studio is already deployed through Git, use that pipeline instead.

In Studio open **Submission Forms**, create one document for the desired form, choose Join Us, Stories or Gallery, enter the form title, introduction, confirmation message and all additional questions. For each question choose the type (short text, long text, dropdown, single choice or multiple choice), required status, help text and answer choices where applicable. Publish the document. The website uses the published definition on the next form load without a new Vercel deployment. Published overrides replace the entire list of additional questions; reproduce the starter fields you want to keep. Limit to 15 extra questions per form. If duplicates are published, the form becomes unavailable (with the external fallback if present). To close a form, publish its document with Accept submissions off; do not delete the document, because deletion restores the built-in starter form when the global flag is enabled. Set `WCRN_FORMS_ENABLED=false` and redeploy to disable all native email forms. This does not disable the external fallback; close those separately if necessary.

Sanity is a public content dataset. Store only question definitions there, never applicant responses, keys or private data. The server reads the published definition directly without CDN caching and rejects submissions made against an outdated version.

### Starter questions

- Join Us: country or region (optional), contribution type (research internship, field volunteering, community contribution, other), motivation, relevant experience (optional).
- Stories: story title, general region (optional), story text.
- Gallery: species/subject, general region (optional), observation date (optional), photographer credit, description (optional), one photograph (required), permission to share and review (required).

## 5. Test the deployed site

Open the JSON endpoints (replace the hostname if you are using an approved test hostname):

- https://www.wildlifeconservationresearchnetwork.org/api/wcrn-forms?kind=join
- https://www.wildlifeconservationresearchnetwork.org/api/wcrn-forms?kind=stories
- https://www.wildlifeconservationresearchnetwork.org/api/wcrn-forms?kind=gallery

`ready` means configuration and CMS schema were read. It does not verify delivery credentials. `unconfigured` means the feature flag, keys, sender, recipient or allowed hostname is missing; `closed` means a published form is disabled; `error` means a service or CMS definition could not be read. A public site key in the response is expected; secret keys must never appear.

Submit one clearly labelled dummy response per form through the UI, including a small non-sensitive JPEG/PNG/WebP for Gallery. Check WCRN's Gmail inbox and spam folder, Resend's Emails view (delivery status), the reply-to address and attachment. Check invalid email, missing fields, expired verification and phone layout. The success screen means the email provider accepted the request, not that Gmail delivered it; confirm inbox delivery separately. Repeated attempts with unchanged content and reference reuse Resend's idempotency key (within its retention period). Do not reload or change answers when retrying an uncertain result unless necessary; duplicates can still occur across sessions. There is no separate durable submission database.

Gallery accepts one image up to 3,000,000 bytes (3 MB); total request limit in the app is 3.4 MB. Images are checked by MIME and file signature, not fully decoded or malware scanned; use your organization's attachment review practices. Original metadata may remain in attachments. Do not collect precise locations of vulnerable wildlife or identifying photographs of people. Only publish approved content manually. Vercel's default request limit is 4.5 MB: https://vercel.com/docs/functions/limitations

Turnstile and a honeypot reduce spam but are not a complete rate-limit or abuse-prevention system. Monitor Resend limits and delivery logs; consider a Cloudflare rate-limit rule for POST requests to `/api/wcrn-forms`. Review the processing notice and applicable privacy rules, restrict inbox and Resend account access, and define a retention/deletion policy before accepting real personal data. Resend and Gmail handle submitted content; it is not written into Sanity or a separate website database.

## 6. Rollback and testing scope

If email setup is incomplete, the UI shows the existing public external form link, if valid. If the new code needs to be rolled back, revert the patch commit with Git (do not force push). The original external form links are not overwritten. The old Apps Script gateway is replaced in `forms-gateway.server.ts`; no Google authorization is necessary.

Automated tests: 11 new native-form tests plus 4 pre-existing URL tests passed with mocked Sanity, Turnstile and Resend. TypeScript found no diagnostics in the new/changed website files but reported an existing `src/routes/__root.tsx` error-component type mismatch. No production build could run here because uploaded dependencies contain macOS native bindings rather than Linux binaries. Sanity Studio build and live browser/email delivery have not been verified. Run the builds above on your Mac before publishing.
