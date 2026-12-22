import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { sendLeadToTelegram } from '@/lib/telegram';

export const runtime = 'nodejs';

const LEAD_LIMIT_MAX = 5;
const LEAD_LIMIT_WINDOW_MS = 10 * 60 * 1_000;

function readString(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limitResult = checkRateLimit(
    `lead:${ip}`,
    LEAD_LIMIT_MAX,
    LEAD_LIMIT_WINDOW_MS
  );

  if (!limitResult.allowed) {
    return NextResponse.json(
      { errorCode: 'rate_limited', retryAfterSec: limitResult.retryAfterSec },
      {
        status: 429,
        headers: { 'Retry-After': String(limitResult.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errorCode: 'invalid_json' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ errorCode: 'invalid_payload' }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const name = readString(raw.name, 120);
  const organization = readString(raw.organization, 160);
  const contact = readString(raw.contact, 160);
  const solution = readString(raw.solution, 160);
  const message = readString(raw.message, 1500);
  const locale: 'vi' | 'en' = raw.locale === 'en' ? 'en' : 'vi';
  const pagePath = readString(raw.pagePath, 200);

  if (!name || !contact) {
    return NextResponse.json(
      { errorCode: 'missing_required_fields' },
      { status: 400 }
    );
  }

  const result = await sendLeadToTelegram({
    name,
    organization,
    contact,
    solution,
    message:
      message ||
      (locale === 'en'
        ? 'Requested a consultation via NexaCore AI chat widget.'
        : 'Đề nghị tư vấn qua khung chat NexaCore.'),
    locale,
    pagePath,
    source: 'chat_form',
  });

  if (!result.sent) {
    const status = result.reason === 'not_configured' ? 503 : 502;
    return NextResponse.json(
      { errorCode: result.reason ?? 'delivery_failed' },
      { status }
    );
  }

  return NextResponse.json({ ok: true });
}
