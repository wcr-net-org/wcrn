import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./page-header-BdriijrC.mjs";
import { a as useResearch, t as TOPIC_TAGS } from "./use-content-Du4KRs5M.mjs";
import { t as ResearchCard } from "./research-card-BsyM8MKB.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/research-kA1bcnGy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 6;
function ResearchPage() {
	const research = useResearch();
	const [topic, setTopic] = (0, import_react.useState)("All");
	const [shown, setShown] = (0, import_react.useState)(PAGE_SIZE);
	const filtered = (0, import_react.useMemo)(() => topic === "All" ? research : research.filter((r) => r.topic === topic), [topic, research]);
	const visible = filtered.slice(0, shown);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Research",
			title: "Intern research papers",
			description: "A growing library of field studies contributed by WCRN research interns. Filter by topic to explore."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-wcrn py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: ["All", ...TOPIC_TAGS].map((t) => {
						const active = t === topic;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": active,
							onClick: () => {
								setTopic(t);
								setShown(PAGE_SIZE);
							},
							className: "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
							style: active ? {
								backgroundColor: "var(--brand-accent)",
								color: "var(--brand-cream)",
								borderColor: "var(--brand-accent)"
							} : {
								backgroundColor: "transparent",
								color: "var(--brand-green)"
							},
							children: t
						}, t);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: visible.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchCard, { paper: r }, r.id))
				}),
				visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-sm text-muted-foreground",
					children: "No papers in this topic yet."
				}),
				shown < filtered.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-8 border-t",
			style: {
				backgroundColor: "color-mix(in oklab, var(--brand-cream) 80%, white)",
				borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-wcrn py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-heading",
						children: "Join as a Research Intern"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-xl text-muted-foreground",
						children: "Contribute a field study to the WCRN library. Applications are reviewed on a rolling basis."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/join",
						className: "mt-6 inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold",
						style: {
							backgroundColor: "var(--brand-accent)",
							color: "var(--brand-cream)"
						},
						children: "Apply now"
					})
				]
			})
		})
	] });
}
//#endregion
export { ResearchPage as component };
