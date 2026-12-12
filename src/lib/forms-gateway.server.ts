import { env } from 'node:process';

const kinds = ['join', 'stories', 'gallery'];
const reply = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

// Only the explicitly configured server-to-server URL can receive the shared secret.
export async function handleFormsRequest(request: Request): Promise<Response | undefined> {
  const url = new URL(request.url);
  if (url.pathname !== '/api/wcrn-forms') return undefined;
  const kind = url.searchParams.get('kind') ?? '';
  if (!kinds.includes(kind)) return reply({ status: 'error' }, 400);
  if (request.method !== 'GET' && request.method !== 'POST') return reply({ status: 'error' }, 405);
  const endpoint = env.WCRN_FORMS_SCRIPT_URL;
  const secret = env.WCRN_FORMS_SECRET;
  if (!endpoint || !secret || secret.length < 32) return reply({ status: 'unconfigured' });
  try {
    const target = new URL(endpoint);
    if (target.protocol !== 'https:' || target.hostname !== 'script.google.com' || target.port || target.username || target.password || !/^\/macros\/s\/[\w-]+\/exec$/.test(target.pathname)) return reply({ status: 'unconfigured' });
    let payload: Record<string, unknown> = {};
    if (request.method === 'POST') {
      const origin = request.headers.get('origin');
      // No cross-origin form POSTs. Also reject ordinary HTML form submissions.
      if (origin !== url.origin || !request.headers.get('content-type')?.startsWith('application/json')) return reply({ status: 'error' }, 403);
      if (Number(request.headers.get('content-length')) > 80000) return reply({ status: 'error' }, 413);
      const raw = await request.text();
      if (raw.length > 80000) return reply({ status: 'error' }, 413);
      payload = JSON.parse(raw);
      if (!payload || typeof payload !== 'object' || Array.isArray(payload) || payload.website || typeof payload.version !== 'string' || !payload.answers || typeof payload.answers !== 'object' || Array.isArray(payload.answers)) return reply({ status: 'error' }, 400);
    }
    const result = await fetch(target.href, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, kind, action: request.method === 'GET' ? 'schema' : 'submit', version: payload.version, answers: payload.answers }),
      signal: AbortSignal.timeout(25000), cache: 'no-store',
    });
    if (!result.ok) return reply({ status: 'error' }, 502);
    const data = await result.json();
    if (!data || typeof data.status !== 'string') return reply({ status: 'error' }, 502);
    return reply(data);
  } catch {
    // Never log submitted answers, the secret or upstream response bodies.
    return reply({ status: 'error' }, 502);
  }
}
