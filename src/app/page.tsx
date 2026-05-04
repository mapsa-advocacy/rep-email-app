'use client';

import { useState } from 'react';
import schoolsData from '@/data/schools.json';
import type { School } from '@/types';
import SchoolSearch from '@/components/SchoolSearch';
import RepCard from '@/components/RepCard';
import EmailPreview from '@/components/EmailPreview';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { buildMailtoLink } from '@/lib/emailTemplate';

const schools = schoolsData as School[];

export default function Home() {
  const [selected, setSelected] = useState<School | null>(null);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  function handleReset() {
    setSelected(null);
    setName('');
    setLocation('');
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-800 text-white py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold leading-tight">
            Contact Your Michigan Legislators
          </h1>
          <p className="text-blue-200 mt-1 text-sm">
            Michigan Charter School Advocacy
          </p>
        </div>
      </header>

      {/* Page content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        <DisclaimerBanner />

        <SchoolSearch
          schools={schools}
          selected={selected}
          onSelect={setSelected}
        />

        {/* Results — only shown after a school is selected */}
        {selected && (
          <>
            {/* Personal info fields */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Your Information
              </p>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  City and ZIP Code
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Grand Rapids, 49503"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Rep cards */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-600">
                Legislators for <strong>{selected.schoolName}</strong>:
              </p>
              <RepCard rep={selected.senator} chamber="Senator" />
              <RepCard rep={selected.representative} chamber="Representative" />
            </div>

            {/* Email preview — updates live as user types */}
            <EmailPreview school={selected} name={name} location={location} />

            {/* Action buttons */}
            <div className="flex flex-col gap-3 pb-10">
              <a
                href={buildMailtoLink(selected, name, location)}
                className="block text-center bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Open in Email App
              </a>
              <button
                onClick={handleReset}
                className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Start Over
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
