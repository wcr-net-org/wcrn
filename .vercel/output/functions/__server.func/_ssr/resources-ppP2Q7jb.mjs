import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { a as ExternalLink } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resources-ppP2Q7jb.js
var import_jsx_runtime = require_jsx_runtime();
var RESOURCES = [
	{
		name: "IUCN Red List",
		url: "https://www.iucnredlist.org/",
		description: "The global authority on the extinction risk status of species."
	},
	{
		name: "WWF",
		url: "https://www.worldwildlife.org/",
		description: "World Wildlife Fund — global conservation programs and reports."
	},
	{
		name: "GBIF",
		url: "https://www.gbif.org/",
		description: "Global Biodiversity Information Facility — open species occurrence data."
	},
	{
		name: "Kaggle Ecology Datasets",
		url: "https://www.kaggle.com/datasets?tags=13405-ecology",
		description: "Open ecology datasets for research and student projects."
	},
	{
		name: "Google Scholar",
		url: "https://scholar.google.com/",
		description: "Search academic papers, theses, and citations."
	},
	{
		name: "UNEP",
		url: "https://www.unep.org/",
		description: "United Nations Environment Programme — global environmental policy."
	},
	{
		name: "National Geographic",
		url: "https://www.nationalgeographic.com/animals/",
		description: "Long-form science and wildlife journalism."
	}
];
function ResourcesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Resources",
		title: "Where to go next",
		description: "Trusted external sources for conservation data, research, and reading."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-wcrn py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y rounded-lg border bg-card shadow-sm",
			children: RESOURCES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: r.url,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "flex items-start justify-between gap-4 p-5 transition-colors hover:bg-secondary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-semibold",
					style: { color: "var(--brand-green)" },
					children: r.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: r.description
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					size: 18,
					className: "mt-1 shrink-0",
					style: { color: "var(--brand-accent)" }
				})]
			}) }, r.url))
		})
	})] });
}
//#endregion
export { ResourcesPage as component };
