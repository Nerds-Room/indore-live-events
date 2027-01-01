'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  ExternalLink,
  Flame,
  MapPin,
  PlusCircle,
  Search,
  Share2,
  Tag,
  Trophy,
  Zap,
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

const PITSTOPS = [
  { step: '01', label: 'Discover', desc: 'Pick a verified Indore event', bg: 'bg-sky-100', badge: 'text-sky-700' },
  { step: '02', label: 'RSVP (+25 XP)', desc: 'Lock your seat & earn XP', bg: 'bg-amber-100', badge: 'text-amber-700' },
  { step: '03', label: 'Build & Ship', desc: 'Attend, hack & ship code', bg: 'bg-emerald-100', badge: 'text-emerald-700' },
  { step: '04', label: 'Showcase', desc: 'List on localhost-for-locals', bg: 'bg-fuchsia-100', badge: 'text-fuchsia-700' },
];

const CATEGORY_STYLE: Record<string, string> = {
  Hackathon: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  'AI & ML': 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
  Meetup: 'bg-sky-100 text-sky-800 border-sky-300',
  Workshop: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  Startup: 'bg-amber-100 text-amber-800 border-amber-300',
  'Campus Fest': 'bg-rose-100 text-rose-800 border-rose-300',
};

export default function IndoreEventsPage() {
  const allEvents = eventsData.events as IndoreEvent[];
  const today = new Date().toISOString().slice(0, 10);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [area, setArea] = useState('All Indore');
  const [freeOnly, setFreeOnly] = useState(false);
  const [showPast, setShowPast] = useState(false);

  const [xp, setXp] = useState(20);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedXp = localStorage.getItem('indore_xp');
      const savedIds = localStorage.getItem('indore_completed');
      if (savedXp) setXp(Number(savedXp) || 20);
      if (savedIds) setCompletedIds(JSON.parse(savedIds) as string[]);
    } catch {}
  }, []);

  const awardXp = (key: string, amount: number) => {
    if (completedIds.includes(key)) return;
    const nextIds = [...completedIds, key];
    const nextXp = xp + amount;
    setCompletedIds(nextIds);
    setXp(nextXp);
    try {
      localStorage.setItem('indore_xp', String(nextXp));
      localStorage.setItem('indore_completed', JSON.stringify(nextIds));
    } catch {}
  };

  const level = Math.floor(xp / 100) + 1;
  const levelProgress = xp % 100;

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

  const tickerText =
    'LIVE INDORE ★ HACK ★ BUILD ★ SHIP ★ REPEAT ★ VERIFIED TECH & CAMPUS EVENTS ★ EARN BUILDER XP ★ ';

  return (
    <div className="min-h-screen">
      {/* Colorful Marquee Ticker */}
      <div className="overflow-hidden border-b-2 border-slate-900 bg-gradient-to-r from-amber-300 via-lime-300 to-cyan-300 py-2 text-slate-950">
        <div className="animate-marquee text-xs font-black tracking-widest uppercase">
          <span className="px-4">{tickerText.repeat(4)}</span>
          <span className="px-4">{tickerText.repeat(4)}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero + Gamified Player HUD */}
        <header className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-emerald-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-900 shadow-[2px_2px_0px_0px_#0F172A]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
              LIVE · Nerds Room Indore Arena
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Live Indore{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
                Verified
              </span>{' '}
              Events
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-medium text-slate-600">
              Where Indore builders ship cool stuff. Discover verified hackathons, AI meetups, startup pitches, and campus workshops across Vijay Nagar, Bhawarkuan, Super Corridor &amp; IIT Indore.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-amber-300 px-5 py-2.5 text-sm font-black text-slate-950 shadow-[4px_4px_0px_0px_#0F172A] transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                <PlusCircle className="h-4 w-4" />
                Host / Submit Event (+100 XP)
              </Link>
              <a
                href="https://github.com/Nerds-Room/nwoc-2027"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-[4px_4px_0px_0px_#6366F1] transition hover:-translate-y-0.5 hover:bg-indigo-50"
              >
                <Flame className="h-4 w-4 text-orange-500" />
                Join NWoC &apos;27 Sprint
              </a>
            </div>
          </div>

          {/* Colorful Player XP HUD */}
          <div className="rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[6px_6px_0px_0px_#6366F1] lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                <Trophy className="h-4 w-4 text-amber-500" /> Indore Builder Pass
              </span>
              <span className="rounded-lg border border-slate-900 bg-fuchsia-500 px-2.5 py-0.5 text-xs font-black text-white">
                LVL {level}
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900">{xp} XP</span>
              <span className="text-xs font-semibold text-slate-500">{100 - levelProgress} XP to next level</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full border border-slate-900 bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-indigo-600 transition-all duration-300"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
            <p className="mt-3 text-[11px] font-medium text-slate-600">
              Earn <strong className="text-indigo-700">+25 XP</strong> on RSVP and{' '}
              <strong className="text-emerald-700">+15 XP</strong> when sharing Indore events with your squad.
            </p>
          </div>
        </header>

        {/* Colorful Pitstops Journey Strip */}
        <section className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PITSTOPS.map((p) => (
            <div
              key={p.step}
              className={`rounded-xl border-2 border-slate-900 ${p.bg} p-3.5 shadow-[4px_4px_0px_0px_#0F172A] transition hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-black ${p.badge}`}>PITSTOP {p.step}</span>
                <Zap className="h-4 w-4 text-slate-900" />
              </div>
              <div className="mt-1 text-sm font-black text-slate-900">{p.label}</div>
              <div className="text-xs font-medium text-slate-700">{p.desc}</div>
            </div>
          ))}
        </section>

        {/* Light Filter Bar */}
        <div className="mb-6 space-y-3 rounded-2xl border-2 border-slate-900 bg-white p-4 shadow-[5px_5px_0px_0px_#0F172A]">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search quests, colleges, AI, startups..."
                className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm font-medium text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none"
              >
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-slate-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 md:col-span-2">
              <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} />
              Free Only
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 md:col-span-2">
              <input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />
              Include Past
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg border-2 px-3 py-1 text-xs font-extrabold transition ${
                  category === cat
                    ? 'border-slate-900 bg-indigo-600 text-white shadow-[2px_2px_0px_0px_#0F172A]'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-900 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Colorful Event Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-400 bg-white/80 py-14 text-center text-sm font-medium text-slate-600">
            No upcoming Indore events match your filter. Host one and claim <strong className="text-indigo-600">+100 XP</strong>!
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ev) => {
              const rsvpDone = completedIds.includes(`rsvp-${ev.id}`);
              const catStyle = CATEGORY_STYLE[ev.category] || 'bg-slate-100 text-slate-800 border-slate-300';
              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[6px_6px_0px_0px_#0F172A] transition hover:-translate-y-1"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className={`rounded-md border px-2.5 py-0.5 text-[11px] font-extrabold ${catStyle}`}>
                        {ev.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-black text-purple-800">
                          +25 XP
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-black ${
                            ev.isFree ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {ev.priceLabel}
                        </span>
                      </div>
                    </div>

                    <h2 className="text-lg font-black leading-snug text-slate-900">{ev.title}</h2>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600">{ev.description}</p>

                    <div className="mt-4 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-indigo-600" />
                        <span className="font-semibold">
                          {ev.date}
                          {ev.endDate !== ev.date ? ` to ${ev.endDate}` : ''} · {ev.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-rose-500" />
                        <span>
                          <strong className="text-slate-900">{ev.area}</strong> — {ev.venue}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="font-medium">By {ev.organizer}</span>
                      </div>
                    </div>

                    {ev.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ev.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-slate-200 bg-indigo-50/70 px-2 py-0.5 text-[10px] font-bold text-indigo-800"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-3">
                    <a
                      href={ev.rsvpUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => awardXp(`rsvp-${ev.id}`, 25)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-slate-900 bg-indigo-600 px-3 py-2 text-xs font-black text-white shadow-[2px_2px_0px_0px_#0F172A] transition hover:bg-indigo-500"
                    >
                      {rsvpDone ? 'RSVP Claimed ✓' : 'Join Quest / RSVP'} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${ev.title} (${ev.date}, ${ev.area}, Indore) - RSVP: ${ev.rsvpUrl}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => awardXp(`share-${ev.id}`, 15)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-slate-900 bg-emerald-200 px-3 py-2 text-xs font-bold text-emerald-950 shadow-[2px_2px_0px_0px_#0F172A] hover:bg-emerald-300"
                      title="Share on WhatsApp (+15 XP)"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
