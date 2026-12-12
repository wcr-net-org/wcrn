/** Public content URLs must be real HTTP(S) links, not executable schemes. */
export function publicUrl(value?: string | null): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

/** Handle older CMS entries where the paper URL was saved in the excerpt. */
export function researchPresentation(excerpt?: string | null, paperUrl?: string | null) {
  const summary = excerpt?.trim() ?? '';
  const legacyUrl = /^https?:\/\/\S+$/i.test(summary) ? publicUrl(summary) : undefined;
  return { summary: legacyUrl ? '' : summary, paperUrl: publicUrl(paperUrl) ?? legacyUrl };
}

export type FormLink = { status: 'ready'; url: string } | { status: 'closed' | 'missing' | 'unsupported' };

/** Only embed public respondent URLs from the supported providers. */
export function formEmbedUrl(value?: string | null): FormLink {
  if (!value?.trim()) return { status: 'missing' };
  const safe = publicUrl(value);
  if (!safe) return { status: 'unsupported' };
  const url = new URL(safe);
  if (url.protocol !== 'https:' || url.port) return { status: 'unsupported' };
  if (url.hostname === 'docs.google.com') {
    if (/^\/forms\/d\/(?:e\/)?[\w-]+\/closedform\/?$/.test(url.pathname)) return { status: 'closed' };
    if (/^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)) {
      url.searchParams.set('embedded', 'true');
      return { status: 'ready', url: url.href };
    }
  }
  if (['forms.office.com', 'forms.microsoft.com', 'forms.cloud.microsoft'].includes(url.hostname) &&
      /^\/(?:Pages\/)?ResponsePage\.aspx$/i.test(url.pathname) && url.searchParams.get('id')) {
    url.searchParams.set('embed', 'true');
    return { status: 'ready', url: url.href };
  }
  return { status: 'unsupported' };
}

export function socialUrl(value: string | undefined, network: 'instagram' | 'linkedin'): string | undefined {
  const safe = publicUrl(value);
  if (!safe) return undefined;
  const url = new URL(safe);
  const domain = network === 'instagram' ? 'instagram.com' : 'linkedin.com';
  if (url.protocol !== 'https:' || url.port || ![domain, `www.${domain}`].includes(url.hostname) || !/^\/[\w-]/.test(url.pathname) || /[{}]|%7B|%7D/i.test(url.pathname)) return undefined;
  return url.href;
}

/** Respondent links, including supported short links, for the external fallback. */
export function respondentLink(value?: string | null): string | undefined {
  const safe = publicUrl(value);
  if (!safe) return undefined;
  const u = new URL(safe);
  if (u.protocol !== 'https:' || u.port) return undefined;
  if (u.hostname === 'forms.gle' && /^\/[\w-]+\/?$/.test(u.pathname)) return u.href;
  if (['forms.office.com', 'forms.microsoft.com', 'forms.cloud.microsoft'].includes(u.hostname) && /^\/(?:r|e)\/[\w-]+\/?$/i.test(u.pathname)) return u.href;
  const form = formEmbedUrl(safe);
  if (form.status === 'ready') {
    const target = new URL(form.url);
    target.searchParams.delete('embedded');
    target.searchParams.delete('embed');
    return target.href;
  }
  return undefined;
}
