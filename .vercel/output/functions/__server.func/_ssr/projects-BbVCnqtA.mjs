import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { i as useProjects } from "./use-content-Du4KRs5M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects-BbVCnqtA.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectsPage() {
	const projects = useProjects();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Projects",
		title: "What we're building",
		description: "Ongoing and upcoming initiatives run by the WCRN network."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-wcrn py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
			children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-lg border bg-card p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
						style: p.status === "Ongoing" ? {
							backgroundColor: "color-mix(in oklab, var(--brand-accent) 18%, transparent)",
							color: "var(--brand-accent)"
						} : {
							backgroundColor: "color-mix(in oklab, var(--brand-dark) 12%, transparent)",
							color: "var(--brand-dark)"
						},
						children: p.status
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 text-xl font-bold leading-snug",
						style: { color: "var(--brand-green)" },
						children: p.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed",
						children: p.description
					})
				]
			}, p.id))
		})
	})] });
}
//#endregion
export { ProjectsPage as component };
