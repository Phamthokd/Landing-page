'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useMessages, useTranslations } from 'next-intl';
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  leadSubmitted?: boolean;
}

const STORAGE_KEY = 'nx-chat-history-v1';

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokenRegex = /(\[([^\]]+)\]\((\/[^\s)]+)\)|\*\*([^*]+)\*\*)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[2] && match[3]) {
      nodes.push(
        <NextLink
          key={`lnk-${match.index}`}
          href={match[3]}
          className="chat-link"
        >
          {match[2]}
        </NextLink>
      );
    } else if (match[4]) {
      nodes.push(<strong key={`b-${match.index}`}>{match[4]}</strong>);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function renderMessageContent(content: string): ReactNode {
  const blocks = content.split(/\n{2,}/).filter((b) => b.trim().length > 0);

  return blocks.map((block, blockIdx) => {
    const lines = block
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const isList = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));

    if (isList) {
      return (
        <ul className="chat-list" key={`blk-${blockIdx}`}>
          {lines.map((line, liIdx) => (
            <li key={`li-${liIdx}`}>
              {renderInlineMarkdown(line.replace(/^[-*•]\s+/, ''))}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={`blk-${blockIdx}`}>
        {lines.map((line, lineIdx) => (
          <span key={`ln-${lineIdx}`}>
            {lineIdx > 0 ? <br /> : null}
            {renderInlineMarkdown(line)}
          </span>
        ))}
      </p>
    );
  });
}

export function ChatWidget() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations('chat');
  const messagesBundle = useMessages();
  const quickPrompts = messagesBundle.chat.quickPrompts;
  const solutionItems = messagesBundle.solutionsSection.items;

  const [isOpen, setIsOpen] = useState(false);
  const [hasLoadedHistory, setHasLoadedHistory] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState('');

  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadOrg, setLeadOrg] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadSolution, setLeadSolution] = useState('');
  const [leadNote, setLeadNote] = useState('');
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadError, setLeadError] = useState('');

  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending, showLeadForm, isOpen]);

  function persistHistory(nextMessages: ChatMessage[]) {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(nextMessages.slice(-16))
      );
    } catch {
      // Ignore storage write errors
    }
  }

  function handleOpen() {
    if (!hasLoadedHistory) {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ChatMessage[];
          if (Array.isArray(parsed)) {
            setMessages(parsed.slice(-16));
          }
        }
      } catch {
        // Ignore storage read errors
      }
      setHasLoadedHistory(true);
    }
    setIsOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function handleReset() {
    setMessages([]);
    setErrorText('');
    setShowLeadForm(false);
    setLeadError('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  async function sendMessageText(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    setErrorText('');
    setShowLeadForm(false);

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    persistHistory(nextHistory);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          pagePath: pathname,
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        leadSubmitted?: boolean;
        errorCode?: string;
      };

      if (!response.ok || !data.reply) {
        if (data.errorCode === 'rate_limited') {
          setErrorText(t('errorRateLimited'));
        } else if (data.errorCode === 'missing_api_key') {
          setErrorText(t('errorNotConfigured'));
        } else {
          setErrorText(t('errorGeneric'));
        }
        return;
      }

      const botMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: data.reply,
        leadSubmitted: Boolean(data.leadSubmitted),
      };

      const updated = [...nextHistory, botMessage];
      setMessages(updated);
      persistHistory(updated);
    } catch {
      setErrorText(t('errorGeneric'));
    } finally {
      setIsSending(false);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessageText(input);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessageText(input);
    }
  }

  async function handleLeadFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingLead) return;

    const cleanName = leadName.trim();
    const cleanContact = leadContact.trim();
    if (!cleanName || !cleanContact) {
      setLeadError(t('leadMissingFields'));
      return;
    }

    setLeadError('');
    setIsSubmittingLead(true);

    try {
      const matchedSolution = solutionItems.find(
        (item) => item.id === leadSolution
      );
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          organization: leadOrg.trim(),
          contact: cleanContact,
          solution: matchedSolution ? matchedSolution.title : '',
          message: leadNote.trim(),
          locale,
          pagePath: pathname,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        errorCode?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.errorCode === 'rate_limited') {
          setLeadError(t('errorRateLimited'));
        } else {
          setLeadError(t('leadError'));
        }
        return;
      }

      const confirmationMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: t('leadSuccessReply', { name: cleanName }),
        leadSubmitted: true,
      };
      const updated = [...messages, confirmationMessage];
      setMessages(updated);
      persistHistory(updated);

      setLeadName('');
      setLeadOrg('');
      setLeadContact('');
      setLeadSolution('');
      setLeadNote('');
      setShowLeadForm(false);
    } catch {
      setLeadError(t('leadError'));
    } finally {
      setIsSubmittingLead(false);
    }
  }

  return (
    <div className="chat-root">
      {isOpen ? (
        <section
          className="chat-panel"
          role="dialog"
          aria-label={t('dialogAria')}
        >
          <header className="chat-head">
            <div className="chat-title-wrap">
              <span className="chat-badge" aria-hidden="true">
                <Sparkles size={15} />
              </span>
              <div>
                <h2>{t('title')}</h2>
                <p>{t('subtitle')}</p>
              </div>
            </div>
            <div className="chat-head-acts">
              <button
                type="button"
                className={`chat-icon-btn${showLeadForm ? ' active' : ''}`}
                title={t('leaveContactBtn')}
                aria-label={t('leaveContactBtn')}
                aria-pressed={showLeadForm}
                onClick={() => {
                  setLeadError('');
                  setShowLeadForm((prev) => !prev);
                }}
              >
                <UserPlus size={16} />
              </button>
              <button
                type="button"
                className="chat-icon-btn"
                title={t('resetBtn')}
                aria-label={t('resetBtn')}
                onClick={handleReset}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="chat-icon-btn"
                title={t('closeBtn')}
                aria-label={t('closeBtn')}
                onClick={() => setIsOpen(false)}
              >
                <X size={17} />
              </button>
            </div>
          </header>

          {showLeadForm ? (
            <form
              className="chat-lead-form"
              onSubmit={handleLeadFormSubmit}
              noValidate
            >
              <div className="chat-lead-head">
                <b>{t('leadTitle')}</b>
                <p>{t('leadSubtitle')}</p>
              </div>

              <label className="chat-field">
                <span>{t('leadNameLabel')}</span>
                <input
                  type="text"
                  required
                  value={leadName}
                  placeholder={t('leadNamePlaceholder')}
                  onChange={(e) => setLeadName(e.target.value)}
                />
              </label>

              <label className="chat-field">
                <span>{t('leadOrgLabel')}</span>
                <input
                  type="text"
                  value={leadOrg}
                  placeholder={t('leadOrgPlaceholder')}
                  onChange={(e) => setLeadOrg(e.target.value)}
                />
              </label>

              <label className="chat-field">
                <span>{t('leadContactLabel')}</span>
                <input
                  type="text"
                  required
                  value={leadContact}
                  placeholder={t('leadContactPlaceholder')}
                  onChange={(e) => setLeadContact(e.target.value)}
                />
              </label>

              <label className="chat-field">
                <span>{t('leadSolutionLabel')}</span>
                <select
                  value={leadSolution}
                  onChange={(e) => setLeadSolution(e.target.value)}
                >
                  <option value="">{t('leadSolutionDefault')}</option>
                  {solutionItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="chat-field">
                <span>{t('leadNoteLabel')}</span>
                <textarea
                  rows={2}
                  value={leadNote}
                  placeholder={t('leadNotePlaceholder')}
                  onChange={(e) => setLeadNote(e.target.value)}
                />
              </label>

              {leadError ? (
                <p className="chat-err" role="alert">
                  {leadError}
                </p>
              ) : null}

              <div className="chat-lead-actions">
                <button
                  type="submit"
                  className="chat-lead-submit"
                  disabled={isSubmittingLead}
                >
                  {isSubmittingLead ? t('leadSending') : t('leadSubmitBtn')}
                </button>
                <button
                  type="button"
                  className="chat-lead-cancel"
                  onClick={() => setShowLeadForm(false)}
                >
                  {t('leadCancelBtn')}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="chat-body" role="log" aria-live="polite">
                <div className="chat-msg assistant">
                  <div className="chat-bubble">
                    <p>{t('welcome')}</p>
                  </div>
                </div>

                {messages.length === 0 ? (
                  <div className="chat-chips" aria-label={t('suggestionsAria')}>
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        className="chat-chip"
                        onClick={() => void sendMessageText(prompt)}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                ) : null}

                {messages.map((msg) => (
                  <div key={msg.id} className={`chat-msg ${msg.role}`}>
                    <div className="chat-bubble">
                      {msg.role === 'assistant' ? (
                        renderMessageContent(msg.content)
                      ) : (
                        <p>{msg.content}</p>
                      )}
                      {msg.leadSubmitted ? (
                        <span className="chat-lead-tag">
                          <CheckCircle2 size={14} />
                          {t('leadSentBadge')}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}

                {isSending ? (
                  <div className="chat-msg assistant">
                    <div className="chat-bubble chat-typing">
                      <span />
                      <span />
                      <span />
                      <em className="skip">{t('thinking')}</em>
                    </div>
                  </div>
                ) : null}

                {errorText ? (
                  <div className="chat-err-box" role="alert">
                    <p>{errorText}</p>
                    <button
                      type="button"
                      className="chat-inline-cta"
                      onClick={() => {
                        setErrorText('');
                        setShowLeadForm(true);
                      }}
                    >
                      {t('leaveContactBtn')}
                    </button>
                  </div>
                ) : null}

                <div ref={listEndRef} />
              </div>

              <form className="chat-composer" onSubmit={handleFormSubmit}>
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={1200}
                  placeholder={t('inputPlaceholder')}
                  aria-label={t('inputAria')}
                  disabled={isSending}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                />
                <button
                  type="submit"
                  className="chat-send"
                  aria-label={t('sendBtn')}
                  disabled={isSending || !input.trim()}
                >
                  <Send size={16} />
                </button>
              </form>

              <div className="chat-foot">
                <span>{t('disclaimer')}</span>
                <button
                  type="button"
                  className="chat-foot-link"
                  onClick={() => {
                    setLeadError('');
                    setShowLeadForm(true);
                  }}
                >
                  {t('leaveContactBtn')}
                </button>
              </div>
            </>
          )}
        </section>
      ) : null}

      <button
        type="button"
        className="chat-fab"
        aria-expanded={isOpen}
        aria-label={isOpen ? t('closeBtn') : t('openBtn')}
        onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
      >
        {isOpen ? (
          <X size={20} />
        ) : (
          <>
            <MessageSquare size={18} />
            <span>{t('fabLabel')}</span>
          </>
        )}
      </button>
    </div>
  );
}
