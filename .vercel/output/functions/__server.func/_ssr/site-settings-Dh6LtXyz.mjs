import { t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { n as sanityClient, r as urlFor, t as isSanityConfigured } from "./sanity-Bq912Ej5.mjs";
import { r as socialUrl } from "./public-links-DDM9MUFJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-settings-Dh6LtXyz.js
var defaultSiteSettings = {
	logoUrl: "/favicon.ico",
	contactEmail: "wcr.net.org@gmail.com",
	instagramUrl: "https://www.instagram.com/wcrn.official/",
	linkedinUrl: "https://www.linkedin.com/company/wildlife-conservation-research-network/posts/?feedView=all",
	joinFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeANog-OuZiV-7g_GnAne6HXP6yj1rpNwdOKOKKBLIhLmihVQ/closedform"
};
var SETTINGS_GROQ = `*[_type == "siteSettings"][0]{
  logo,
  contactEmail,
  instagramUrl,
  linkedinUrl,
  joinFormUrl,
  submitStoryFormUrl,
  submitCaptureFormUrl
}`;
function clean(value) {
	const v = value?.trim();
	return v && v.length > 0 ? v : void 0;
}
function useSiteSettings() {
	const r = useQuery({
		queryKey: ["sanity", "siteSettings"],
		queryFn: async () => await sanityClient.fetch(SETTINGS_GROQ) ?? null,
		enabled: isSanityConfigured,
		staleTime: 300 * 1e3,
		gcTime: 1800 * 1e3,
		retry: 1,
		refetchOnWindowFocus: false
	}).data;
	if (!r) return defaultSiteSettings;
	return {
		logoUrl: (r.logo ? urlFor(r.logo) || void 0 : void 0) || defaultSiteSettings.logoUrl,
		contactEmail: clean(r.contactEmail) ?? defaultSiteSettings.contactEmail,
		instagramUrl: socialUrl(clean(r.instagramUrl), "instagram") ?? defaultSiteSettings.instagramUrl,
		linkedinUrl: socialUrl(clean(r.linkedinUrl), "linkedin") ?? defaultSiteSettings.linkedinUrl,
		joinFormUrl: clean(r.joinFormUrl) ?? defaultSiteSettings.joinFormUrl,
		submitStoryFormUrl: clean(r.submitStoryFormUrl) ?? defaultSiteSettings.submitStoryFormUrl,
		submitCaptureFormUrl: clean(r.submitCaptureFormUrl) ?? defaultSiteSettings.submitCaptureFormUrl
	};
}
//#endregion
export { useSiteSettings as t };
