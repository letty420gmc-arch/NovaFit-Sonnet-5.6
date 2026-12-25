import { localAnswer } from '../../../lib/receptionist';

// The receptionist answers from the site's own data. No outside service, no key, no cost per message.
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const last = Array.isArray(body?.messages) ? body.messages.at(-1) : null;
  if (last?.role !== 'user' || typeof last.content !== 'string' || !last.content.trim()) return Response.json({ error: 'bad request' }, { status: 400 });
  const lang = body.lang === 'en' ? 'en' : 'es';
  return Response.json(localAnswer(last.content.slice(0, 600), lang, typeof body.branch === 'string' ? body.branch : undefined));
}
