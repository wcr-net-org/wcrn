import { t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { n as sanityClient, r as urlFor, t as isSanityConfigured } from "./sanity-Bq912Ej5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-content-Du4KRs5M.js
var demoResearch = [];
var demoStories = [];
var demoGallery = [];
var demoProjects = [];
var demoFounders = [];
var TOPIC_TAGS = [
	"Marine",
	"Megafauna",
	"Birds",
	"Herpetology",
	"Botany",
	"Ecology"
];
/**
* Content hooks. Each hook queries Sanity via GROQ; if Sanity is not
* configured, a query errors, or the result is empty, the bundled demo
* content is returned so the site never renders a blank section.
*/
var QUERY_OPTS = {
	staleTime: 300 * 1e3,
	gcTime: 1800 * 1e3,
	retry: 1,
	refetchOnWindowFocus: false
};
function fallback(remote, demo) {
	return Array.isArray(remote) && remote.length > 0 ? remote : demo;
}
var RESEARCH_GROQ = `*[_type == "research"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  title,
  author,
  "date": coalesce(date, _createdAt),
  topic,
  excerpt,
  paperUrl
}`;
function useResearch() {
	return fallback(useQuery({
		queryKey: ["sanity", "research"],
		queryFn: async () => await sanityClient.fetch(RESEARCH_GROQ) ?? [],
		enabled: isSanityConfigured,
		...QUERY_OPTS
	}).data, demoResearch);
}
var STORY_GROQ = `*[_type == "story"] | order(_createdAt desc){
  "id": _id,
  title,
  author,
  role,
  excerpt
}`;
function useStories() {
	return fallback(useQuery({
		queryKey: ["sanity", "stories"],
		queryFn: async () => await sanityClient.fetch(STORY_GROQ) ?? [],
		enabled: isSanityConfigured,
		...QUERY_OPTS
	}).data, demoStories);
}
var GALLERY_GROQ = `*[_type == "galleryEntry"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  species,
  location,
  "date": coalesce(date, _createdAt),
  photographer,
  colorSeed,
  image
}`;
var FALLBACK_TINT = "hsl(140 30% 40%)";
function useGallery() {
	return fallback(useQuery({
		queryKey: ["sanity", "gallery"],
		queryFn: async () => {
			return (await sanityClient.fetch(GALLERY_GROQ) ?? []).map((r) => ({
				id: r.id,
				species: r.species,
				location: r.location,
				date: r.date,
				photographer: r.photographer,
				colorSeed: r.colorSeed ?? FALLBACK_TINT,
				imageUrl: r.image ? urlFor(r.image) ?? void 0 : void 0
			}));
		},
		enabled: isSanityConfigured,
		...QUERY_OPTS
	}).data, demoGallery);
}
var PROJECT_GROQ = `*[_type == "project"] | order(_createdAt desc){
  "id": _id,
  title,
  status,
  description
}`;
function useProjects() {
	return fallback(useQuery({
		queryKey: ["sanity", "projects"],
		queryFn: async () => await sanityClient.fetch(PROJECT_GROQ) ?? [],
		enabled: isSanityConfigured,
		...QUERY_OPTS
	}).data, demoProjects);
}
var FOUNDER_GROQ = `*[_type == "founder"] | order(coalesce(order, 999) asc, _createdAt asc){
  "id": _id,
  name,
  title,
  bio,
  image
}`;
function useFounders() {
	return fallback(useQuery({
		queryKey: ["sanity", "founders"],
		queryFn: async () => {
			return (await sanityClient.fetch(FOUNDER_GROQ) ?? []).map((r) => ({
				id: r.id,
				name: r.name,
				title: r.title,
				bio: r.bio,
				imageUrl: r.image ? urlFor(r.image) ?? void 0 : void 0
			}));
		},
		enabled: isSanityConfigured,
		...QUERY_OPTS
	}).data, demoFounders);
}
//#endregion
export { useResearch as a, useProjects as i, useFounders as n, useStories as o, useGallery as r, TOPIC_TAGS as t };
