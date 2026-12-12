import { t as createClient } from "../_libs/@sanity/client+[...].mjs";
import { t as deprecatedcreateImageUrlBuilder } from "../_libs/sanity__image-url.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sanity-Bq912Ej5.js
/**
* Sanity client for WCRN. Content is authored by the founders in Sanity Studio
* and read from the site with a public, read-only client (no token).
*
* projectId is safe to expose on the client — it's public by design.
* Env override: VITE_SANITY_PROJECT_ID / VITE_SANITY_DATASET.
*/
var projectId = "8yfl4y3l";
var dataset = "production";
var isSanityConfigured = Boolean(projectId);
var sanityClient = createClient({
	projectId,
	dataset,
	apiVersion: "2024-01-01",
	useCdn: true
});
var builder = sanityClient ? deprecatedcreateImageUrlBuilder(sanityClient) : null;
function urlFor(source) {
	if (!builder) return null;
	try {
		return builder.image(source).auto("format").url();
	} catch {
		return null;
	}
}
//#endregion
export { sanityClient as n, urlFor as r, isSanityConfigured as t };
