export const kinds = ["join", "stories", "gallery"] as const;
export type Kind = (typeof kinds)[number];
export type Field = {
  id: string;
  title: string;
  help: string;
  required: boolean;
  type: "text" | "textarea" | "select" | "radio" | "checkbox";
  options: string[];
};
export type Definition = {
  enabled: boolean;
  title: string;
  description: string;
  confirmation: string;
  fields: Field[];
};
export type ReadySchema = Definition & {
  status: "ready";
  version: string;
  siteKey: string;
};
export const MAX_PHOTO = 3_000_000;
export const MAX_BODY = 3_400_000;
export const CONTACT_NOTICE =
  "WCRN will receive your answers by email via Resend and use them to review and respond to your submission. Cloudflare Turnstile is used for spam protection. Please do not include sensitive personal information.";
export const isKind = (value: string): value is Kind =>
  (kinds as readonly string[]).includes(value);
const field = (
  id: string,
  title: string,
  type: Field["type"],
  required = true,
  options: string[] = [],
  help = "",
): Field => ({ id, title, type, required, options, help });
const confirmation =
  "Thank you for contributing to WCRN. Our team will review your submission.";
export const defaults: Record<Kind, Definition> = {
  join: {
    enabled: true,
    title: "Join the network",
    description:
      "Tell us about yourself and how you would like to contribute to wildlife conservation.",
    confirmation,
    fields: [
      field("country", "Country or region", "text", false),
      field("interest", "How would you like to contribute?", "select", true, [
        "Research internship",
        "Field volunteering",
        "Community contribution",
        "Other",
      ]),
      field("motivation", "Why would you like to join WCRN?", "textarea"),
      field(
        "experience",
        "Relevant interests or experience",
        "textarea",
        false,
      ),
    ],
  },
  stories: {
    enabled: true,
    title: "Share your story",
    description: "Share an observation or experience from the natural world.",
    confirmation,
    fields: [
      field("storyTitle", "Story title", "text"),
      field(
        "region",
        "General location or region",
        "text",
        false,
        [],
        "Avoid exact locations of vulnerable species.",
      ),
      field("story", "Your story", "textarea"),
    ],
  },
  gallery: {
    enabled: true,
    title: "Submit a wildlife capture",
    description: "Share a photograph for review by the WCRN team.",
    confirmation,
    fields: [
      field("species", "Species or subject", "text"),
      field(
        "region",
        "General location or region",
        "text",
        false,
        [],
        "Avoid exact locations of vulnerable species.",
      ),
      field(
        "date",
        "Observation date",
        "text",
        false,
        [],
        "For example, 20 April 2024.",
      ),
      field("credit", "Photographer credit", "text"),
      field("description", "About this capture", "textarea", false),
    ],
  },
};
const types = ["text", "textarea", "select", "radio", "checkbox"];
const bounded = (v: unknown, max: number) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= max;
const object = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
// Reject malformed published definitions instead of silently dropping questions.
export function parseDefinition(raw: unknown, kind: Kind): Definition {
  if (raw === null) return defaults[kind];
  if (
    !object(raw) ||
    typeof raw.enabled !== "boolean" ||
    !bounded(raw.title, 120) ||
    typeof raw.description !== "string" ||
    raw.description.length > 1500 ||
    !bounded(raw.confirmation, 500) ||
    !Array.isArray(raw.fields) ||
    raw.fields.length > 15
  )
    throw new Error("Invalid form definition");
  const ids = new Set<string>();
  const fields = raw.fields.map((f): Field => {
    if (
      !object(f) ||
      typeof f.id !== "string" ||
      !/^[a-zA-Z0-9_-]{1,64}$/.test(f.id) ||
      ["__proto__", "constructor", "prototype"].includes(f.id) ||
      ids.has(f.id) ||
      !bounded(f.title, 160) ||
      typeof f.required !== "boolean" ||
      typeof f.type !== "string" ||
      !types.includes(f.type)
    )
      throw new Error("Invalid form field");
    ids.add(f.id);
    const choice = ["select", "radio", "checkbox"].includes(f.type);
    const options = choice ? f.options : [];
    if (
      !Array.isArray(options) ||
      options.length > 20 ||
      (choice && !options.length) ||
      options.some((o) => !bounded(o, 120)) ||
      new Set(options.map((o) => (typeof o === "string" ? o.trim() : o)))
        .size !== options.length
    )
      throw new Error("Invalid form options");
    if (f.help != null && (typeof f.help !== "string" || f.help.length > 500))
      throw new Error("Invalid help text");
    return {
      id: f.id,
      title: (f.title as string).trim(),
      help: (f.help as string | undefined) ?? "",
      required: f.required,
      type: f.type as Field["type"],
      options: (options as string[]).map((o) => o.trim()),
    };
  });
  return {
    enabled: raw.enabled,
    title: (raw.title as string).trim(),
    description: raw.description,
    confirmation: raw.confirmation as string,
    fields,
  };
}
export type Answer = string | string[];
export function validateAnswers(
  fields: Field[],
  raw: unknown,
): Record<string, Answer> | null {
  if (
    !object(raw) ||
    Object.keys(raw).some((k) => !fields.some((f) => f.id === k))
  )
    return null;
  const out: Record<string, Answer> = Object.create(null);
  for (const f of fields) {
    const value = Object.hasOwn(raw, f.id) ? raw[f.id] : undefined;
    if (f.type === "checkbox") {
      const v = value === undefined ? [] : value;
      if (
        !Array.isArray(v) ||
        v.length > f.options.length ||
        new Set(v).size !== v.length ||
        v.some((x) => typeof x !== "string" || !f.options.includes(x)) ||
        (f.required && !v.length)
      )
        return null;
      out[f.id] = v;
    } else {
      const v = value === undefined ? "" : value;
      if (
        typeof v !== "string" ||
        v.length > (f.type === "textarea" ? 6000 : 500)
      )
        return null;
      const trimmed = v.trim();
      if (
        (f.required && !trimmed) ||
        (trimmed &&
          ["select", "radio"].includes(f.type) &&
          !f.options.includes(trimmed))
      )
        return null;
      out[f.id] = trimmed;
    }
  }
  return out;
}
export const validEmail = (value: string) =>
  value.length <= 254 &&
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/.test(
    value,
  );
