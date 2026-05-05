'use client';

import { useState } from 'react';
import type { School } from '@/types';
import { buildEmailBody, EMAIL_SUBJECT } from '@/lib/emailTemplate';

interface Props {
  school: School;
  name: string;
  location: string;
  story?: string;
}

export default function EmailPreview({ school, name, location, story }: Props) {
  const [copied, setCopied] = useState(false);
  const body = buildEmailBody(school, name, location, story);

  async function copyBody() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — text is visible to copy manually
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Email Preview
        </p>
        <button
          onClick={copyBody}
          className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-3 py-1.5 rounded-md transition-colors"
        >
          {copied ? 'Copied!' : 'Copy Body'}
        </button>
      </div>

      <div className="text-sm text-gray-700 space-y-3">
        <div className="pb-3 border-b border-gray-100">
          <span className="text-gray-400 text-xs">Subject: </span>
          <span className="font-medium">{EMAIL_SUBJECT}</span>
        </div>
        <pre className="whitespace-pre-wrap font-sans leading-relaxed text-sm">
          {body}
        </pre>
      </div>
    </div>
  );
}
