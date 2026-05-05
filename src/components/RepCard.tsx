import type { Representative } from '@/types';

interface Props {
  rep: Representative;
  chamber: 'Senator' | 'Representative';
  mailtoHref?: string;
}

export default function RepCard({ rep, chamber, mailtoHref }: Props) {
  const isVacant = !rep.name || rep.name === 'Vacant';

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
            State {chamber}
          </p>
          {isVacant ? (
            <p className="text-gray-400 italic">Seat Currently Vacant</p>
          ) : (
            <>
              <p className="text-base font-semibold text-gray-900 leading-snug">
                {rep.name}
                {rep.party && (
                  <span
                    className={`ml-2 text-xs font-medium px-1.5 py-0.5 rounded ${
                      rep.party === 'D'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {rep.party === 'D' ? 'Democrat' : 'Republican'}
                  </span>
                )}
              </p>
              {rep.email && (
                <p className="text-sm text-gray-500 mt-1 break-all">{rep.email}</p>
              )}
            </>
          )}
        </div>

        {!isVacant && mailtoHref && (
          <a
            href={mailtoHref}
            className="shrink-0 text-sm bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap"
          >
            Open Email
          </a>
        )}
      </div>
    </div>
  );
}
