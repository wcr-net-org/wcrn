import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { o as useStories } from "./use-content-Du4KRs5M.mjs";
import { t as useSiteSettings } from "./site-settings-Dh6LtXyz.mjs";
import { t as EmbeddedForm } from "./embedded-form-BdLUbdIF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stories-DPK6hW0V.js
var import_jsx_runtime = require_jsx_runtime();
function StoriesPage() {
	const stories = useStories();
	const { submitStoryFormUrl } = useSiteSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Stories",
			title: "Voices from the field",
			description: "Intern experiences and community wildlife-encounter stories, added weekly."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "container-wcrn py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: stories.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-lg border bg-card p-6 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: s.role
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-xl font-semibold leading-snug",
							style: { color: "var(--brand-green)" },
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed",
							children: s.excerpt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: ["— ", s.author]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm font-semibold",
								style: { color: "var(--brand-accent)" },
								children: "Read more →"
							})]
						})
					]
				}, s.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t",
			style: {
				backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
				borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-wcrn py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-heading",
						children: "Submit a Story"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-xl text-muted-foreground",
						children: "Share your experience with the network. Submissions are reviewed before publishing — nothing goes live automatically."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmbeddedForm, {
							kind: "stories",
							url: submitStoryFormUrl,
							title: "WCRN story submission form"
						})
					})
				]
			})
		})
	] });
}
//#endregion
export { StoriesPage as component };
