"use client";

import { CardItem } from "@/lib/data";

const categoryColorMap: Record<CardItem['category'], { bg: string; text: string }> = {
  event: { bg: 'bg-blue-100', text: 'text-blue-800' },
  region: { bg: 'bg-green-100', text: 'text-green-800' },
  'sub-story': { bg: 'bg-purple-100', text: 'text-purple-800' },
  'daily-update': { bg: 'bg-amber-100', text: 'text-amber-800' },
  clipping: { bg: 'bg-rose-100', text: 'text-rose-800' },
};

const statusBadgeMap: Record<string, { bg: string; text: string; label: string }> = {
  live: { bg: 'bg-red-500', text: 'text-white', label: 'LIVE' },
  historical: { bg: 'bg-gray-300', text: 'text-gray-800', label: 'ARCHIVAL' },
  archive: { bg: 'bg-gray-300', text: 'text-gray-800', label: 'ARCHIVAL' },
  new: { bg: 'bg-yellow-400', text: 'text-yellow-900', label: 'NEW' },
  replay: { bg: 'bg-indigo-400', text: 'text-white', label: 'REPLAY' },
};

export default function FeedCard({ card }: { card: CardItem }) {
  const colorInfo = categoryColorMap[card.category];
  const statusInfo = card.status ? statusBadgeMap[card.status] : null;

  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col gap-2 hover:shadow-md transition-shadow duration-200 min-h-[180px]">
      {/* Category pill */}
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${colorInfo.bg} ${colorInfo.text}`}>
          {card.category.replace('-', ' ')}
        </span>
        {statusInfo && (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusInfo.bg} ${statusInfo.text} animate-pulse-fast`}>
            {statusInfo.label}
          </span>
        )}
      </div>

      {/* Headline */}
      <h3 className="text-sm font-semibold leading-snug text-gray-900 line-clamp-3">
        {card.headline}
      </h3>

      {/* Body */}
      <p className="text-xs leading-relaxed text-gray-600 flex-1 line-clamp-4">
        {card.body}
      </p>

      {/* Date / source */}
      <div className="flex items-center justify-between gap-2 text-[10px] text-gray-400 mt-auto pt-2 border-t border-gray-100">
        <span className="truncate">{card.date}</span>
        <a
          href={card.sourceUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 hover:underline whitespace-nowrap shrink-0"
        >
          {card.source}
        </a>
      </div>
    </article>
  );
}
