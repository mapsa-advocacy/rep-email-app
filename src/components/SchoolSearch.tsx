'use client';

import { useState, useRef, useEffect } from 'react';
import type { School } from '@/types';

interface Props {
  schools: School[];
  selected: School | null;
  onSelect: (school: School | null) => void;
}

export default function SchoolSearch({ schools, selected, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results =
    query.length >= 2
      ? schools
          .filter((s) =>
            s.schoolName.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 8)
      : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSelect(school: School) {
    onSelect(school);
    setQuery('');
    setOpen(false);
  }

  function handleClear() {
    onSelect(null);
    setQuery('');
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Search for your school
      </label>

      {selected ? (
        <div className="flex items-center gap-3 bg-white border border-blue-500 rounded-lg px-4 py-3 shadow-sm">
          <span className="flex-1 text-gray-900 font-medium text-sm">
            {selected.schoolName}
          </span>
          <button
            onClick={handleClear}
            aria-label="Clear selection"
            className="text-gray-400 hover:text-gray-600 text-xl font-bold leading-none"
          >
            &times;
          </button>
        </div>
      ) : (
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Type school name..."
          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
        />
      )}

      {open && !selected && results.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
          {results.map((school) => (
            <li key={school.id}>
              <button
                onClick={() => handleSelect(school)}
                className="w-full text-left px-4 py-3 text-sm text-gray-800 hover:bg-blue-50 hover:text-blue-700 border-b border-gray-100 last:border-0"
              >
                {school.schoolName}
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && !selected && query.length >= 2 && results.length === 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg px-4 py-3 text-sm text-gray-500">
          No schools found matching &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
