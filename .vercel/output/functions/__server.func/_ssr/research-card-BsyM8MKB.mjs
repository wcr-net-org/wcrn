import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as researchPresentation } from "./public-links-DDM9MUFJ.mjs";
import { c as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/research-card-BsyM8MKB.js
var import_jsx_runtime = require_jsx_runtime();
function ResearchCard({ paper }) {
	const { summary, paperUrl } = researchPresentation(paper.excerpt, paper.paperUrl);
	const date = new Date(paper.date);
	const dateLabel = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", {
		month: "short",
		day: "numeric",
		year: "numeric",
		timeZone: "UTC"
	});
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-fit rounded-full bg-brand-accent/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-accent",
			children: paper.topic
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-3 break-words text-lg font-semibold leading-snug text-brand-green",
			children: paper.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 break-words text-sm text-muted-foreground",
			children: [paper.author, dateLabel && ` · ${dateLabel}`]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 flex-1 text-sm leading-relaxed [overflow-wrap:anywhere]",
			children: summary || "A short summary will be available soon."
		}),
		paperUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent group-hover:underline",
			children: [
				"Read research paper ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
					size: 16,
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: " (opens in a new tab)"
				})
			]
		})
	] });
	const classes = "flex h-full min-w-0 flex-col rounded-lg border bg-card p-6 shadow-sm";
	return paperUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: paperUrl,
		target: "_blank",
		rel: "noopener noreferrer",
		className: `${classes} group transition hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent`,
		children: content
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: classes,
		children: content
	});
}
//#endregion
export { ResearchCard as t };
