import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/page-header-BdriijrC.js
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ eyebrow, title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b",
		style: {
			backgroundColor: "color-mix(in oklab, var(--brand-cream) 60%, white)",
			borderColor: "color-mix(in oklab, var(--brand-dark) 12%, transparent)"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wcrn py-14 md:py-20",
			children: [
				eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-4xl font-bold md:text-5xl",
					style: {
						fontFamily: "var(--font-display)",
						color: "var(--brand-green)"
					},
					children: title
				}),
				description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
					children: description
				}),
				children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children
				})
			]
		})
	});
}
//#endregion
export { PageHeader as t };
