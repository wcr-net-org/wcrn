import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, n as QueryClientProvider, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as useSiteSettings } from "./site-settings-Dh6LtXyz.mjs";
import { i as Instagram, n as Menu, r as Linkedin, t as X } from "../_libs/lucide-react.mjs";
import { _ as createRootRouteWithContext, d as HeadContent, g as createFileRoute, h as lazyRouteComponent, m as Outlet, p as createRouter, u as Scripts, v as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-kNvQZs3Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DZ0pqjQw.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var NAV_ITEMS = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/research",
		label: "Research"
	},
	{
		to: "/stories",
		label: "Stories"
	},
	{
		to: "/gallery",
		label: "Gallery"
	},
	{
		to: "/projects",
		label: "Projects"
	},
	{
		to: "/resources",
		label: "Resources"
	},
	{
		to: "/join",
		label: "Join Us"
	}
];
function SiteNav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { logoUrl } = useSiteSettings();
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 w-full border-b border-black/10 backdrop-blur",
		style: { backgroundColor: "color-mix(in oklab, var(--brand-dark) 96%, transparent)" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wcrn flex h-16 items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3",
					onClick: () => setOpen(false),
					children: [logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logoUrl,
						alt: "WCRN logo",
						className: "h-9 w-9 rounded-sm object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": true,
						className: "grid h-9 w-9 place-items-center rounded-sm text-[10px] font-bold uppercase tracking-widest",
						style: {
							backgroundColor: "var(--brand-cream)",
							color: "var(--brand-dark)"
						},
						children: "Logo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg font-bold tracking-wide",
						style: {
							color: "var(--brand-cream)",
							fontFamily: "var(--font-display)"
						},
						children: "WCRN"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-1 lg:flex",
					children: NAV_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						activeOptions: { exact: item.to === "/" },
						className: "rounded-md px-3 py-2 text-sm font-medium transition-colors",
						style: { color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" },
						activeProps: { style: {
							color: "var(--brand-cream)",
							backgroundColor: "color-mix(in oklab, var(--brand-cream) 12%, transparent)"
						} },
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": open ? "Close menu" : "Open menu",
					className: "grid h-10 w-10 place-items-center rounded-md lg:hidden",
					style: { color: "var(--brand-cream)" },
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 22 })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "lg:hidden",
			style: { backgroundColor: "var(--brand-dark)" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-wcrn flex flex-col py-2",
				children: NAV_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					onClick: () => setOpen(false),
					activeOptions: { exact: item.to === "/" },
					className: "rounded-md px-3 py-3 text-base font-medium",
					style: { color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" },
					activeProps: { style: {
						color: "var(--brand-cream)",
						backgroundColor: "color-mix(in oklab, var(--brand-cream) 12%, transparent)"
					} },
					children: item.label
				}, item.to))
			})
		})]
	});
}
function SiteFooter() {
	const { logoUrl, contactEmail, instagramUrl, linkedinUrl } = useSiteSettings();
	const [email, setEmail] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setEmail(contactEmail);
	}, [contactEmail]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 border-t border-black/20",
		style: {
			backgroundColor: "var(--brand-dark)",
			color: "var(--brand-cream)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wcrn grid gap-10 py-14 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logoUrl,
						alt: "WCRN logo",
						className: "h-10 w-10 rounded-sm object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": true,
						className: "grid h-10 w-10 place-items-center rounded-sm text-[10px] font-bold uppercase tracking-widest",
						style: {
							backgroundColor: "var(--brand-cream)",
							color: "var(--brand-dark)"
						},
						children: "Logo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xl font-bold tracking-wide",
						style: { fontFamily: "var(--font-display)" },
						children: "WCRN"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xs text-sm opacity-80",
					children: "Wildlife Conservation & Research Network, a global community documenting, researching, and protecting wildlife."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold uppercase tracking-widest",
					style: {
						color: "var(--brand-cream)",
						opacity: .7,
						fontFamily: "var(--font-sans)"
					},
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/research",
							className: "opacity-85 hover:opacity-100",
							children: "Research"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/stories",
							className: "opacity-85 hover:opacity-100",
							children: "Stories"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/gallery",
							className: "opacity-85 hover:opacity-100",
							children: "Gallery"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/projects",
							className: "opacity-85 hover:opacity-100",
							children: "Projects"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/join",
							className: "opacity-85 hover:opacity-100",
							children: "Join Us"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold uppercase tracking-widest",
						style: {
							color: "var(--brand-cream)",
							opacity: .7,
							fontFamily: "var(--font-sans)"
						},
						children: "Connect"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: instagramUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-label": "Instagram",
							className: "opacity-85 hover:opacity-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { size: 20 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: linkedinUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-label": "LinkedIn",
							className: "opacity-85 hover:opacity-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { size: 20 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-sm opacity-80",
						children: [
							"Contact:",
							" ",
							email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									window.location.href = `mailto:${email}`;
								},
								className: "underline underline-offset-4 hover:opacity-100",
								children: email
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-60",
								children: "loading…"
							})
						]
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-wcrn flex flex-col items-center justify-between gap-2 py-6 text-xs opacity-70 md:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Wildlife Conservation & Research Network"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Built with care for wild places." })]
			})
		})]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[70vh] items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold",
					style: { fontFamily: "var(--font-display)" },
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
						style: {
							backgroundColor: "var(--brand-accent)",
							color: "var(--brand-cream)"
						},
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[70vh] items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium",
						style: {
							backgroundColor: "var(--brand-accent)",
							color: "var(--brand-cream)"
						},
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "WCRN — Wildlife Conservation & Research Network" },
			{
				name: "description",
				content: "A global community documenting, researching, and protecting wildlife. Explore intern research, community stories, and wildlife captures."
			},
			{
				name: "author",
				content: "WCRN"
			},
			{
				property: "og:title",
				content: "WCRN — Wildlife Conservation & Research Network"
			},
			{
				property: "og:description",
				content: "A global community documenting, researching, and protecting wildlife."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
			]
		})
	});
}
var $$splitComponentImporter$7 = () => import("./routes-Cv4URsem.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({
		links: [{
			rel: "preload",
			as: "image",
			href: "/hero-poster.jpeg"
		}],
		meta: [
			{ title: "WCRN" },
			{
				name: "description",
				content: "A global community documenting, researching, and protecting wildlife. Read intern research, community stories, and view submitted wildlife captures."
			},
			{
				property: "og:title",
				content: "WCRN — Wildlife Conservation & Research Network"
			},
			{
				property: "og:description",
				content: "A global community documenting, researching, and protecting wildlife."
			}
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./about-BhxYj9-O.mjs");
var Route$7 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About WCRN" },
		{
			name: "description",
			content: "WCRN's mission, vision, and the founders behind the network. A youth-led non-profit for wildlife conservation and research."
		},
		{
			property: "og:title",
			content: "About WCRN — Our Mission & Founders"
		},
		{
			property: "og:description",
			content: "Mission, vision, and founders of WCRN."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./gallery-B1DSP312.mjs");
var Route$6 = createFileRoute("/gallery")({
	head: () => ({ meta: [
		{ title: "Gallery" },
		{
			name: "description",
			content: "Community-submitted wildlife captures curated by WCRN. Species, location, date, and photographer credit for every entry."
		},
		{
			property: "og:title",
			content: "Gallery — WCRN Wildlife Captures"
		},
		{
			property: "og:description",
			content: "Community-submitted wildlife captures curated by WCRN."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./join-reJhyfsH.mjs");
var Route$5 = createFileRoute("/join")({
	head: () => ({ meta: [
		{ title: "Join Us" },
		{
			name: "description",
			content: "Apply to join WCRN as a research intern, field volunteer, or community contributor."
		},
		{
			property: "og:title",
			content: "Join Us — WCRN Internships & Volunteering"
		},
		{
			property: "og:description",
			content: "Apply to join the WCRN network."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./projects-BbVCnqtA.mjs");
var Route$4 = createFileRoute("/projects")({
	head: () => ({ meta: [
		{ title: "Projects" },
		{
			name: "description",
			content: "Ongoing and upcoming WCRN projects: atlases, journals, and youth training programs."
		},
		{
			property: "og:title",
			content: "Projects — WCRN Initiatives"
		},
		{
			property: "og:description",
			content: "Current and upcoming WCRN conservation projects."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./research-kA1bcnGy.mjs");
var Route$3 = createFileRoute("/research")({
	head: () => ({ meta: [
		{ title: "Research" },
		{
			name: "description",
			content: "Read intern-led research papers from WCRN across marine, megafauna, birds, and more."
		},
		{
			property: "og:title",
			content: "Research — WCRN Intern Papers"
		},
		{
			property: "og:description",
			content: "Intern-led research papers published through WCRN."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./resources-ppP2Q7jb.mjs");
var Route$2 = createFileRoute("/resources")({
	head: () => ({ meta: [
		{ title: "Resources" },
		{
			name: "description",
			content: "Curated conservation and research resources: IUCN Red List, WWF, GBIF, Kaggle datasets, Google Scholar, UNEP, and more."
		},
		{
			property: "og:title",
			content: "Resources — WCRN Conservation Links"
		},
		{
			property: "og:description",
			content: "Curated conservation and research links."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var BASE_URL = "";
var Route$1 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = [
		`<?xml version="1.0" encoding="UTF-8"?>`,
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
		...[
			{
				path: "/",
				changefreq: "weekly",
				priority: "1.0"
			},
			{
				path: "/about",
				changefreq: "monthly",
				priority: "0.7"
			},
			{
				path: "/research",
				changefreq: "weekly",
				priority: "0.9"
			},
			{
				path: "/stories",
				changefreq: "weekly",
				priority: "0.9"
			},
			{
				path: "/gallery",
				changefreq: "weekly",
				priority: "0.9"
			},
			{
				path: "/projects",
				changefreq: "monthly",
				priority: "0.7"
			},
			{
				path: "/resources",
				changefreq: "monthly",
				priority: "0.6"
			},
			{
				path: "/join",
				changefreq: "monthly",
				priority: "0.7"
			}
		].map((e) => [
			`  <url>`,
			`    <loc>${BASE_URL}${e.path}</loc>`,
			e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
			e.priority ? `    <priority>${e.priority}</priority>` : null,
			`  </url>`
		].filter(Boolean).join("\n")),
		`</urlset>`
	].join("\n");
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var $$splitComponentImporter = () => import("./stories-CxppUm9p.mjs");
var Route = createFileRoute("/stories")({
	head: () => ({ meta: [
		{ title: "Stories" },
		{
			name: "description",
			content: "Intern experiences and community wildlife-encounter stories from the WCRN network."
		},
		{
			property: "og:title",
			content: "Stories — WCRN Field Voices"
		},
		{
			property: "og:description",
			content: "Field stories from interns and the WCRN community."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$8.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$9
	}),
	AboutRoute: Route$7.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$9
	}),
	GalleryRoute: Route$6.update({
		id: "/gallery",
		path: "/gallery",
		getParentRoute: () => Route$9
	}),
	JoinRoute: Route$5.update({
		id: "/join",
		path: "/join",
		getParentRoute: () => Route$9
	}),
	ProjectsRoute: Route$4.update({
		id: "/projects",
		path: "/projects",
		getParentRoute: () => Route$9
	}),
	ResearchRoute: Route$3.update({
		id: "/research",
		path: "/research",
		getParentRoute: () => Route$9
	}),
	ResourcesRoute: Route$2.update({
		id: "/resources",
		path: "/resources",
		getParentRoute: () => Route$9
	}),
	SitemapDotxmlRoute: Route$1.update({
		id: "/sitemap.xml",
		path: "/sitemap.xml",
		getParentRoute: () => Route$9
	}),
	StoriesRoute: Route.update({
		id: "/stories",
		path: "/stories",
		getParentRoute: () => Route$9
	})
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
