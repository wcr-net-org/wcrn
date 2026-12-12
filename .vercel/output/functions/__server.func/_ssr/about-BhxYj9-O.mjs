import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { n as useFounders } from "./use-content-Du4KRs5M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BhxYj9-O.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	const founders = useFounders();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "About",
			title: "Field-first conservation, built by the next generation",
			description: "WCRN connects interns, researchers, and community observers into a single network for documenting and protecting wildlife."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-wcrn grid gap-10 py-16 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border bg-card p-8 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Mission"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-2xl font-bold",
						style: { fontFamily: "var(--font-display)" },
						children: "Turn curiosity into conservation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed",
						children: "We support young researchers and community observers with the structure, mentorship, and platform they need to contribute meaningful data and stories about the natural world."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border bg-card p-8 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Vision"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-2xl font-bold",
						style: { fontFamily: "var(--font-display)" },
						children: "A globally connected community for wildlife."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed",
						children: "A world where every observation matters — where field notes, photographs, and student research build one shared, living record of biodiversity."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t",
			style: {
				backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
				borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-wcrn py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-heading mt-2",
					children: "The team behind WCRN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-8 md:grid-cols-2",
					children: founders.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border bg-card p-6 shadow-sm",
						children: [
							f.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: f.imageUrl,
								alt: f.name,
								loading: "lazy",
								className: "aspect-square w-full max-w-[220px] rounded-md object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": true,
								className: "grid aspect-square w-full max-w-[220px] place-items-center rounded-md text-xs font-semibold uppercase tracking-wider",
								style: {
									backgroundColor: "color-mix(in oklab, var(--brand-accent) 20%, var(--brand-cream))",
									color: "var(--brand-green)"
								},
								children: "Photo placeholder"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 text-xl font-bold",
								style: { color: "var(--brand-green)" },
								children: f.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: f.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed opacity-80",
								children: f.bio ?? "Short bio placeholder — 1–3 sentences on background, focus areas, and what they contribute to WCRN."
							})
						]
					}, f.id))
				})]
			})
		})
	] });
}
//#endregion
export { AboutPage as component };
