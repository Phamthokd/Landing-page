'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useMessages, useTranslations } from 'next-intl';

export function PilotRequestForm() {
  const t = useTranslations('contactSection.form');
  const messages = useMessages();
  const solutionItems = messages.solutionsSection.items;

  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [selectedSolution, setSelectedSolution] = useState<string>('xep-lich');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [draftedText, setDraftedText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const outputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('nx-sol');
      if (saved) {
        const raf = requestAnimationFrame(() => setSelectedSolution(saved));
        return () => cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const matched = solutionItems.find((item) => item.id === selectedSolution);
    const solutionLabel = matched ? matched.title : t('otherOption');
    const trimmedMsg = message.trim();
    const msgBlock = trimmedMsg ? `${t('msgPrefix')}${trimmedMsg}\n\n` : '';

    const composed = t('mailTemplate', {
      name: name.trim(),
      org: org.trim(),
      solution: solutionLabel,
      msgBlock,
      contact: contact.trim(),
    });

    setDraftedText(composed);
    setStatusMessage(t('drafted'));
    requestAnimationFrame(() => {
      outputRef.current?.focus();
    });
  }

  async function handleCopy() {
    const textarea = outputRef.current;
    if (!textarea) return;
    try {
      await navigator.clipboard.writeText(draftedText);
      setStatusMessage(t('copied'));
    } catch {
      textarea.focus();
      textarea.select();
      setStatusMessage(t('blocked'));
    }
  }

  return (
    <form id="form" onSubmit={handleSubmit}>
      <label className="t" htmlFor="f-name">
        <span>{t('nameLabel')}</span>
        <input
          id="f-name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="t" htmlFor="f-org">
        <span>{t('orgLabel')}</span>
        <input
          id="f-org"
          autoComplete="organization"
          required
          value={org}
          onChange={(e) => setOrg(e.target.value)}
        />
      </label>

      <label className="t all" htmlFor="f-sol">
        <span>{t('solutionLabel')}</span>
        <select
          id="f-sol"
          value={selectedSolution}
          onChange={(e) => setSelectedSolution(e.target.value)}
        >
          {solutionItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
          <option value="">{t('otherOption')}</option>
        </select>
      </label>

      <label className="t all" htmlFor="f-ct">
        <span>{t('contactLabel')}</span>
        <input
          id="f-ct"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </label>

      <label className="t all" htmlFor="f-msg">
        <span>{t('messageLabel')}</span>
        <textarea
          id="f-msg"
          placeholder={t('messagePlaceholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <div className="all acts">
        <button type="submit" className="btn">
          {t('submitBtn')}
        </button>
      </div>

      <div className="all" id="out" hidden={!draftedText}>
        <label className="t" htmlFor="f-out">
          <span>{t('outputLabel')}</span>
          <textarea
            ref={outputRef}
            id="f-out"
            readOnly
            value={draftedText}
            style={{ minHeight: '220px' }}
          />
        </label>
        <div className="acts" style={{ marginTop: '14px' }}>
          <button
            type="button"
            className="btn"
            id="copy"
            onClick={handleCopy}
          >
            {t('copyBtn')}
          </button>
        </div>
      </div>

      <p className="all" id="sent" role="status">
        {statusMessage}
      </p>
    </form>
  );
}
