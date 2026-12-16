'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, LocateFixed, MapPin, Search, X } from 'lucide-react';
import { useLocation } from '@/context/LocationContext';
import { BANGLADESH_DISTRICTS, District } from '@/data/districtsData';
import { getOffsetFromDhaka } from '@/data/schedule2027';

const DIVISIONS: { id: string; bn: string }[] = [
  { id: 'Dhaka', bn: 'ঢাকা' },
  { id: 'Chattogram', bn: 'চট্টগ্রাম' },
  { id: 'Rajshahi', bn: 'রাজশাহী' },
  { id: 'Khulna', bn: 'খুলনা' },
  { id: 'Barishal', bn: 'বরিশাল' },
  { id: 'Sylhet', bn: 'সিলেট' },
  { id: 'Rangpur', bn: 'রংপুর' },
  { id: 'Mymensingh', bn: 'ময়মনসিংহ' },
];

const OFFSETS = Object.fromEntries(BANGLADESH_DISTRICTS.map((d) => [d.id, getOffsetFromDhaka(d.id)]));

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const formatRange = ([min, max]: [number, number]) => (min === max ? signed(min) : `${signed(min)} to ${signed(max)}`);

function matches(d: District, query: string): boolean {
  if (!query) return true;
  const divisionBn = DIVISIONS.find((x) => x.id === d.division)?.bn ?? '';
  return [d.name.toLowerCase(), d.bnName, d.division.toLowerCase(), divisionBn].some((s) => s.includes(query));
}

const DistrictDropdown: React.FC = () => {
  const { currentDistrict, setDistrictById, isDetecting, detectLocation } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return BANGLADESH_DISTRICTS.filter((d) => (!division || d.division === division) && matches(d, q));
  }, [division, query]);

  const choose = (d: District) => {
    setDistrictById(d.id);
    setIsOpen(false);
    setQuery('');
  };

  // Up/Down arrows move between the search box and the options.
  const moveFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const options = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
    if (options.length === 0) return;
    e.preventDefault();
    const i = options.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      options[Math.min(i + 1, options.length - 1)].focus();
    } else if (i <= 0) {
      searchRef.current?.focus();
    } else {
      options[i - 1].focus();
    }
  };

  return (
    <div className="district-picker" ref={rootRef}>
      <div className="picker-row">
        <button
          type="button"
          className={`picker-trigger ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <MapPin size={16} aria-hidden="true" />
          <span className="picker-name">{currentDistrict.name}</span>
          <span className="picker-bn">{currentDistrict.bnName}</span>
          <ChevronDown size={16} className="picker-chevron" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="gps-btn"
          onClick={detectLocation}
          disabled={isDetecting}
          title="Use my location"
          aria-label="Use my location"
        >
          {isDetecting ? <span className="spinner" /> : <LocateFixed size={16} />}
        </button>
      </div>

      {isOpen && (
        <div className="picker-panel" onKeyDown={moveFocus}>
          <label className="picker-search">
            <Search size={15} aria-hidden="true" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search district (e.g. Khulna, মাগুরা)"
              aria-label="Search district"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </label>

          <div className="division-filter" role="group" aria-label="Filter by division">
            <button type="button" className={division === null ? 'active' : ''} onClick={() => setDivision(null)}>
              All
            </button>
            {DIVISIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={division === d.id ? 'active' : ''}
                onClick={() => setDivision(d.id)}
              >
                {d.id}
              </button>
            ))}
          </div>

          <p className="offset-legend">Minutes vs Dhaka over the month (Sehri / Iftar)</p>

          <ul className="district-list" role="listbox" ref={listRef} aria-label="Districts">
            {filtered.map((d) => {
              const selected = d.id === currentDistrict.id;
              const offset = OFFSETS[d.id];
              return (
                <li key={d.id} role="option" aria-selected={selected}>
                  <button type="button" className={selected ? 'selected' : ''} onClick={() => choose(d)}>
                    <span className="district-name">
                      {d.name} <span className="district-bn">{d.bnName}</span>
                    </span>
                    {d.id !== 'dhaka' && (
                      <span className="district-offset">
                        {formatRange(offset.sehri)} / {formatRange(offset.iftar)}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {filtered.length === 0 && (
            <p className="no-results">
              No district matches “{query}”.{' '}
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDivision(null);
                }}
              >
                Clear filters
              </button>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DistrictDropdown;
