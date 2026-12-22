export interface LeadPayload {
  name: string;
  organization?: string;
  contact: string;
  solution?: string;
  message: string;
  locale?: 'vi' | 'en';
  pagePath?: string;
  source?: 'chat_ai' | 'chat_form';
}

export interface TelegramSendResult {
  sent: boolean;
  reason?: 'not_configured' | 'api_error' | 'network_error';
  errorDetail?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cleanField(value: string | undefined, maxLen = 500): string {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
}

export async function sendLeadToTelegram(
  payload: LeadPayload
): Promise<TelegramSendResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const threadIdRaw = process.env.TELEGRAM_THREAD_ID?.trim();

  if (!botToken || !chatId) {
    console.warn(
      '[telegram] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured. Lead payload:',
      {
        name: payload.name,
        organization: payload.organization,
        contact: payload.contact,
        solution: payload.solution,
      }
    );
    return { sent: false, reason: 'not_configured' };
  }

  const name = cleanField(payload.name, 120) || 'Chưa cung cấp';
  const organization = cleanField(payload.organization, 160);
  const contact = cleanField(payload.contact, 160);
  const solution = cleanField(payload.solution, 160);
  const message = cleanField(payload.message, 1500) || 'Yêu cầu tư vấn / chạy thử';
  const pagePath = cleanField(payload.pagePath, 200);
  const sourceLabel =
    payload.source === 'chat_form'
      ? 'Form nhanh trong Chatbot'
      : 'Hội thoại Chatbot AI';

  const timestamp = new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'short',
    timeStyle: 'medium',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date());

  const lines = [
    '🔔 <b>Khách hàng mới từ Chatbot NexaCore</b>',
    '',
    `👤 <b>Họ tên:</b> ${escapeHtml(name)}`,
    organization ? `🏢 <b>Đơn vị:</b> ${escapeHtml(organization)}` : null,
    `📞 <b>Liên hệ:</b> ${escapeHtml(contact)}`,
    solution ? `🧩 <b>Giải pháp quan tâm:</b> ${escapeHtml(solution)}` : null,
    `📝 <b>Nhu cầu / Bài toán:</b>\n${escapeHtml(message)}`,
    '',
    `💬 <b>Nguồn:</b> ${escapeHtml(sourceLabel)} (${(payload.locale ?? 'vi').toUpperCase()})`,
    pagePath ? `🔗 <b>Trang:</b> ${escapeHtml(pagePath)}` : null,
    `🕒 <b>Thời gian:</b> ${escapeHtml(timestamp)}`,
  ].filter(Boolean);

  const body: Record<string, unknown> = {
    chat_id: chatId,
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  };

  if (threadIdRaw && /^\d+$/.test(threadIdRaw)) {
    body.message_thread_id = Number(threadIdRaw);
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10_000),
      }
    );

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(
        `[telegram] API error (${response.status}):`,
        errorText.slice(0, 300)
      );
      return {
        sent: false,
        reason: 'api_error',
        errorDetail: `HTTP ${response.status}`,
      };
    }

    return { sent: true };
  } catch (error) {
    console.error('[telegram] Network error:', error);
    return {
      sent: false,
      reason: 'network_error',
      errorDetail: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
