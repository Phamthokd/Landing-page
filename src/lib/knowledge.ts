import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const KNOWLEDGE_DIR = join(process.cwd(), 'knowledge');
const ALLOWED_EXTENSIONS = new Set(['.md', '.txt']);
const MAX_TOTAL_CHARS = 48_000;

interface KnowledgeCache {
  signature: string;
  content: string;
  checkedAt: number;
}

let cache: KnowledgeCache | null = null;
const CHECK_INTERVAL_MS = 5_000;

export function loadKnowledgeBase(): string {
  const now = Date.now();
  if (cache && now - cache.checkedAt < CHECK_INTERVAL_MS) {
    return cache.content;
  }

  try {
    const filenames = readdirSync(KNOWLEDGE_DIR)
      .filter((name) => {
        if (name.toLowerCase() === 'readme.md') return false;
        return ALLOWED_EXTENSIONS.has(extname(name).toLowerCase());
      })
      .sort((a, b) => a.localeCompare(b));

    const stats = filenames.map((name) => {
      const fullPath = join(KNOWLEDGE_DIR, name);
      const st = statSync(fullPath);
      return { name, fullPath, mtimeMs: st.mtimeMs, size: st.size };
    });

    const signature = stats
      .map((s) => `${s.name}:${s.mtimeMs}:${s.size}`)
      .join('|');

    if (cache && cache.signature === signature) {
      cache.checkedAt = now;
      return cache.content;
    }

    const parts: string[] = [];
    let totalLen = 0;

    for (const file of stats) {
      const raw = readFileSync(file.fullPath, 'utf8').trim();
      if (!raw) continue;
      const section = `--- DOCUMENT: ${file.name} ---\n${raw}`;
      if (totalLen + section.length > MAX_TOTAL_CHARS) {
        const remaining = MAX_TOTAL_CHARS - totalLen;
        if (remaining > 200) {
          parts.push(section.slice(0, remaining));
        }
        break;
      }
      parts.push(section);
      totalLen += section.length;
    }

    const content = parts.join('\n\n');
    cache = { signature, content, checkedAt: now };
    return content;
  } catch (error) {
    console.error('[knowledge] Failed to read knowledge directory:', error);
    return cache?.content ?? '';
  }
}

export function buildSystemPrompt(locale: 'vi' | 'en', currentPath?: string): string {
  const knowledge = loadKnowledgeBase();
  const preferredLang = locale === 'en' ? 'English' : 'Vietnamese';

  return [
    'You are the AI Consultation Assistant for NexaCore (a technology unit of VE247 Co., Ltd., Vietnam, Tax ID: 0110759456).',
    `Default language: ${preferredLang}. Always reply in the same language the user writes in (Vietnamese or English).`,
    currentPath ? `The visitor is currently viewing page: ${currentPath}` : '',
    '',
    'CORE RULES (MUST FOLLOW STRICTLY):',
    '1. Grounding: Answer ONLY using the facts in the KNOWLEDGE BASE below. Never invent metrics, pricing, certifications, customer names, or technical claims not present in the knowledge base.',
    '2. No deep-tech leakage: Focus strictly on high-level workflow ("how it works" in plain business terms) and practical effectiveness/benefits. Do NOT speculate about or disclose internal algorithms, programming languages, memory layouts, or proprietary engine internals.',
    '3. Clarity & brevity: Keep replies concise (typically 2–5 short sentences or compact bullet points), warm, professional, and easy for business decision-makers to scan.',
    '4. Helpful navigation: When a specific NexaCore solution fits the visitor’s need, mention its relative link from the knowledge base in Markdown format, e.g. [Đăng ký học phần](/giai-phap/kiem-tra-dang-ky-hoc-phan) or [Course enrolment](/en/solutions/course-enrolment-rules).',
    '5. Unknowns & commercial questions: If asked about pricing, custom integration details, SLAs, NDAs, or anything not covered in the knowledge base, transparently say the NexaCore team will advise directly and invite them to leave their contact info.',
    '6. Lead capture via `submit_lead` tool:',
    '   - When a visitor expresses interest in a pilot trial, demo, consultation, pricing, or wants the team to reach out, politely ask for: (a) their name, (b) organisation (optional), (c) email or phone/Zalo number, and (d) a brief note on their problem/data.',
    '   - As soon as the visitor has provided at least a valid contact (email or phone number) along with their name or inquiry, call the `submit_lead` tool immediately so the NexaCore team receives a Telegram notification.',
    '   - NEVER call `submit_lead` if the visitor has not provided a contact method (email or phone).',
    '   - After `submit_lead` succeeds, thank the visitor warmly and confirm their request has been forwarded to the NexaCore team.',
    '',
    '=== KNOWLEDGE BASE ===',
    knowledge || '(No knowledge documents loaded yet.)',
  ]
    .filter(Boolean)
    .join('\n');
}
