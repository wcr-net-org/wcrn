import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as respondentLink } from "./public-links-DDM9MUFJ.mjs";
import { a as ExternalLink, c as ArrowRight, o as CircleCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/embedded-form-304aTNlN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fieldClass = "w-full rounded-md border border-black/15 bg-white px-4 py-3 text-base text-brand-dark shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";
var primary = "inline-flex items-center justify-center gap-2 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";
function EmbeddedForm({ url, title, kind }) {
	const endpoint = `/api/wcrn-forms?kind=${kind}`;
	const [schema, setSchema] = (0, import_react.useState)({ status: "loading" });
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [website, setWebsite] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [reload, setReload] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		setSchema({ status: "loading" });
		setAnswers({});
		setStep(0);
		setDone(false);
		setError("");
		fetch(endpoint, {
			signal: controller.signal,
			cache: "no-store"
		}).then((r) => r.json()).then((data) => {
			if (!controller.signal.aborted) setSchema(data);
		}).catch(() => {
			if (!controller.signal.aborted) setSchema({ status: "error" });
		});
		return () => controller.abort();
	}, [endpoint, reload]);
	const fallback = respondentLink(schema.url) ?? respondentLink(url);
	const shell = "mx-auto w-full max-w-xl rounded-xl bg-card px-5 py-9 text-left sm:px-10 sm:py-12";
	if (schema.status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: shell,
		role: "status",
		children: "Loading form…"
	});
	if (schema.status !== "ready") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${shell} text-center`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-2xl font-semibold text-brand-dark",
				children: schema.status === "closed" ? "Submissions are currently closed" : fallback ? title : "Form currently unavailable"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: schema.status === "closed" ? "Please check back when submissions reopen." : fallback ? "Complete the original form securely using the link below." : "Please contact WCRN using the email address in the footer."
			}),
			fallback && schema.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: `${primary} mt-6`,
				href: fallback,
				target: "_blank",
				rel: "noopener noreferrer",
				children: ["Open submission form ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 16 })]
			})
		]
	});
	const pages = Math.max(1, Math.ceil(schema.fields.length / 5));
	const visible = schema.fields.slice(step * 5, (step + 1) * 5);
	const setValue = (id, value) => setAnswers((old) => ({
		...old,
		[id]: value
	}));
	async function submit(event) {
		event.preventDefault();
		if (busy || schema.status !== "ready") return;
		setError("");
		if (visible.some((f) => f.required && !(Array.isArray(answers[f.id]) ? answers[f.id].length : String(answers[f.id] ?? "").trim()))) {
			setError("Please complete every required question.");
			return;
		}
		if (step < pages - 1) {
			setStep(step + 1);
			return;
		}
		setBusy(true);
		try {
			const res = await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					version: schema.version,
					answers,
					website
				})
			});
			const data = await res.json();
			if (res.ok && data.status === "submitted") {
				setDone(true);
				setAnswers({});
			} else if (data.status === "changed") setError("The form has changed. Reload the questions before submitting.");
			else if (data.status === "closed") setError("Submissions are now closed.");
			else if (data.status === "invalid") setError("Please check your answers, including required fields.");
			else setError("We could not confirm submission. Contact WCRN before retrying to avoid duplicate responses.");
		} catch {
			setError("We could not confirm submission. Contact WCRN before retrying.");
		} finally {
			setBusy(false);
		}
	}
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${shell} text-center`,
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
				className: "mx-auto text-brand-accent",
				size: 42
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 text-3xl font-semibold",
				children: "Thank you!"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted-foreground",
				children: "Your response has been submitted to WCRN."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: shell,
		children: [
			pages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-2 text-center text-xs font-semibold uppercase tracking-wider text-brand-accent",
					children: [
						"Step ",
						step + 1,
						" of ",
						pages
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2",
					"aria-hidden": "true",
					children: Array.from({ length: pages }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 flex-1 rounded-full ${i <= step ? "bg-brand-accent" : "bg-black/10"}` }, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-center text-3xl font-bold text-brand-dark",
				children: schema.title || title
			}),
			schema.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 whitespace-pre-wrap text-center text-sm leading-relaxed text-muted-foreground",
				children: schema.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-8 space-y-6",
				onSubmit: submit,
				children: [
					visible.map((f) => {
						const id = `${kind}-${f.id}`;
						const value = answers[f.id] ?? "";
						const heading = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [f.title, f.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: " *"
						})] });
						const help = f.help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: `${id}-help`,
							className: "mb-2 mt-1 text-sm text-muted-foreground",
							children: f.help
						}) : null;
						const described = f.help ? `${id}-help` : void 0;
						if (f.type === "MULTIPLE_CHOICE" || f.type === "CHECKBOX") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							"aria-describedby": described,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "mb-2 font-medium text-brand-dark",
									children: heading
								}),
								help,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: f.options?.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex cursor-pointer items-center gap-3 rounded-md border bg-white px-4 py-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "size-4 accent-[var(--brand-accent)]",
											type: f.type === "CHECKBOX" ? "checkbox" : "radio",
											name: id,
											checked: Array.isArray(value) ? value.includes(option) : value === option,
											onChange: (e) => f.type === "CHECKBOX" ? setValue(f.id, e.target.checked ? [...Array.isArray(value) ? value : [], option] : (Array.isArray(value) ? value : []).filter((v) => v !== option)) : setValue(f.id, option),
											required: f.type === "MULTIPLE_CHOICE" && f.required
										}), option]
									}, option))
								})
							]
						}, id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: id,
								className: "mb-2 block font-medium text-brand-dark",
								children: heading
							}),
							help,
							f.type === "PARAGRAPH_TEXT" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id,
								"aria-describedby": described,
								rows: 5,
								required: f.required,
								maxLength: 1e4,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass
							}) : f.type === "LIST" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id,
								"aria-describedby": described,
								required: f.required,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select an option"
								}), f.options?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id,
								"aria-describedby": described,
								type: "text",
								required: f.required,
								maxLength: 1e3,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass
							})
						] }, id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Website", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							tabIndex: -1,
							autoComplete: "off",
							value: website,
							onChange: (e) => setWebsite(e.target.value)
						})] })
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "alert",
						className: "rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900",
						children: [
							error,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy,
								onClick: () => setReload((n) => n + 1),
								className: "underline",
								children: "Reload form"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							className: "rounded-md border px-4 py-3",
							onClick: () => {
								setStep((s) => s - 1);
								setError("");
							},
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: busy,
							className: `${primary} flex-1`,
							children: [
								busy ? "Submitting…" : step < pages - 1 ? "Continue" : "Submit response",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs text-muted-foreground",
						children: "Your answers are sent to WCRN through Google Forms."
					})
				]
			})
		]
	});
}
//#endregion
export { EmbeddedForm as t };
