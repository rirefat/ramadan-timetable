'use client';

import React, { useState } from 'react';
import DuaCard from './DuaCard';
import { Dua } from '@/types';

type Filter = 'all' | Dua['tag'];

const FILTERS: { id: Exclude<Filter, 'all'>; label: string }[] = [
  { id: 'sehri', label: 'Sahoor (Fasting)' },
  { id: 'iftar', label: 'Iftar' },
  { id: 'istighfar', label: 'Istighfar' },
];

const DuaSection: React.FC<{ duas: Dua[] }> = ({ duas }) => {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const filtered = activeFilter === 'all' ? duas : duas.filter((d) => d.tag === activeFilter);

  return (
    <div className="doa-container">
      <div className="doa-section-header">
        <div className="doa-header-left">
          <span className="doa-arabic-calligraphy" dir="rtl" lang="ar">
            أَدْعِيَةُ الصِّيَامِ
          </span>
          <h2 className="doa-title-text">Supplications & Duas</h2>
        </div>
        <span className="doa-header-pill">
          <span className="pill-star">۞</span>
          <span>Daily Ramadan Prayers</span>
        </span>
      </div>

      <div className="doa-nav">
        <button
          onClick={() => setActiveFilter('all')}
          className={`doa-nav-btn ${activeFilter === 'all' ? 'active' : ''}`}
        >
          All Duas ({duas.length})
        </button>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`doa-nav-btn ${activeFilter === f.id ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="doa-cards-list">
        {filtered.map((dua) => (
          <DuaCard key={dua.id} dua={dua} />
        ))}
      </div>
    </div>
  );
};

export default DuaSection;
