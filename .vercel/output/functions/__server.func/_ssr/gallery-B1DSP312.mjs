import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { r as useGallery } from "./use-content-Du4KRs5M.mjs";
import { t as useSiteSettings } from "./site-settings-Dh6LtXyz.mjs";
import { t as EmbeddedForm } from "./embedded-form-304aTNlN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-B1DSP312.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 12;
function GalleryPage() {
	const gallery = useGallery();
	const { submitCaptureFormUrl } = useSiteSettings();
	const [shown, setShown] = (0, import_react.useState)(PAGE_SIZE);
	const visible = gallery.slice(0, shown);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Gallery",
			title: "Community wildlife captures",
			description: "Photographs contributed by the WCRN community. Placeholders shown until real submissions are loaded."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-wcrn py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4",
				children: visible.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "overflow-hidden rounded-lg border bg-card shadow-sm",
					children: [g.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: g.imageUrl,
						alt: g.species,
						loading: "lazy",
						className: "aspect-square w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-square w-full",
						style: { backgroundColor: g.colorSeed },
						"aria-label": `Placeholder tile for ${g.species}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								style: { color: "var(--brand-green)" },
								children: g.species
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [
									g.location,
									" · ",
									new Date(g.date).toLocaleDateString(void 0, {
										month: "short",
										day: "numeric",
										year: "numeric"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: ["📷 ", g.photographer]
							})
						]
					})]
				}, g.id))
			}), shown < gallery.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setShown((n) => n + PAGE_SIZE),
					className: "rounded-md border px-5 py-2 text-sm font-semibold",
					style: {
						borderColor: "var(--brand-accent)",
						color: "var(--brand-accent)"
					},
					children: "Load more"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-6 border-t",
			style: {
				backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
				borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-wcrn py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-heading",
						children: "Submit a Wildlife Capture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-xl text-muted-foreground",
						children: "Photographs are reviewed by the WCRN team before appearing in the public gallery."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmbeddedForm, {
							kind: "gallery",
							url: submitCaptureFormUrl,
							title: "WCRN wildlife capture submission form"
						})
					})
				]
			})
		})
	] });
}
//#endregion
export { GalleryPage as component };
