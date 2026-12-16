'use client';

import React, { useState } from 'react';
import DuaCard from './DuaCard';
import { Dua } from '@/types';

type Filter = 'all' | Dua['tag'];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sehri', label: 'Sehri' },
  { id: 'iftar', label: 'Iftar' },
  { id: 'istighfar', label: 'Istighfar' },
];

const DuaSection: React.FC<{ duas: Dua[] }> = ({ duas }) => {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? duas : duas.filter((d) => d.tag === filter);

  return (
    <section className="dua-section" aria-labelledby="duas-title">
      <header className="dua-section-header">
        <h2 id="duas-title">Duas</h2>
        <span className="dua-arabic" lang="ar" dir="rtl">أَدْعِيَةُ الصِّيَامِ</span>
      </header>

      <div className="dua-filters" role="group" aria-label="Filter duas">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={filter === f.id ? 'active' : ''}
            aria-pressed={filter === f.id}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.map((dua) => (
        <DuaCard key={dua.id} dua={dua} />
      ))}
    </section>
  );
};

export default DuaSection;
