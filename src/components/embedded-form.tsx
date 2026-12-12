import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  UploadCloud,
} from "lucide-react";
import { respondentLink } from "@/lib/public-links";
import {
  CONTACT_NOTICE,
  MAX_PHOTO,
  validateAnswers,
  validEmail,
  type Kind,
  type Answer,
  type ReadySchema,
} from "@/lib/native-form-schema";
import { TurnstileWidget } from "./turnstile-widget";

type Schema =
  | ReadySchema
  | { status: "loading" | "closed" | "unconfigured" | "error" };
const fieldClass =
  "w-full rounded-md border border-black/15 bg-white px-4 py-3 text-base text-brand-dark shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";
const primary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";
const shell =
  "mx-auto w-full max-w-xl rounded-xl bg-card px-5 py-9 text-left sm:px-10 sm:py-12";

// Keep this component name so the three existing routes need no changes.
export function EmbeddedForm({
  url,
  title,
  kind,
}: {
  url?: string;
  title: string;
  kind: Kind;
}) {
  const endpoint = `/api/wcrn-forms?kind=${kind}`;
  const [schema, setSchema] = useState<Schema>({ status: "loading" });
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [rights, setRights] = useState(false);
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const submissionId = useRef("");
  const busyRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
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
    fetch(endpoint, { signal: controller.signal, cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!controller.signal.aborted)
          setSchema(
            data.status === "ready" && !Array.isArray(data.fields)
              ? { status: "error" }
              : data,
          );
      })
      .catch(() => {
        if (!controller.signal.aborted) setSchema({ status: "error" });
      });
    return () => controller.abort();
  }, [endpoint, reload]);
  const fallback = respondentLink(url);
  if (schema.status === "loading")
    return (
      <div className={shell} role="status">
        Loading form…
      </div>
    );
  if (schema.status !== "ready")
    return (
      <div className={`${shell} text-center`}>
        <h3 className="text-2xl font-semibold text-brand-dark">
          {schema.status === "closed"
            ? "Submissions are currently closed"
            : fallback
              ? title
              : "Form currently unavailable"}
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          {schema.status === "closed"
            ? "Please check back when submissions reopen."
            : fallback
              ? "Complete the original form using the link below."
              : "Please contact WCRN using the email address in the footer."}
        </p>
        {fallback && schema.status !== "closed" && (
          <a
            className={`${primary} mt-6`}
            href={fallback}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open submission form <ExternalLink size={16} />
          </a>
        )}
      </div>
    );
  if (done)
    return (
      <div className={`${shell} text-center`} role="status">
        <CheckCircle2 className="mx-auto text-brand-accent" size={42} />
        <h3 className="mt-4 text-3xl font-semibold">Thank you!</h3>
        <p className="mt-3 text-muted-foreground">{schema.confirmation}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Reference: {submissionId.current}
        </p>
      </div>
    );
  const steps = ["Your details", "Your submission", "Confirm"];
  const setValue = (id: string, value: Answer) =>
    setAnswers((old) => ({ ...old, [id]: value }));
  function go(next: number) {
    setStep(next);
    setError("");
    setToken("");
    window.requestAnimationFrame(() => headingRef.current?.focus());
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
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
        submissionId: submissionId.current,
      }))
        body.set(key, value);
      if (photo && kind === "gallery") body.set("photo", photo);
      const res = await fetch(endpoint, { method: "POST", body });
      const data = await res.json();
      if (res.ok && data.status === "submitted") {
        setDone(true);
        setAnswers({});
        setPhoto(null);
        setName("");
        setEmail("");
      } else if (data.status === "changed")
        setError(
          "The form questions have changed. Reload this page and complete the updated form.",
        );
      else if (data.status === "closed")
        setError("Submissions are now closed.");
      else if (data.status === "verification")
        setError(
          "Verification failed or expired. Complete the new check and try again.",
        );
      else if (data.status === "invalid")
        setError("Check your answers and photo size, then try again.");
      else
        setError(
          "We could not confirm submission. You can retry with the same details or contact WCRN.",
        );
    } catch {
      setError(
        "We could not confirm submission. You can retry with the same details or contact WCRN.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
      setToken("");
      setReset((n) => n + 1);
    }
  }
  return (
    <div className={shell}>
      <ol className="mb-8 flex items-start gap-2" aria-label="Form progress">
        {steps.map((label, i) => (
          <li
            key={label}
            className="flex-1 text-center"
            aria-current={i === step ? "step" : undefined}
          >
            <div
              className={`mx-auto mb-2 flex size-7 items-center justify-center rounded-full text-xs font-semibold ${i <= step ? "bg-brand-accent text-white" : "bg-black/10 text-brand-dark"}`}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <p className="text-xs text-brand-dark">{label}</p>
            <div
              aria-hidden="true"
              className={`mt-2 h-1 rounded-full ${i <= step ? "bg-brand-accent" : "bg-black/10"}`}
            />
          </li>
        ))}
      </ol>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-center text-3xl font-bold text-brand-dark outline-none"
      >
        {schema.title || title}
      </h3>
      {schema.description && (
        <p className="mt-3 whitespace-pre-wrap text-center text-sm leading-relaxed text-muted-foreground">
          {schema.description}
        </p>
      )}
      <form className="mt-8 space-y-6" onSubmit={submit}>
        {step === 0 && (
          <>
            <div>
              <label
                htmlFor={`${kind}-contact-name`}
                className="mb-2 block font-medium"
              >
                Full name *
              </label>
              <input
                id={`${kind}-contact-name`}
                autoComplete="name"
                className={fieldClass}
                maxLength={120}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label
                htmlFor={`${kind}-contact-email`}
                className="mb-2 block font-medium"
              >
                Email address *
              </label>
              <input
                id={`${kind}-contact-email`}
                type="email"
                autoComplete="email"
                className={fieldClass}
                maxLength={254}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
          </>
        )}
        {step === 1 && (
          <>
            {schema.fields.map((f) => {
              const id = `${kind}-q-${f.id}`,
                value = answers[f.id] ?? "";
              const label = (
                <>
                  {f.title}
                  {f.required && <span aria-hidden="true"> *</span>}
                </>
              );
              const help = f.help ? (
                <p
                  id={`${id}-help`}
                  className="mb-2 text-sm text-muted-foreground"
                >
                  {f.help}
                </p>
              ) : null;
              const described = f.help ? `${id}-help` : undefined;
              if (f.type === "radio" || f.type === "checkbox")
                return (
                  <fieldset key={id} aria-describedby={described}>
                    <legend className="mb-2 font-medium">{label}</legend>
                    {help}
                    <div className="space-y-2">
                      {f.options.map((option) => (
                        <label
                          key={option}
                          className="flex cursor-pointer items-center gap-3 rounded-md border bg-white px-4 py-3 text-sm"
                        >
                          <input
                            className="size-4 accent-[var(--brand-accent)]"
                            type={f.type === "checkbox" ? "checkbox" : "radio"}
                            name={id}
                            checked={
                              Array.isArray(value)
                                ? value.includes(option)
                                : value === option
                            }
                            onChange={(e) =>
                              f.type === "checkbox"
                                ? setValue(
                                    f.id,
                                    e.target.checked
                                      ? [
                                          ...(Array.isArray(value)
                                            ? value
                                            : []),
                                          option,
                                        ]
                                      : (Array.isArray(value)
                                          ? value
                                          : []
                                        ).filter((v) => v !== option),
                                  )
                                : setValue(f.id, option)
                            }
                            required={f.type === "radio" && f.required}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                );
              return (
                <div key={id}>
                  <label htmlFor={id} className="mb-2 block font-medium">
                    {label}
                  </label>
                  {help}
                  {f.type === "textarea" ? (
                    <textarea
                      id={id}
                      aria-describedby={described}
                      rows={5}
                      required={f.required}
                      maxLength={6000}
                      value={String(value)}
                      onChange={(e) => setValue(f.id, e.target.value)}
                      className={fieldClass}
                    />
                  ) : f.type === "select" ? (
                    <select
                      id={id}
                      aria-describedby={described}
                      required={f.required}
                      value={String(value)}
                      onChange={(e) => setValue(f.id, e.target.value)}
                      className={fieldClass}
                    >
                      <option value="">Select an option</option>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={id}
                      aria-describedby={described}
                      required={f.required}
                      maxLength={500}
                      value={String(value)}
                      onChange={(e) => setValue(f.id, e.target.value)}
                      className={fieldClass}
                    />
                  )}
                </div>
              );
            })}
            {kind === "gallery" && (
              <>
                <div>
                  <label
                    htmlFor={`${kind}-photo`}
                    className="mb-2 block font-medium"
                  >
                    Wildlife photograph *
                  </label>
                  <div className="rounded-md border border-dashed border-black/25 bg-white p-4">
                    <UploadCloud className="mb-2 text-brand-accent" size={23} />
                    <input
                      id={`${kind}-photo`}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      aria-describedby="photo-help"
                      className="block w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-brand-accent file:px-3 file:py-2 file:text-white"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        if (
                          file.size > MAX_PHOTO ||
                          !["image/jpeg", "image/png", "image/webp"].includes(
                            file.type,
                          )
                        ) {
                          setPhoto(null);
                          e.target.value = "";
                          setError(
                            "Choose a JPG, PNG or WebP photograph under 3 MB.",
                          );
                        } else {
                          setPhoto(file);
                          setError("");
                        }
                      }}
                    />
                    {photo && (
                      <p className="mt-2 break-all text-sm">
                        Selected: {photo.name}
                      </p>
                    )}
                    <p
                      id="photo-help"
                      className="mt-2 text-xs text-muted-foreground"
                    >
                      One JPG, PNG or WebP, up to 3 MB. Remove location metadata
                      and avoid identifiable people before uploading.
                    </p>
                  </div>
                </div>
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    required
                    checked={rights}
                    onChange={(e) => setRights(e.target.checked)}
                    className="mt-1 size-4 shrink-0 accent-[var(--brand-accent)]"
                  />
                  I have permission to share this photograph and allow WCRN to
                  review it for possible publication.
                </label>
              </>
            )}
          </>
        )}
        {step === 2 && (
          <>
            <div className="space-y-3 rounded-md border bg-white p-4">
              <h4 className="font-semibold">Review your details</h4>
              <p className="break-words text-sm">
                {name}
                <br />
                {email}
              </p>
              {schema.fields.map((f) => (
                <div key={f.id} className="break-words text-sm">
                  <p className="font-medium">{f.title}</p>
                  <p className="whitespace-pre-wrap text-muted-foreground">
                    {(Array.isArray(answers[f.id])
                      ? (answers[f.id] as string[]).join(", ")
                      : answers[f.id]) || "Not provided"}
                  </p>
                </div>
              ))}
              {photo && (
                <p className="break-all text-sm">Photograph: {photo.name}</p>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{CONTACT_NOTICE}</p>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 size-4 shrink-0 accent-[var(--brand-accent)]"
              />
              I understand how my submission will be used and agree to send it
              to WCRN.
            </label>
            <TurnstileWidget
              siteKey={schema.siteKey}
              action={`wcrn_${kind}`}
              onToken={setToken}
              reset={reset}
            />
          </>
        )}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        </div>
        {error && (
          <p
            role="alert"
            className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900"
          >
            {error}
          </p>
        )}
        <div className="flex gap-3">
          {step > 0 && (
            <button
              type="button"
              disabled={busy}
              className="rounded-md border px-4 py-3"
              onClick={() => go(step - 1)}
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={busy || (step === 2 && (!token || !consent))}
            className={`${primary} flex-1`}
          >
            {busy ? "Submitting…" : step < 2 ? "Continue" : "Submit response"}{" "}
            <ArrowRight size={17} />
          </button>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Your submission is sent directly to the WCRN team.
        </p>
      </form>
    </div>
  );
}
