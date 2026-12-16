'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Dua } from '@/types';

const DuaCard: React.FC<{ dua: Dua }> = ({ dua }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const parts = [dua.title, dua.arabic, dua.transliteration, dua.translation, dua.translationBn];
    try {
      await navigator.clipboard.writeText(parts.filter(Boolean).join('\n\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS); nothing useful to do here.
    }
  };

  return (
    <article className="dua-card">
      <header>
        <h3>{dua.title}</h3>
        <button type="button" onClick={copy} className={`copy-btn ${copied ? 'copied' : ''}`}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </header>

      <p className="dua-description">{dua.description}</p>
      <p className="dua-arabic-text" lang="ar" dir="rtl">{dua.arabic}</p>
      <p className="dua-transliteration">{dua.transliteration}</p>
      <p className="dua-translation">{dua.translation}</p>
      {dua.translationBn && <p className="dua-translation-bn" lang="bn">{dua.translationBn}</p>}
    </article>
  );
};

export default DuaCard;
