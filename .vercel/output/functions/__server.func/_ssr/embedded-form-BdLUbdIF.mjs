import { i as __toESM } from "../_runtime.mjs";
import { i as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as respondentLink } from "./public-links-DDM9MUFJ.mjs";
import { a as validateAnswers, i as validEmail } from "./ssr.mjs";
import { a as ExternalLink, l as ArrowRight, o as CloudUpload, s as CircleCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/embedded-form-BdLUbdIF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var getWidget = () => window.turnstile;
var loader;
function loadWidget() {
	const existing = getWidget();
	if (existing) return Promise.resolve(existing);
	if (!loader) loader = new Promise((resolve, reject) => {
		const script = document.createElement("script");
		const fail = () => {
			clearTimeout(timer);
			script.remove();
			reject(/* @__PURE__ */ new Error("Verification unavailable"));
		};
		const timer = window.setTimeout(fail, 15e3);
		script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
		script.async = true;
		script.onload = () => {
			clearTimeout(timer);
			const widget = getWidget();
			if (widget) resolve(widget);
			else fail();
		};
		script.onerror = fail;
		document.head.appendChild(script);
	}).catch((error) => {
		loader = void 0;
		throw error;
	});
	return loader;
}
function TurnstileWidget({ siteKey, action, onToken, reset }) {
	const ref = (0, import_react.useRef)(null);
	const [error, setError] = (0, import_react.useState)(false);
	const [attempt, setAttempt] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let active = true;
		let widgetId;
		let api;
		onToken("");
		setError(false);
		loadWidget().then((widget) => {
			if (!active || !ref.current) return;
			api = widget;
			widgetId = widget.render(ref.current, {
				sitekey: siteKey,
				action,
				theme: "light",
				size: "flexible",
				"response-field": false,
				callback: (token) => {
					if (active) {
						setError(false);
						onToken(token);
					}
				},
				"expired-callback": () => {
					if (active) {
						onToken("");
						setError(true);
					}
				},
				"error-callback": () => {
					if (active) {
						onToken("");
						setError(true);
					}
				}
			});
		}).catch(() => {
			if (active) setError(true);
		});
		return () => {
			active = false;
			if (api && widgetId !== void 0) api.remove(widgetId);
		};
	}, [
		siteKey,
		action,
		reset,
		attempt,
		onToken
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref }), error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-muted-foreground",
			role: "alert",
			children: [
				"Verification expired or could not load.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "underline",
					onClick: () => setAttempt((n) => n + 1),
					children: "Try again"
				})
			]
		})]
	});
}
var fieldClass = "w-full rounded-md border border-black/15 bg-white px-4 py-3 text-base text-brand-dark shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";
var primary = "inline-flex items-center justify-center gap-2 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";
var shell = "mx-auto w-full max-w-xl rounded-xl bg-card px-5 py-9 text-left sm:px-10 sm:py-12";
function EmbeddedForm({ url, title, kind }) {
	const endpoint = `/api/wcrn-forms?kind=${kind}`;
	const [schema, setSchema] = (0, import_react.useState)({ status: "loading" });
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [rights, setRights] = (0, import_react.useState)(false);
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [token, setToken] = (0, import_react.useState)("");
	const [reset, setReset] = (0, import_react.useState)(0);
	const [step, setStep] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [reload, setReload] = (0, import_react.useState)(0);
	const submissionId = (0, import_react.useRef)("");
	const busyRef = (0, import_react.useRef)(false);
	const headingRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		setSchema({ status: "loading" });
		setAnswers({});
		setStep(0);
		setDone(false);
		setError("");
		setName("");
		setEmail("");
		setWebsite("");
		setPhoto(null);
		setRights(false);
		setConsent(false);
		setToken("");
		submissionId.current = "";
		fetch(endpoint, {
			signal: controller.signal,
			cache: "no-store"
		}).then((r) => r.json()).then((data) => {
			if (!controller.signal.aborted) setSchema(data.status === "ready" && !Array.isArray(data.fields) ? { status: "error" } : data);
		}).catch(() => {
			if (!controller.signal.aborted) setSchema({ status: "error" });
		});
		return () => controller.abort();
	}, [endpoint, reload]);
	const fallback = respondentLink(url);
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
				children: schema.status === "closed" ? "Please check back when submissions reopen." : fallback ? "Complete the original form using the link below." : "Please contact WCRN using the email address in the footer."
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
				children: schema.confirmation
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: ["Reference: ", submissionId.current]
			})
		]
	});
	const steps = [
		"Your details",
		"Your submission",
		"Confirm"
	];
	const setValue = (id, value) => setAnswers((old) => ({
		...old,
		[id]: value
	}));
	function go(next) {
		setStep(next);
		setError("");
		setToken("");
		window.requestAnimationFrame(() => headingRef.current?.focus());
	}
	async function submit(event) {
		event.preventDefault();
		if (busyRef.current || schema.status !== "ready") return;
		setError("");
		if (step === 0) {
			if (!name.trim() || !validEmail(email.trim())) {
				setError("Enter your name and a valid email address.");
				return;
			}
			go(1);
			return;
		}
		if (step === 1) {
			if (!validateAnswers(schema.fields, answers)) {
				setError("Please complete every required question.");
				return;
			}
			if (kind === "gallery" && (!photo || !rights)) {
				setError("Choose a photograph and confirm permission.");
				return;
			}
			go(2);
			return;
		}
		if (!consent || !token) {
			setError("Confirm the notice and complete verification.");
			return;
		}
		if (!submissionId.current) submissionId.current = crypto.randomUUID();
		busyRef.current = true;
		setBusy(true);
		try {
			const body = new FormData();
			for (const [key, value] of Object.entries({
				name,
				email,
				website,
				version: schema.version,
				answers: JSON.stringify(answers),
				consent: "yes",
				rights: rights ? "yes" : "",
				token,
				submissionId: submissionId.current
			})) body.set(key, value);
			if (photo && kind === "gallery") body.set("photo", photo);
			const res = await fetch(endpoint, {
				method: "POST",
				body
			});
			const data = await res.json();
			if (res.ok && data.status === "submitted") {
				setDone(true);
				setAnswers({});
				setPhoto(null);
				setName("");
				setEmail("");
			} else if (data.status === "changed") setError("The form questions have changed. Reload this page and complete the updated form.");
			else if (data.status === "closed") setError("Submissions are now closed.");
			else if (data.status === "verification") setError("Verification failed or expired. Complete the new check and try again.");
			else if (data.status === "invalid") setError("Check your answers and photo size, then try again.");
			else setError("We could not confirm submission. You can retry with the same details or contact WCRN.");
		} catch {
			setError("We could not confirm submission. You can retry with the same details or contact WCRN.");
		} finally {
			busyRef.current = false;
			setBusy(false);
			setToken("");
			setReset((n) => n + 1);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: shell,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mb-8 flex items-start gap-2",
				"aria-label": "Form progress",
				children: steps.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex-1 text-center",
					"aria-current": i === step ? "step" : void 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `mx-auto mb-2 flex size-7 items-center justify-center rounded-full text-xs font-semibold ${i <= step ? "bg-brand-accent text-white" : "bg-black/10 text-brand-dark"}`,
							children: i < step ? "✓" : i + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-brand-dark",
							children: label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: `mt-2 h-1 rounded-full ${i <= step ? "bg-brand-accent" : "bg-black/10"}`
						})
					]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				ref: headingRef,
				tabIndex: -1,
				className: "text-center text-3xl font-bold text-brand-dark outline-none",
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
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: `${kind}-contact-name`,
						className: "mb-2 block font-medium",
						children: "Full name *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: `${kind}-contact-name`,
						autoComplete: "name",
						className: fieldClass,
						maxLength: 120,
						required: true,
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Enter your name"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: `${kind}-contact-email`,
						className: "mb-2 block font-medium",
						children: "Email address *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: `${kind}-contact-email`,
						type: "email",
						autoComplete: "email",
						className: fieldClass,
						maxLength: 254,
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "Enter your email"
					})] })] }),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [schema.fields.map((f) => {
						const id = `${kind}-q-${f.id}`, value = answers[f.id] ?? "";
						const label = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [f.title, f.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: " *"
						})] });
						const help = f.help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: `${id}-help`,
							className: "mb-2 text-sm text-muted-foreground",
							children: f.help
						}) : null;
						const described = f.help ? `${id}-help` : void 0;
						if (f.type === "radio" || f.type === "checkbox") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							"aria-describedby": described,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "mb-2 font-medium",
									children: label
								}),
								help,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: f.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex cursor-pointer items-center gap-3 rounded-md border bg-white px-4 py-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "size-4 accent-[var(--brand-accent)]",
											type: f.type === "checkbox" ? "checkbox" : "radio",
											name: id,
											checked: Array.isArray(value) ? value.includes(option) : value === option,
											onChange: (e) => f.type === "checkbox" ? setValue(f.id, e.target.checked ? [...Array.isArray(value) ? value : [], option] : (Array.isArray(value) ? value : []).filter((v) => v !== option)) : setValue(f.id, option),
											required: f.type === "radio" && f.required
										}), option]
									}, option))
								})
							]
						}, id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: id,
								className: "mb-2 block font-medium",
								children: label
							}),
							help,
							f.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id,
								"aria-describedby": described,
								rows: 5,
								required: f.required,
								maxLength: 6e3,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass
							}) : f.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id,
								"aria-describedby": described,
								required: f.required,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select an option"
								}), f.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id,
								"aria-describedby": described,
								required: f.required,
								maxLength: 500,
								value: String(value),
								onChange: (e) => setValue(f.id, e.target.value),
								className: fieldClass
							})
						] }, id);
					}), kind === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: `${kind}-photo`,
						className: "mb-2 block font-medium",
						children: "Wildlife photograph *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md border border-dashed border-black/25 bg-white p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
								className: "mb-2 text-brand-accent",
								size: 23
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: `${kind}-photo`,
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								"aria-describedby": "photo-help",
								className: "block w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-brand-accent file:px-3 file:py-2 file:text-white",
								onChange: (e) => {
									const file = e.target.files?.[0];
									if (!file) return;
									if (file.size > 3e6 || ![
										"image/jpeg",
										"image/png",
										"image/webp"
									].includes(file.type)) {
										setPhoto(null);
										e.target.value = "";
										setError("Choose a JPG, PNG or WebP photograph under 3 MB.");
									} else {
										setPhoto(file);
										setError("");
									}
								}
							}),
							photo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 break-all text-sm",
								children: ["Selected: ", photo.name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "photo-help",
								className: "mt-2 text-xs text-muted-foreground",
								children: "One JPG, PNG or WebP, up to 3 MB. Remove location metadata and avoid identifiable people before uploading."
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							required: true,
							checked: rights,
							onChange: (e) => setRights(e.target.checked),
							className: "mt-1 size-4 shrink-0 accent-[var(--brand-accent)]"
						}), "I have permission to share this photograph and allow WCRN to review it for possible publication."]
					})] })] }),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-md border bg-white p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold",
									children: "Review your details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "break-words text-sm",
									children: [
										name,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										email
									]
								}),
								schema.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "break-words text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: f.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "whitespace-pre-wrap text-muted-foreground",
										children: (Array.isArray(answers[f.id]) ? answers[f.id].join(", ") : answers[f.id]) || "Not provided"
									})]
								}, f.id)),
								photo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "break-all text-sm",
									children: ["Photograph: ", photo.name]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "WCRN will receive your answers by email via Resend and use them to review and respond to your submission. Cloudflare Turnstile is used for spam protection. Please do not include sensitive personal information."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								required: true,
								checked: consent,
								onChange: (e) => setConsent(e.target.checked),
								className: "mt-1 size-4 shrink-0 accent-[var(--brand-accent)]"
							}), "I understand how my submission will be used and agree to send it to WCRN."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurnstileWidget, {
							siteKey: schema.siteKey,
							action: `wcrn_${kind}`,
							onToken: setToken,
							reset
						})
					] }),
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
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							className: "rounded-md border px-4 py-3",
							onClick: () => go(step - 1),
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: busy || step === 2 && (!token || !consent),
							className: `${primary} flex-1`,
							children: [
								busy ? "Submitting…" : step < 2 ? "Continue" : "Submit response",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs text-muted-foreground",
						children: "Your submission is sent directly to the WCRN team."
					})
				]
			})
		]
	});
}
//#endregion
export { EmbeddedForm as t };
