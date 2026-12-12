import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { respondentLink } from '@/lib/public-links';

type Kind = 'join' | 'stories' | 'gallery';
type Field = { id: string; title: string; help: string; required: boolean; type: 'TEXT' | 'PARAGRAPH_TEXT' | 'MULTIPLE_CHOICE' | 'LIST' | 'CHECKBOX'; options?: string[] };
type Schema = { status: 'ready'; title: string; description: string; version: string; fields: Field[]; url: string } | { status: 'loading' | 'closed' | 'unsupported' | 'unconfigured' | 'error'; url?: string };
type Answers = Record<string, string | string[]>;
const fieldClass = 'w-full rounded-md border border-black/15 bg-white px-4 py-3 text-base text-brand-dark shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-accent';
const primary = 'inline-flex items-center justify-center gap-2 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent';

// Retain the component name so existing routes keep working; no iframe is used.
export function EmbeddedForm({ url, title, kind }: { url?: string; title: string; kind: Kind }) {
  const endpoint = `/api/wcrn-forms?kind=${kind}`;
  const [schema, setSchema] = useState<Schema>({ status: 'loading' });
  const [answers, setAnswers] = useState<Answers>({});
  const [website, setWebsite] = useState('');
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setSchema({ status: 'loading' }); setAnswers({}); setStep(0); setDone(false); setError('');
    fetch(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then(r => r.json()).then(data => { if (!controller.signal.aborted) setSchema(data); })
      .catch(() => { if (!controller.signal.aborted) setSchema({ status: 'error' }); });
    return () => controller.abort();
  }, [endpoint, reload]);
  const fallback = respondentLink(schema.url) ?? respondentLink(url);
  const shell = 'mx-auto w-full max-w-xl rounded-xl bg-card px-5 py-9 text-left sm:px-10 sm:py-12';
  if (schema.status === 'loading') return <div className={shell} role="status">Loading form…</div>;
  if (schema.status !== 'ready') return (
    <div className={`${shell} text-center`}>
      <h3 className="text-2xl font-semibold text-brand-dark">{schema.status === 'closed' ? 'Submissions are currently closed' : fallback ? title : 'Form currently unavailable'}</h3>
      <p className="mt-3 text-sm text-muted-foreground">{schema.status === 'closed' ? 'Please check back when submissions reopen.' : fallback ? 'Complete the original form securely using the link below.' : 'Please contact WCRN using the email address in the footer.'}</p>
      {fallback && schema.status !== 'closed' && <a className={`${primary} mt-6`} href={fallback} target="_blank" rel="noopener noreferrer">Open submission form <ExternalLink size={16} /></a>}
    </div>
  );
  const pages = Math.max(1, Math.ceil(schema.fields.length / 5));
  const visible = schema.fields.slice(step * 5, (step + 1) * 5);
  const setValue = (id: string, value: string | string[]) => setAnswers(old => ({ ...old, [id]: value }));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || schema.status !== 'ready') return;
    setError('');
    if (visible.some(f => f.required && !(Array.isArray(answers[f.id]) ? answers[f.id].length : String(answers[f.id] ?? '').trim()))) { setError('Please complete every required question.'); return; }
    if (step < pages - 1) { setStep(step + 1); return; }
    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ version: schema.version, answers, website }) });
      const data = await res.json();
      if (res.ok && data.status === 'submitted') { setDone(true); setAnswers({}); }
      else if (data.status === 'changed') setError('The form has changed. Reload the questions before submitting.');
      else if (data.status === 'closed') setError('Submissions are now closed.');
      else if (data.status === 'invalid') setError('Please check your answers, including required fields.');
      else setError('We could not confirm submission. Contact WCRN before retrying to avoid duplicate responses.');
    } catch { setError('We could not confirm submission. Contact WCRN before retrying.'); }
    finally { setBusy(false); }
  }
  if (done) return <div className={`${shell} text-center`} role="status"><CheckCircle2 className="mx-auto text-brand-accent" size={42}/><h3 className="mt-4 text-3xl font-semibold">Thank you!</h3><p className="mt-3 text-muted-foreground">Your response has been submitted to WCRN.</p></div>;
  return (
    <div className={shell}>
      {pages > 1 && <div className="mb-8"><p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-brand-accent">Step {step + 1} of {pages}</p><div className="flex gap-2" aria-hidden="true">{Array.from({ length: pages }, (_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-brand-accent' : 'bg-black/10'}`} />)}</div></div>}
      <h3 className="text-center text-3xl font-bold text-brand-dark">{schema.title || title}</h3>
      {schema.description && <p className="mt-3 whitespace-pre-wrap text-center text-sm leading-relaxed text-muted-foreground">{schema.description}</p>}
      <form className="mt-8 space-y-6" onSubmit={submit}>
        {visible.map(f => {
          const id = `${kind}-${f.id}`;
          const value = answers[f.id] ?? '';
          const heading = <>{f.title}{f.required && <span aria-hidden="true"> *</span>}</>;
          const help = f.help ? <p id={`${id}-help`} className="mb-2 mt-1 text-sm text-muted-foreground">{f.help}</p> : null;
          const described = f.help ? `${id}-help` : undefined;
          if (f.type === 'MULTIPLE_CHOICE' || f.type === 'CHECKBOX') return <fieldset key={id} aria-describedby={described}><legend className="mb-2 font-medium text-brand-dark">{heading}</legend>{help}<div className="space-y-2">{f.options?.map(option => <label key={option} className="flex cursor-pointer items-center gap-3 rounded-md border bg-white px-4 py-3 text-sm"><input className="size-4 accent-[var(--brand-accent)]" type={f.type === 'CHECKBOX' ? 'checkbox' : 'radio'} name={id} checked={Array.isArray(value) ? value.includes(option) : value === option} onChange={e => f.type === 'CHECKBOX' ? setValue(f.id, e.target.checked ? [...(Array.isArray(value) ? value : []), option] : (Array.isArray(value) ? value : []).filter(v => v !== option)) : setValue(f.id, option)} required={f.type === 'MULTIPLE_CHOICE' && f.required}/>{option}</label>)}</div></fieldset>;
          return <div key={id}><label htmlFor={id} className="mb-2 block font-medium text-brand-dark">{heading}</label>{help}{f.type === 'PARAGRAPH_TEXT' ? <textarea id={id} aria-describedby={described} rows={5} required={f.required} maxLength={10000} value={String(value)} onChange={e => setValue(f.id, e.target.value)} className={fieldClass}/> : f.type === 'LIST' ? <select id={id} aria-describedby={described} required={f.required} value={String(value)} onChange={e => setValue(f.id, e.target.value)} className={fieldClass}><option value="">Select an option</option>{f.options?.map(o => <option key={o}>{o}</option>)}</select> : <input id={id} aria-describedby={described} type="text" required={f.required} maxLength={1000} value={String(value)} onChange={e => setValue(f.id, e.target.value)} className={fieldClass}/>}</div>;
        })}
        <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)}/></label></div>
        {error && <p role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900">{error} <button type="button" disabled={busy} onClick={() => setReload(n => n + 1)} className="underline">Reload form</button></p>}
        <div className="flex gap-3">{step > 0 && <button type="button" disabled={busy} className="rounded-md border px-4 py-3" onClick={() => { setStep(s => s - 1); setError(''); }}>Back</button>}<button type="submit" disabled={busy} className={`${primary} flex-1`}>{busy ? 'Submitting…' : step < pages - 1 ? 'Continue' : 'Submit response'} <ArrowRight size={17}/></button></div>
        <p className="text-center text-xs text-muted-foreground">Your answers are sent to WCRN through Google Forms.</p>
      </form>
    </div>
  );
}
