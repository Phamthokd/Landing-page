import { NextResponse } from 'next/server';
import { buildSystemPrompt } from '@/lib/knowledge';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { sendLeadToTelegram } from '@/lib/telegram';

export const runtime = 'nodejs';

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface GeminiPart {
  text?: string;
  functionCall?: {
    name: string;
    args?: Record<string, unknown>;
  };
  functionResponse?: {
    name: string;
    response: Record<string, unknown>;
  };
  [key: string]: unknown;
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiPart[];
}

interface GeminiApiResponse {
  candidates?: Array<{
    content?: GeminiContent;
    finishReason?: string;
  }>;
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

const MAX_HISTORY_MESSAGES = 16;
const MAX_MESSAGE_LENGTH = 1_200;
const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;

const SUBMIT_LEAD_TOOL = {
  functionDeclarations: [
    {
      name: 'submit_lead',
      description:
        'Forward a customer consultation or pilot trial request to the NexaCore team via Telegram. Call ONLY after the customer has provided a contact method (email or phone/Zalo number).',
      parameters: {
        type: 'OBJECT',
        properties: {
          name: {
            type: 'STRING',
            description: 'Customer full name (if provided)',
          },
          organization: {
            type: 'STRING',
            description: 'Company, university, or organisation name (if provided)',
          },
          contact: {
            type: 'STRING',
            description: 'Customer email address or phone/Zalo number',
          },
          solution: {
            type: 'STRING',
            description: 'Relevant NexaCore solution or topic of interest',
          },
          message: {
            type: 'STRING',
            description:
              'Concise summary of the customer problem, available data, or consultation request',
          },
        },
        required: ['contact', 'message'],
      },
    },
  ],
};

function extractText(parts?: GeminiPart[]): string {
  if (!parts) return '';
  return parts
    .filter((p) => p.thought !== true)
    .map((p) => (typeof p.text === 'string' ? p.text : ''))
    .join('')
    .trim();
}

function asString(value: unknown, maxLen = 500): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

async function callGemini(
  apiKey: string,
  model: string,
  systemInstruction: string,
  contents: GeminiContent[],
  includeTools: boolean
): Promise<{ ok: true; data: GeminiApiResponse } | { ok: false; status: number; detail: string }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const payload: Record<string, unknown> = {
    systemInstruction: {
      parts: [{ text: systemInstruction }],
    },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024,
    },
  };

  if (includeTools) {
    payload.tools = [SUBMIT_LEAD_TOOL];
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(25_000),
  });

  const data = (await response.json().catch(() => ({}))) as GeminiApiResponse;

  if (!response.ok) {
    const detail = data.error?.message ?? `HTTP ${response.status}`;
    return { ok: false, status: response.status, detail };
  }

  return { ok: true, data };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limitResult = checkRateLimit(
    `chat:${ip}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS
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

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { errorCode: 'missing_api_key' },
      { status: 503 }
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
  const locale: 'vi' | 'en' = raw.locale === 'en' ? 'en' : 'vi';
  const pagePath =
    typeof raw.pagePath === 'string' ? raw.pagePath.slice(0, 200) : undefined;

  if (!Array.isArray(raw.messages) || raw.messages.length === 0) {
    return NextResponse.json({ errorCode: 'empty_messages' }, { status: 400 });
  }

  const sanitized: IncomingMessage[] = [];
  for (const item of raw.messages.slice(-MAX_HISTORY_MESSAGES)) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as Record<string, unknown>;
    const role =
      msg.role === 'user' || msg.role === 'assistant' ? msg.role : null;
    const content =
      typeof msg.content === 'string'
        ? msg.content.trim().slice(0, MAX_MESSAGE_LENGTH)
        : '';
    if (role && content) {
      sanitized.push({ role, content });
    }
  }

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return NextResponse.json({ errorCode: 'invalid_messages' }, { status: 400 });
  }

  const contents: GeminiContent[] = sanitized.map((msg) => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }));

  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';
  const systemPrompt = buildSystemPrompt(locale, pagePath);

  try {
    const firstTurn = await callGemini(
      apiKey,
      model,
      systemPrompt,
      contents,
      true
    );

    if (!firstTurn.ok) {
      console.error('[chat] Gemini API error:', firstTurn.status, firstTurn.detail);
      return NextResponse.json(
        { errorCode: 'ai_unavailable' },
        { status: 502 }
      );
    }

    const candidateContent = firstTurn.data.candidates?.[0]?.content;
    const parts = candidateContent?.parts ?? [];
    const fnCallPart = parts.find((p) => p.functionCall?.name === 'submit_lead');

    if (fnCallPart?.functionCall) {
      const args = fnCallPart.functionCall.args ?? {};
      const contact = asString(args.contact, 160);
      const message = asString(args.message, 1500);
      const name = asString(args.name, 120);
      const organization = asString(args.organization, 160);
      const solution = asString(args.solution, 160);

      let telegramDelivered = false;
      let toolResult: Record<string, unknown>;

      if (!contact) {
        toolResult = {
          ok: false,
          reason: 'missing_contact',
          instruction:
            'Ask the customer politely for their email address or phone/Zalo number before submitting.',
        };
      } else {
        const tg = await sendLeadToTelegram({
          name: name || (locale === 'en' ? 'Website visitor' : 'Khách truy cập'),
          organization,
          contact,
          solution,
          message:
            message ||
            sanitized[sanitized.length - 1].content,
          locale,
          pagePath,
          source: 'chat_ai',
        });
        telegramDelivered = tg.sent;
        toolResult = tg.sent
          ? { ok: true, status: 'delivered_to_telegram' }
          : {
              ok: false,
              status: tg.reason ?? 'delivery_failed',
              instruction:
                'Apologise briefly that instant notification is temporarily unavailable and ask them to use the pilot request form on the page.',
            };
      }

      const followUpContents: GeminiContent[] = [
        ...contents,
        candidateContent ?? { role: 'model', parts: [fnCallPart] },
        {
          role: 'user',
          parts: [
            {
              functionResponse: {
                name: 'submit_lead',
                response: toolResult,
              },
            },
          ],
        },
      ];

      const secondTurn = await callGemini(
        apiKey,
        model,
        systemPrompt,
        followUpContents,
        false
      );

      const secondText = secondTurn.ok
        ? extractText(secondTurn.data.candidates?.[0]?.content?.parts)
        : '';

      const fallbackReply = telegramDelivered
        ? locale === 'en'
          ? 'Thank you! I have forwarded your contact details and inquiry to the NexaCore team. We will get back to you shortly.'
          : 'Cảm ơn bạn! Tôi đã chuyển thông tin liên hệ và nhu cầu của bạn tới đội ngũ NexaCore. Chúng tôi sẽ phản hồi sớm nhất.'
        : locale === 'en'
          ? 'Sorry, our instant notification channel is currently unavailable. Please use the pilot request section at the bottom of the page so we do not miss your inquiry.'
          : 'Xin lỗi, kênh thông báo tự động hiện đang tạm gián đoạn. Bạn vui lòng để lại yêu cầu tại mục Đề nghị chạy thử ở cuối trang để đội ngũ NexaCore hỗ trợ nhé.';

      return NextResponse.json({
        reply: secondText || fallbackReply,
        leadSubmitted: telegramDelivered,
      });
    }

    const replyText = extractText(parts);
    if (!replyText) {
      return NextResponse.json(
        { errorCode: 'empty_reply' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      reply: replyText,
      leadSubmitted: false,
    });
  } catch (error) {
    console.error('[chat] Unexpected error:', error);
    return NextResponse.json({ errorCode: 'ai_unavailable' }, { status: 502 });
  }
}
