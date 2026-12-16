'use client';

import React, { useState } from 'react';
import { Dua } from '@/types';

const DuaCard: React.FC<{ dua: Dua }> = ({ dua }) => {
  const { id, title, description, arabic, transliteration, translation, translationBn } = dua;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${title}\n\n${arabic}\n\nTransliteration:\n${transliteration}\n\nTranslation:\n${translation}${
      translationBn ? `\n\nবাংলা অনুবাদ:\n${translationBn}` : ''
    }`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS); nothing useful to do here.
    }
  };

  return (
    <div className='single-doa'>
      <div className="doa-header">
        <div className="doa-title-group">
          <span className="doa-badge">Dua #{id}</span>
          <h3 className='title'>{title}</h3>
        </div>
        <button
          onClick={handleCopy}
          className={`copy-button ${copied ? 'copied' : ''}`}
          title="Copy Dua text"
          aria-label="Copy Dua text"
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <p className='description'>{description}</p>

      <div className="arabic-box">
        <div className="arabic-box-crest">
          <span className="bismillah-ornament" dir="rtl" lang="ar">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <span className="crest-symbol">۞</span>
        </div>
        <p className='arabic-doa' dir="rtl" lang="ar">{arabic}</p>
      </div>

      <div className="doa-section-block">
        <span className="section-label">Transliteration</span>
        <p className="transliteration-text">{transliteration}</p>
      </div>

      <div className="doa-section-block">
        <span className="section-label">Meaning</span>
        <p className="translate-en">"{translation}"</p>
        {translationBn && <p className="translate-bn">{translationBn}</p>}
      </div>
    </div>
  );
};

export default DuaCard;
