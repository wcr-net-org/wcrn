import { createHash } from "node:crypto";
import { env } from "node:process";
import { Buffer } from "node:buffer";
//#region node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
var kinds = [
	"join",
	"stories",
	"gallery"
];
var MAX_PHOTO = 3e6;
var CONTACT_NOTICE = "WCRN will receive your answers by email via Resend and use them to review and respond to your submission. Cloudflare Turnstile is used for spam protection. Please do not include sensitive personal information.";
var isKind = (value) => kinds.includes(value);
var field = (id, title, type, required = true, options = [], help = "") => ({
	id,
	title,
	type,
	required,
	options,
	help
});
var confirmation = "Thank you for contributing to WCRN. Our team will review your submission.";
var defaults = {
	join: {
		enabled: true,
		title: "Join the network",
		description: "Tell us about yourself and how you would like to contribute to wildlife conservation.",
		confirmation,
		fields: [
			field("country", "Country or region", "text", false),
			field("interest", "How would you like to contribute?", "select", true, [
				"Research internship",
				"Field volunteering",
				"Community contribution",
				"Other"
			]),
			field("motivation", "Why would you like to join WCRN?", "textarea"),
			field("experience", "Relevant interests or experience", "textarea", false)
		]
	},
	stories: {
		enabled: true,
		title: "Share your story",
		description: "Share an observation or experience from the natural world.",
		confirmation,
		fields: [
			field("storyTitle", "Story title", "text"),
			field("region", "General location or region", "text", false, [], "Avoid exact locations of vulnerable species."),
			field("story", "Your story", "textarea")
		]
	},
	gallery: {
		enabled: true,
		title: "Submit a wildlife capture",
		description: "Share a photograph for review by the WCRN team.",
		confirmation,
		fields: [
			field("species", "Species or subject", "text"),
			field("region", "General location or region", "text", false, [], "Avoid exact locations of vulnerable species."),
			field("date", "Observation date", "text", false, [], "For example, 20 April 2024."),
			field("credit", "Photographer credit", "text"),
			field("description", "About this capture", "textarea", false)
		]
	}
};
var types = [
	"text",
	"textarea",
	"select",
	"radio",
	"checkbox"
];
var bounded = (v, max) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
var object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function parseDefinition(raw, kind) {
	if (raw === null) return defaults[kind];
	if (!object(raw) || typeof raw.enabled !== "boolean" || !bounded(raw.title, 120) || typeof raw.description !== "string" || raw.description.length > 1500 || !bounded(raw.confirmation, 500) || !Array.isArray(raw.fields) || raw.fields.length > 15) throw new Error("Invalid form definition");
	const ids = /* @__PURE__ */ new Set();
	const fields = raw.fields.map((f) => {
		if (!object(f) || typeof f.id !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(f.id) || [
			"__proto__",
			"constructor",
			"prototype"
		].includes(f.id) || ids.has(f.id) || !bounded(f.title, 160) || typeof f.required !== "boolean" || typeof f.type !== "string" || !types.includes(f.type)) throw new Error("Invalid form field");
		ids.add(f.id);
		const choice = [
			"select",
			"radio",
			"checkbox"
		].includes(f.type);
		const options = choice ? f.options : [];
		if (!Array.isArray(options) || options.length > 20 || choice && !options.length || options.some((o) => !bounded(o, 120)) || new Set(options.map((o) => typeof o === "string" ? o.trim() : o)).size !== options.length) throw new Error("Invalid form options");
		if (f.help != null && (typeof f.help !== "string" || f.help.length > 500)) throw new Error("Invalid help text");
		return {
			id: f.id,
			title: f.title.trim(),
			help: f.help ?? "",
			required: f.required,
			type: f.type,
			options: options.map((o) => o.trim())
		};
	});
	return {
		enabled: raw.enabled,
		title: raw.title.trim(),
		description: raw.description,
		confirmation: raw.confirmation,
		fields
	};
}
function validateAnswers(fields, raw) {
	if (!object(raw) || Object.keys(raw).some((k) => !fields.some((f) => f.id === k))) return null;
	const out = Object.create(null);
	for (const f of fields) {
		const value = Object.hasOwn(raw, f.id) ? raw[f.id] : void 0;
		if (f.type === "checkbox") {
			const v = value === void 0 ? [] : value;
			if (!Array.isArray(v) || v.length > f.options.length || new Set(v).size !== v.length || v.some((x) => typeof x !== "string" || !f.options.includes(x)) || f.required && !v.length) return null;
			out[f.id] = v;
		} else {
			const v = value === void 0 ? "" : value;
			if (typeof v !== "string" || v.length > (f.type === "textarea" ? 6e3 : 500)) return null;
			const trimmed = v.trim();
			if (f.required && !trimmed || trimmed && ["select", "radio"].includes(f.type) && !f.options.includes(trimmed)) return null;
			out[f.id] = trimmed;
		}
	}
	return out;
}
var validEmail = (value) => value.length <= 254 && /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(value);
var reply = (data, status = 200) => Response.json(data, {
	status,
	headers: {
		"Cache-Control": "no-store",
		"X-Content-Type-Options": "nosniff"
	}
});
var config = () => ({
	key: env.RESEND_API_KEY,
	from: env.WCRN_FORMS_FROM,
	to: env.WCRN_FORMS_TO,
	siteKey: env.TURNSTILE_SITE_KEY,
	secret: env.TURNSTILE_SECRET_KEY,
	enabled: env.WCRN_FORMS_ENABLED === "true"
});
var allowed = () => (env.WCRN_FORMS_ALLOWED_HOSTS || "wildlifeconservationresearchnetwork.org,www.wildlifeconservationresearchnetwork.org,wcrn-alpha.vercel.app").split(",").map((s) => s.trim().toLowerCase());
async function definition(kind) {
	const project = env.VITE_SANITY_PROJECT_ID || "8yfl4y3l";
	const dataset = env.VITE_SANITY_DATASET || "production";
	if (!/^[a-z0-9]+$/.test(project) || !/^[a-zA-Z0-9_-]+$/.test(dataset)) throw new Error("Invalid CMS configuration");
	const url = new URL(`https://${project}.api.sanity.io/v2024-01-01/data/query/${dataset}`);
	url.searchParams.set("query", "*[_type == \"submissionForm\" && kind == $kind && !(_id in path(\"drafts.**\")) && !(_id in path(\"versions.**\"))]{enabled,title,\"description\":coalesce(description,\"\"),confirmation,\"fields\":coalesce(fields[]{\"id\":_key,title,help,required,type,options},[]) }");
	url.searchParams.set("$kind", JSON.stringify(kind));
	url.searchParams.set("perspective", "published");
	const res = await fetch(url, {
		cache: "no-store",
		signal: AbortSignal.timeout(7e3)
	});
	if (!res.ok) throw new Error("CMS unavailable");
	const data = await res.json();
	if (!Array.isArray(data.result) || data.result.length > 1) throw new Error("Missing or duplicate CMS definitions");
	const parsed = parseDefinition(data.result[0] ?? null, kind);
	return {
		...parsed,
		version: createHash("sha256").update(JSON.stringify(parsed)).digest("hex")
	};
}
async function readForm(request) {
	const type = request.headers.get("content-type") || "";
	if (!/^multipart\/form-data;\s*boundary=/i.test(type) || Number(request.headers.get("content-length")) > 34e5 || !request.body) return null;
	const reader = request.body.getReader();
	const chunks = [];
	let size = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > 34e5) {
				await reader.cancel();
				return null;
			}
			chunks.push(value);
		}
		const bytes = new Uint8Array(size);
		let offset = 0;
		for (const chunk of chunks) {
			bytes.set(chunk, offset);
			offset += chunk.byteLength;
		}
		return await new Response(bytes, { headers: { "content-type": type } }).formData();
	} catch {
		return null;
	} finally {
		reader.releaseLock();
	}
}
var str = (form, name) => {
	const value = form.get(name);
	return typeof value === "string" ? value : "";
};
async function photoAttachment(value) {
	if (!value || typeof value === "string" || !value.size || value.size > 3e6) return null;
	const b = Buffer.from(await value.arrayBuffer());
	let extension;
	if (value.type === "image/jpeg" && b.length > 3 && b[0] === 255 && b[1] === 216 && b[2] === 255) extension = "jpg";
	if (value.type === "image/png" && b.subarray(0, 8).equals(Buffer.from([
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	]))) extension = "png";
	if (value.type === "image/webp" && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") extension = "webp";
	return extension ? {
		filename: `wildlife-capture.${extension}`,
		content: b.toString("base64")
	} : null;
}
async function handleFormsRequest(request) {
	const url = new URL(request.url);
	if (url.pathname !== "/api/wcrn-forms") return void 0;
	const kind = url.searchParams.get("kind") || "";
	if (!isKind(kind)) return reply({ status: "invalid" }, 400);
	if (!["GET", "POST"].includes(request.method)) return reply({ status: "error" }, 405);
	const c = config();
	if (!c.enabled || !c.key || !c.from || !c.to || !validEmail(c.to) || !c.siteKey || !c.secret || !allowed().includes(url.hostname.toLowerCase())) return reply({ status: "unconfigured" }, request.method === "GET" ? 200 : 503);
	try {
		if (request.method === "POST" && request.headers.get("origin") !== url.origin) return reply({ status: "invalid" }, 403);
		const schema = await definition(kind);
		if (!schema.enabled) return reply({ status: "closed" }, request.method === "GET" ? 200 : 409);
		if (request.method === "GET") return reply({
			status: "ready",
			...schema,
			siteKey: c.siteKey
		});
		const form = await readForm(request);
		if (!form) return reply({ status: "invalid" }, 400);
		if (form.get("website") !== "" || form.get("consent") !== "yes") return reply({ status: "invalid" }, 400);
		if (str(form, "version") !== schema.version) return reply({ status: "changed" }, 409);
		const name = str(form, "name").trim(), email = str(form, "email").trim(), token = str(form, "token"), id = str(form, "submissionId");
		if (!name || name.length > 120 || /[\r\n]/.test(name) || !validEmail(email) || !token || token.length > 2048 || !/^[a-f0-9-]{36}$/i.test(id)) return reply({ status: "invalid" }, 400);
		let raw;
		try {
			raw = JSON.parse(str(form, "answers"));
		} catch {
			return reply({ status: "invalid" }, 400);
		}
		const answers = validateAnswers(schema.fields, raw);
		if (!answers) return reply({ status: "invalid" }, 400);
		const photo = kind === "gallery" ? await photoAttachment(form.get("photo")) : null;
		if (kind === "gallery" && (!photo || form.get("rights") !== "yes")) return reply({ status: "invalid" }, 400);
		const challenge = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				secret: c.secret,
				response: token
			}),
			signal: AbortSignal.timeout(8e3)
		});
		if (!challenge.ok) return reply({ status: "verification" }, 503);
		const check = await challenge.json();
		if (check.success !== true || check.action !== `wcrn_${kind}` || check.hostname !== url.hostname) return reply({ status: "verification" }, 403);
		const label = {
			join: "Application",
			stories: "Story submission",
			gallery: "Wildlife capture"
		}[kind];
		const text = [
			`New WCRN ${label.toLowerCase()}`,
			`Reference: ${id}`,
			`Name: ${name}`,
			`Email: ${email}`,
			...schema.fields.map((f) => `${f.title}:\n${(Array.isArray(answers[f.id]) ? answers[f.id].join(", ") : answers[f.id]) || "(Not provided)"}`),
			"Consent to processing: confirmed",
			...photo ? ["Photograph rights and review permission: confirmed", "Photograph attached. Review before publication."] : [],
			"Submitted information is unverified; treat it as user-provided content."
		].join("\n\n");
		const message = {
			from: c.from,
			to: [c.to],
			reply_to: email,
			subject: `WCRN — ${label}`,
			text,
			...photo ? { attachments: [photo] } : {}
		};
		const key = createHash("sha256").update(id).update(JSON.stringify(message)).digest("hex");
		const sent = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${c.key}`,
				"Content-Type": "application/json",
				"Idempotency-Key": `wcrn-${key}`
			},
			body: JSON.stringify(message),
			signal: AbortSignal.timeout(15e3)
		});
		if (!sent.ok) {
			console.warn("WCRN email provider rejected request:", sent.status);
			return reply({ status: "delivery_error" }, 502);
		}
		const receipt = await sent.json();
		if (typeof receipt.id !== "string" || !receipt.id) return reply({ status: "delivery_error" }, 502);
		return reply({
			status: "submitted",
			reference: id
		});
	} catch {
		console.warn("WCRN form service unavailable");
		return reply({ status: "error" }, 503);
	}
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server--qL-WfTo.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const formResponse = await handleFormsRequest(request);
		if (formResponse) return formResponse;
		return await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx));
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { validateAnswers as a, server_default as default, validEmail as i, CONTACT_NOTICE as n, MAX_PHOTO as r, renderErrorPage as t };
