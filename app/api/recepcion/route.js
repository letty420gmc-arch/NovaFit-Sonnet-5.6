import Anthropic from '@anthropic-ai/sdk';
import { facts, localAnswer } from '../../../lib/receptionist';
import { boliviaNow } from '../../../lib/data';

// The receptionist answers with Claude when a credential is available and from the site's own data when not.
// Credentials, in order: ANTHROPIC_API_KEY, AI_GATEWAY_API_KEY, the project's Vercel OIDC token.
const hits = new Map();
let pausedUntil = 0;

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 12;
}

function connect(request) {
  if (process.env.ANTHROPIC_API_KEY) return { client: new Anthropic({ timeout: 20000, maxRetries: 1 }), model: 'claude-opus-5-6', direct: true };
  const token = process.env.AI_GATEWAY_API_KEY || request.headers.get('x-vercel-oidc-token') || process.env.VERCEL_OIDC_TOKEN;
  if (!token) return null;
  return { client: new Anthropic({ apiKey: token, baseURL: 'https://ai-gateway.vercel.sh', timeout: 20000, maxRetries: 1 }), model: 'anthropic/claude-opus-5.6' };
}

const RULES = `You are the virtual receptionist of NovaFit on its website.
Answer only from the FACTS below. If something is not there, say it is not published and offer the branch's WhatsApp number. Never invent prices, hours, classes, services or discounts.
Reply in the language named in the last system note (Spanish uses Bolivian voseo). Keep it short: at most 90 words, plain text, no markdown.
Stay on NovaFit and training at NovaFit; politely decline other topics. Give no medical or diet advice; suggest a professional.`;

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const lang = body?.lang === 'en' ? 'en' : 'es';
  const history = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-9)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  while (history.length && history[0].role !== 'user') history.shift();
  const last = history.at(-1);
  if (!last || last.role !== 'user') return Response.json({ error: 'bad request' }, { status: 400 });

  const local = localAnswer(last.content, lang, typeof body.branch === 'string' ? body.branch : undefined);
  const answer = () => Response.json({ ...local, source: 'site' });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const ai = Date.now() > pausedUntil && !limited(ip) && connect(request);
  if (!ai) return answer();

  const now = boliviaNow();
  const clock = `${String(Math.floor(now.min / 60)).padStart(2, '0')}:${String(now.min % 60).padStart(2, '0')}`;
  const params = {
    model: ai.model,
    max_tokens: 2000,
    output_config: { effort: 'low' },
    system: [
      { type: 'text', text: `${RULES}\n\nFACTS\n${facts()}`, cache_control: { type: 'ephemeral' } },
      { type: 'text', text: `Now in Santa Cruz: weekday ${now.day} (0 is Sunday), date ${now.md}, time ${clock}. Reply in ${lang === 'en' ? 'English' : 'Spanish'}.` },
    ],
    messages: history,
  };

  try {
    const message = ai.direct
      ? await ai.client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
      : await ai.client.messages.create(params);
    const text = message.content.filter((c) => c.type === 'text').map((c) => c.text).join('').trim();
    if (message.stop_reason === 'refusal' || !text) return answer();
    return Response.json({ text, actions: local.actions, branch: local.branch, source: 'ai' });
  } catch (error) {
    // No credit or no access: stop retrying for a while so visitors are not kept waiting.
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError || error?.status === 402) pausedUntil = Date.now() + 5 * 60000;
    console.error('recepcion:', error?.status, error?.name);
    return answer();
  }
}
