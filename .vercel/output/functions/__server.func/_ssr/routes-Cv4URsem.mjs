import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as useResearch, i as useProjects, o as useStories, r as useGallery } from "./use-content-Du4KRs5M.mjs";
import { t as useSiteSettings } from "./site-settings-Dh6LtXyz.mjs";
import { c as ArrowRight, i as Instagram, r as Linkedin } from "../_libs/lucide-react.mjs";
import { t as ResearchCard } from "./research-card-BsyM8MKB.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cv4URsem.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HeroMedia({ staticBackground = false }) {
	const videoRef = (0, import_react.useRef)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video) return;
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		let visible = true;
		let disposed = false;
		let pending = false;
		let lastError = "";
		video.defaultMuted = true;
		video.muted = true;
		video.playsInline = true;
		video.setAttribute("webkit-playsinline", "");
		video.controls = false;
		const allowed = () => !staticBackground && !motion.matches;
		function attemptPlayback() {
			if (disposed || !allowed() || document.hidden || !visible || pending || !video.paused) return;
			video.muted = true;
			pending = true;
			video.play().then(() => {
				lastError = "";
				if (!disposed && !allowed()) video.pause();
			}).catch((error) => {
				if (disposed) return;
				const name = error instanceof Error ? error.name : String(error);
				if (name !== lastError && name !== "AbortError") {
					console.debug("[WCRN] Background autoplay:", name);
					lastError = name;
				}
			}).finally(() => {
				pending = false;
			});
		}
		function syncPreference() {
			video.autoplay = allowed();
			if (!allowed()) video.pause();
			else attemptPlayback();
		}
		const mediaEvents = [
			"loadedmetadata",
			"loadeddata",
			"canplay"
		];
		mediaEvents.forEach((event) => video.addEventListener(event, attemptPlayback));
		motion.addEventListener("change", syncPreference);
		document.addEventListener("visibilitychange", attemptPlayback);
		window.addEventListener("pageshow", attemptPlayback);
		window.addEventListener("focus", attemptPlayback);
		document.addEventListener("pointerup", attemptPlayback, { passive: true });
		document.addEventListener("keydown", attemptPlayback);
		const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible) attemptPlayback();
		}) : null;
		observer?.observe(video);
		syncPreference();
		return () => {
			disposed = true;
			observer?.disconnect();
			mediaEvents.forEach((event) => video.removeEventListener(event, attemptPlayback));
			motion.removeEventListener("change", syncPreference);
			document.removeEventListener("visibilitychange", attemptPlayback);
			window.removeEventListener("pageshow", attemptPlayback);
			window.removeEventListener("focus", attemptPlayback);
			document.removeEventListener("pointerup", attemptPlayback);
			document.removeEventListener("keydown", attemptPlayback);
			video.pause();
		};
	}, [staticBackground]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/hero-poster.jpeg",
			alt: "",
			fetchPriority: "high",
			className: "absolute inset-0 h-full w-full object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			ref: videoRef,
			src: "/hero.mp4",
			poster: "/hero-poster.jpeg",
			autoPlay: !staticBackground,
			muted: true,
			loop: true,
			playsInline: true,
			controls: false,
			disablePictureInPicture: true,
			preload: "auto",
			tabIndex: -1,
			onError: () => setFailed(true),
			className: `absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${failed || staticBackground ? "hidden" : ""}`
		})]
	});
}
function HomePage() {
	const research = useResearch().slice(0, 3);
	const stories = useStories().slice(0, 2);
	const gallery = useGallery().slice(0, 6);
	const projects = useProjects().slice(0, 3);
	const { instagramUrl, linkedinUrl } = useSiteSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-brand-dark",
			style: { color: "var(--brand-cream)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroMedia, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "absolute inset-0",
					style: { background: "linear-gradient(135deg, color-mix(in oklab, var(--brand-dark) 82%, transparent) 0%, color-mix(in oklab, var(--brand-dark) 55%, transparent) 55%, color-mix(in oklab, var(--brand-green) 55%, transparent) 100%)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wcrn relative py-24 md:py-32",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							style: { color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" },
							children: "Wildlife Conservation & Research Network"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 max-w-4xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl",
							style: {
								fontFamily: "var(--font-display)",
								color: "var(--brand-cream)",
								textShadow: "0 2px 24px color-mix(in oklab, var(--brand-dark) 60%, transparent)"
							},
							children: "A global community documenting, researching, and protecting wildlife."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-2xl text-lg opacity-90",
							children: "WCRN is a youth-led non-profit connecting interns, researchers, and everyday observers into one field-first network for the natural world."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/join",
								className: "inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-[1px]",
								style: {
									backgroundColor: "var(--brand-cream)",
									color: "var(--brand-dark)"
								},
								children: ["Join the network ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/research",
								className: "inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold",
								style: {
									borderColor: "color-mix(in oklab, var(--brand-cream) 40%, transparent)",
									color: "var(--brand-cream)"
								},
								children: "Explore research"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
			eyebrow: "Latest research",
			title: "Intern-led papers from the field",
			cta: {
				to: "/research",
				label: "All research"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-3",
				children: research.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchCard, { paper: r }, r.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
			eyebrow: "Stories",
			title: "Voices from the field",
			cta: {
				to: "/stories",
				label: "All stories"
			},
			tone: "cream-deep",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: ["— ", s.author]
						})
					]
				}, s.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
			eyebrow: "Gallery",
			title: "Recent community captures",
			cta: {
				to: "/gallery",
				label: "Open gallery"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6",
				children: gallery.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "overflow-hidden rounded-md",
					children: [g.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: g.imageUrl,
						alt: g.species,
						loading: "lazy",
						decoding: "async",
						className: "aspect-square w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-square w-full",
						style: { backgroundColor: g.colorSeed },
						role: "img",
						"aria-label": `Image unavailable for ${g.species}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 truncate text-xs text-muted-foreground",
						children: g.species
					})]
				}, g.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
			eyebrow: "Projects",
			title: "What the network is working on",
			cta: {
				to: "/projects",
				label: "All projects"
			},
			tone: "cream-deep",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-3",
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
							className: "mt-3 text-lg font-semibold leading-snug",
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
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-wcrn py-16 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Follow along"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-heading mt-2",
					children: "Field notes daily on our socials"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: instagramUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { size: 16 }), " Instagram"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: linkedinUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { size: 16 }), " LinkedIn"]
					})]
				})
			]
		})
	] });
}
function SectionShell({ eyebrow, title, cta, children, tone = "cream" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b",
		style: {
			backgroundColor: tone === "cream-deep" ? "color-mix(in oklab, var(--brand-cream) 80%, white)" : "var(--brand-cream)",
			borderColor: "color-mix(in oklab, var(--brand-dark) 10%, transparent)"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wcrn py-16 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: eyebrow
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-heading mt-2",
					children: title
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: cta.to,
					className: "inline-flex items-center gap-1 text-sm font-semibold",
					style: { color: "var(--brand-accent)" },
					children: [
						cta.label,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })
					]
				})]
			}), children]
		})
	});
}
//#endregion
export { HomePage as component };
