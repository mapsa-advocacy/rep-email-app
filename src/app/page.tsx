'use client';

import { useState } from 'react';
import schoolsData from '@/data/schools.json';
import type { School } from '@/types';
import SchoolSearch from '@/components/SchoolSearch';
import RepCard from '@/components/RepCard';
import EmailPreview from '@/components/EmailPreview';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { buildMailtoLink, buildSingleMailtoLink } from '@/lib/emailTemplate';

const schools = schoolsData as School[];

export default function Home() {
  const [selected, setSelected] = useState<School | null>(null);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rawStory, setRawStory] = useState('');
  const [polishedStory, setPolishedStory] = useState('');
  const [polishing, setPolishing] = useState(false);
  const [polishError, setPolishError] = useState('');

  function handleReset() {
    setSelected(null);
    setName('');
    setLocation('');
    setRawStory('');
    setPolishedStory('');
    setPolishError('');
  }

  async function handlePolish() {
    if (!rawStory.trim() || !selected) return;
    setPolishing(true);
    setPolishError('');
    try {
      const res = await fetch('/api/polish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story: rawStory, schoolName: selected.schoolName }),
      });
      const data = await res.json();
      if (data.error) {
        setPolishError(data.error);
      } else {
        setPolishedStory(data.polished);
      }
    } catch {
      setPolishError('Something went wrong. Please try again.');
    } finally {
      setPolishing(false);
    }
  }

  const activeStory = polishedStory || undefined;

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

        {selected && (
          <>
            {/* Personal info */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Your Information
              </p>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your First Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value.replace(/\s/g, ''))}
                  placeholder="Jane"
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

            {/* Story section */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                  Share Your Story{' '}
                  <span className="normal-case font-normal text-gray-400">
                    (optional)
                  </span>
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  Tell us about a student, family, or educator where learner
                  choice made a difference. A few rough sentences is all we
                  need — we&apos;ll shape it into a strong message for you.
                </p>
                <ul className="text-sm text-gray-500 space-y-1 mb-3 list-disc list-inside">
                  <li>What was the challenge or need?</li>
                  <li>What changed — what choice or opportunity was available?</li>
                  <li>What was the result or impact?</li>
                </ul>
                <textarea
                  value={rawStory}
                  onChange={(e) => {
                    setRawStory(e.target.value);
                    if (polishedStory) setPolishedStory('');
                  }}
                  placeholder="My child was struggling at their previous school because..."
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                />
              </div>

              <button
                onClick={handlePolish}
                disabled={!rawStory.trim() || polishing}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors text-sm"
              >
                {polishing ? 'Polishing your story...' : 'Polish My Story'}
              </button>

              {polishError && (
                <p className="text-sm text-red-600">{polishError}</p>
              )}

              {polishedStory && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs font-semibold text-blue-700 mb-2 uppercase tracking-wide">
                    Polished Story — added to your email below
                  </p>
                  <textarea
                    value={polishedStory}
                    onChange={(e) => setPolishedStory(e.target.value)}
                    rows={4}
                    className="w-full bg-white border border-blue-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  />
                </div>
              )}
            </div>

            {/* Rep cards */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-600">
                Legislators for <strong>{selected.schoolName}</strong>:
              </p>
              <RepCard
                rep={selected.senator}
                chamber="Senator"
                mailtoHref={
                  selected.senator.email && selected.senator.name
                    ? buildSingleMailtoLink(selected.senator.email, selected.senator.name, 'Senator', selected, name, location, activeStory)
                    : undefined
                }
              />
              <RepCard
                rep={selected.representative}
                chamber="Representative"
                mailtoHref={
                  selected.representative.email && selected.representative.name
                    ? buildSingleMailtoLink(selected.representative.email, selected.representative.name, 'Representative', selected, name, location, activeStory)
                    : undefined
                }
              />
            </div>

            {/* Email preview */}
            <EmailPreview
              school={selected}
              name={name}
              location={location}
              story={activeStory}
            />

            {/* Action buttons */}
            <div className="flex flex-col gap-3 pb-10">
              <a
                href={buildMailtoLink(selected, name, location, activeStory)}
                className="block text-center bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Email Both Legislators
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
