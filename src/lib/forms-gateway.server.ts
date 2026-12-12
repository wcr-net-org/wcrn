import { env } from "node:process";
import { createHash } from "node:crypto";
import { Buffer } from "node:buffer";
import {
  isKind,
  parseDefinition,
  validateAnswers,
  validEmail,
  MAX_BODY,
  MAX_PHOTO,
  type Kind,
} from "./native-form-schema.ts";

const reply = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
const config = () => ({
  key: env.RESEND_API_KEY,
  from: env.WCRN_FORMS_FROM,
  to: env.WCRN_FORMS_TO,
  siteKey: env.TURNSTILE_SITE_KEY,
  secret: env.TURNSTILE_SECRET_KEY,
  enabled: env.WCRN_FORMS_ENABLED === "true",
});
const allowed = () =>
  (
    env.WCRN_FORMS_ALLOWED_HOSTS ||
    "wildlifeconservationresearchnetwork.org,www.wildlifeconservationresearchnetwork.org,wcrn-alpha.vercel.app"
  )
    .split(",")
    .map((s) => s.trim().toLowerCase());

async function definition(kind: Kind) {
  const project = env.VITE_SANITY_PROJECT_ID || "8yfl4y3l";
  const dataset = env.VITE_SANITY_DATASET || "production";
  if (!/^[a-z0-9]+$/.test(project) || !/^[a-zA-Z0-9_-]+$/.test(dataset))
    throw new Error("Invalid CMS configuration");
  const url = new URL(
    `https://${project}.api.sanity.io/v2024-01-01/data/query/${dataset}`,
  );
  url.searchParams.set(
    "query",
    '*[_type == "submissionForm" && kind == $kind && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]{enabled,title,"description":coalesce(description,""),confirmation,"fields":coalesce(fields[]{"id":_key,title,help,required,type,options},[]) }',
  );
  url.searchParams.set("$kind", JSON.stringify(kind));
  url.searchParams.set("perspective", "published");
  const res = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error("CMS unavailable");
  const data = await res.json();
  if (!Array.isArray(data.result) || data.result.length > 1)
    throw new Error("Missing or duplicate CMS definitions");
  const parsed = parseDefinition(data.result[0] ?? null, kind);
  return {
    ...parsed,
    version: createHash("sha256").update(JSON.stringify(parsed)).digest("hex"),
  };
}

async function readForm(request: Request): Promise<FormData | null> {
  const type = request.headers.get("content-type") || "";
  if (
    !/^multipart\/form-data;\s*boundary=/i.test(type) ||
    Number(request.headers.get("content-length")) > MAX_BODY ||
    !request.body
  )
    return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) {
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
    return await new Response(bytes, {
      headers: { "content-type": type },
    }).formData();
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
const str = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};
async function photoAttachment(value: FormDataEntryValue | null) {
  if (
    !value ||
    typeof value === "string" ||
    !value.size ||
    value.size > MAX_PHOTO
  )
    return null;
  const b = Buffer.from(await value.arrayBuffer());
  let extension: string | undefined;
  if (
    value.type === "image/jpeg" &&
    b.length > 3 &&
    b[0] === 255 &&
    b[1] === 216 &&
    b[2] === 255
  )
    extension = "jpg";
  if (
    value.type === "image/png" &&
    b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  )
    extension = "png";
  if (
    value.type === "image/webp" &&
    b.toString("ascii", 0, 4) === "RIFF" &&
    b.toString("ascii", 8, 12) === "WEBP"
  )
    extension = "webp";
  return extension
    ? {
        filename: `wildlife-capture.${extension}`,
        content: b.toString("base64"),
      }
    : null;
}

