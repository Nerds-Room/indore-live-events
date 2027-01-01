'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  ExternalLink,
  MapPin,
  PlusCircle,
  Search,
  Share2,
  Sparkles,
  Tag,
} from 'lucide-react';
import eventsData from '@/data/events.generated.json';

interface IndoreEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  endDate: string;
  category: string;
  area: string;
  venue: string;
  organizer: string;
  isFree: boolean;
  priceLabel: string;
  description: string;
  rsvpUrl: string;
  tags: string[];
}

const CATEGORIES = ['All', 'Hackathon', 'AI & ML', 'Meetup', 'Workshop', 'Startup', 'Campus Fest'];
const AREAS = [
  'All Indore',
  'Vijay Nagar',
  'Bhawarkuan',
  'Super Corridor',
  'IIT Indore / Simrol',
  'Rajwada / Central',
  'Online / Hybrid',
];

export default function IndoreEventsPage() {
  const allEvents = eventsData.events as IndoreEvent[];
  const today = new Date().toISOString().slice(0, 10);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [area, setArea] = useState('All Indore');
  const [freeOnly, setFreeOnly] = useState(false);
  const [showPast, setShowPast] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEvents.filter((ev) => {
      const isPast = ev.endDate < today;
      if (!showPast && isPast) return false;
      if (category !== 'All' && ev.category !== category) return false;
      if (area !== 'All Indore' && ev.area !== area) return false;
      if (freeOnly && !ev.isFree) return false;
      if (!q) return true;
      const hay = `${ev.title} ${ev.description} ${ev.organizer} ${ev.venue} ${ev.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allEvents, query, category, area, freeOnly, showPast, today]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              LIVE
            </span>
            Nerds Room Indore · Verified Event Radar
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Live Indore Verified Events
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Live guide to Tech, AI, Startup &amp; Campus events across Indore — zero spam, 100% community-curated.
          </p>
        </div>
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-500"
        >
          <PlusCircle className="h-4 w-4" />
          Submit Indore Event
        </Link>
      </header>

      {/* Filters */}
      <div className="mb-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, colleges, organizers, AI, Web..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 md:col-span-2">
            <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} />
            Free Events Only
          </label>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 md:col-span-2">
            <input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />
            Include Past
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                category === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Event Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 py-14 text-center text-sm text-slate-400">
          No upcoming Indore events match your filter. Know one? Click <strong>Submit Indore Event</strong>!
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-slate-700"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded bg-blue-500/15 px-2 py-0.5 text-[11px] font-medium text-blue-300">
                    {ev.category}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                      ev.isFree ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {ev.priceLabel}
                  </span>
                </div>

                <h2 className="text-base font-semibold text-white">{ev.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{ev.description}</p>

                <div className="mt-3 space-y-1.5 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    <span>
                      {ev.date}
                      {ev.endDate !== ev.date ? ` to ${ev.endDate}` : ''} · {ev.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-rose-400" />
                    <span>
                      <strong className="text-slate-200">{ev.area}</strong> — {ev.venue}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-emerald-400" />
                    <span>By {ev.organizer}</span>
                  </div>
                </div>

                {ev.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ev.tags.map((t) => (
                      <span key={t} className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-800 pt-3">
                <a
                  href={ev.rsvpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  RSVP / Details <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${ev.title} (${ev.date}, ${ev.area}, Indore) - RSVP: ${ev.rsvpUrl}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-emerald-300 hover:bg-slate-800"
                  title="Share on WhatsApp"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