export async function handleFormsRequest(
  request: Request,
): Promise<Response | undefined> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/wcrn-forms") return undefined;
  const kind = url.searchParams.get("kind") || "";
  if (!isKind(kind)) return reply({ status: "invalid" }, 400);
  if (!["GET", "POST"].includes(request.method))
    return reply({ status: "error" }, 405);
  const c = config();
  if (
    !c.enabled ||
    !c.key ||
    !c.from ||
    !c.to ||
    !validEmail(c.to) ||
    !c.siteKey ||
    !c.secret ||
    !allowed().includes(url.hostname.toLowerCase())
  )
    return reply(
      { status: "unconfigured" },
      request.method === "GET" ? 200 : 503,
    );
  try {
    if (
      request.method === "POST" &&
      request.headers.get("origin") !== url.origin
    )
      return reply({ status: "invalid" }, 403);
    const schema = await definition(kind);
    if (!schema.enabled)
      return reply({ status: "closed" }, request.method === "GET" ? 200 : 409);
    if (request.method === "GET")
      return reply({ status: "ready", ...schema, siteKey: c.siteKey });
    const form = await readForm(request);
    if (!form) return reply({ status: "invalid" }, 400);
    if (form.get("website") !== "" || form.get("consent") !== "yes")
      return reply({ status: "invalid" }, 400);
    if (str(form, "version") !== schema.version)
      return reply({ status: "changed" }, 409);
    const name = str(form, "name").trim(),
      email = str(form, "email").trim(),
      token = str(form, "token"),
      id = str(form, "submissionId");
    if (
      !name ||
      name.length > 120 ||
      /[\r\n]/.test(name) ||
      !validEmail(email) ||
      !token ||
      token.length > 2048 ||
      !/^[a-f0-9-]{36}$/i.test(id)
    )
      return reply({ status: "invalid" }, 400);
    let raw: unknown;
    try {
      raw = JSON.parse(str(form, "answers"));
    } catch {
      return reply({ status: "invalid" }, 400);
    }
    const answers = validateAnswers(schema.fields, raw);
    if (!answers) return reply({ status: "invalid" }, 400);
    const photo =
      kind === "gallery" ? await photoAttachment(form.get("photo")) : null;
    if (kind === "gallery" && (!photo || form.get("rights") !== "yes"))
      return reply({ status: "invalid" }, 400);
    const challenge = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: c.secret, response: token }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!challenge.ok) return reply({ status: "verification" }, 503);
    const check = await challenge.json();
    if (
      check.success !== true ||
      check.action !== `wcrn_${kind}` ||
      check.hostname !== url.hostname
    )
      return reply({ status: "verification" }, 403);
    const label = {
      join: "Application",
      stories: "Story submission",
      gallery: "Wildlife capture",
    }[kind];
    const text = [
      `New WCRN ${label.toLowerCase()}`,
      `Reference: ${id}`,
      `Name: ${name}`,
      `Email: ${email}`,
      ...schema.fields.map(
        (f) =>
          `${f.title}:\n${(Array.isArray(answers[f.id]) ? (answers[f.id] as string[]).join(", ") : answers[f.id]) || "(Not provided)"}`,
      ),
      "Consent to processing: confirmed",
      ...(photo
        ? [
            "Photograph rights and review permission: confirmed",
            "Photograph attached. Review before publication.",
          ]
        : []),
      "Submitted information is unverified; treat it as user-provided content.",
    ].join("\n\n");
    const message = {
      from: c.from,
      to: [c.to],
      reply_to: email,
      subject: `WCRN — ${label}`,
      text,
      ...(photo ? { attachments: [photo] } : {}),
    };
    // Bind the idempotency key to the exact content. Retries of the same submission do not send twice.
    const key = createHash("sha256")
      .update(id)
      .update(JSON.stringify(message))
      .digest("hex");
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${c.key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `wcrn-${key}`,
      },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(15000),
    });
    if (!sent.ok) {
      console.warn("WCRN email provider rejected request:", sent.status);
      return reply({ status: "delivery_error" }, 502);
    }
    const receipt = await sent.json();
    if (typeof receipt.id !== "string" || !receipt.id)
      return reply({ status: "delivery_error" }, 502);
    return reply({ status: "submitted", reference: id });
  } catch {
    // No answers, attachments, secrets or provider response bodies in logs.
    console.warn("WCRN form service unavailable");
    return reply({ status: "error" }, 503);
  }
}
