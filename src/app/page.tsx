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
  { step: '01', label: 'Discover', desc: 'Pick a verified Indore event' },
  { step: '02', label: 'RSVP (+25 XP)', desc: 'Lock your seat & earn XP' },
  { step: '03', label: 'Build & Ship', desc: 'Attend, hack & ship code' },
  { step: '04', label: 'Showcase', desc: 'List on localhost-for-locals' },
];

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
      {/* Arcade Marquee Ticker */}
      <div className="overflow-hidden border-b-2 border-lime-400/40 bg-lime-400 py-1.5 text-slate-950">
        <div className="animate-marquee text-xs font-black tracking-widest uppercase">
          <span className="px-4">{tickerText.repeat(4)}</span>
          <span className="px-4">{tickerText.repeat(4)}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero + Gamified Player HUD */}
        <header className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              LIVE · Nerds Room Indore Arena
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Live Indore <span className="text-lime-400">Verified</span> Events
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Where Indore builders ship cool stuff. Discover verified hackathons, AI meetups, startup pitches, and campus workshops across Vijay Nagar, Bhawarkuan, Super Corridor &amp; IIT Indore.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-lime-400 bg-lime-400 px-5 py-2.5 text-sm font-black text-slate-950 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] transition hover:-translate-y-0.5"
              >
                <PlusCircle className="h-4 w-4" />
                Host / Submit Event (+100 XP)
              </Link>
              <a
                href="https://github.com/Nerds-Room/nwoc-2027"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:border-cyan-400"
              >
                <Flame className="h-4 w-4 text-amber-400" />
                Join NWoC &apos;27 Sprint
              </a>
            </div>
          </div>

          {/* Player XP HUD */}
          <div className="rounded-2xl border-2 border-slate-700 bg-slate-900/90 p-5 shadow-[6px_6px_0px_0px_rgba(56,189,248,0.25)] lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <Trophy className="h-4 w-4 text-amber-400" /> Indore Builder Pass
              </span>
              <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-xs font-black text-purple-300">
                LVL {level}
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-2xl font-black text-white">{xp} XP</span>
              <span className="text-xs text-slate-400">{100 - levelProgress} XP to next level</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime-400 via-cyan-400 to-purple-500 transition-all duration-300"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Earn <strong className="text-lime-300">+25 XP</strong> on RSVP and{' '}
              <strong className="text-cyan-300">+15 XP</strong> when sharing Indore events with your squad.
            </p>
          </div>
        </header>

        {/* Pitstops Journey Bar */}
        <section className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PITSTOPS.map((p) => (
            <div
              key={p.step}
              className="rounded-xl border-2 border-slate-800 bg-slate-900/70 p-3.5 transition hover:border-purple-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black text-purple-400">PITSTOP {p.step}</span>
                <Zap className="h-3.5 w-3.5 text-lime-400" />
              </div>
              <div className="mt-1 text-sm font-bold text-white">{p.label}</div>
              <div className="text-xs text-slate-400">{p.desc}</div>
            </div>
          ))}
        </section>

        {/* Arena Filters */}
        <div className="mb-6 space-y-3 rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search quests, colleges, AI, startups..."
                className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-white focus:border-lime-400 focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-lime-400 focus:outline-none"
              >
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-200 md:col-span-2">
              <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} />
              Free Only
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-200 md:col-span-2">
              <input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />
              Include Past
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg border-2 px-3 py-1 text-xs font-bold transition ${
                  category === cat
                    ? 'border-lime-400 bg-lime-400 text-slate-950'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gamified Event Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-700 py-14 text-center text-sm text-slate-400">
            No upcoming Indore events match your filter. Host one and claim <strong className="text-lime-400">+100 XP</strong>!
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ev) => {
              const rsvpDone = completedIds.includes(`rsvp-${ev.id}`);
              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between rounded-2xl border-2 border-slate-800 bg-slate-900/90 p-5 shadow-[5px_5px_0px_0px_rgba(163,230,53,0.12)] transition hover:-translate-y-0.5 hover:border-lime-400/70"
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-bold text-cyan-300">
                        {ev.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-[10px] font-black text-purple-300">
                          +25 XP
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-black ${
                            ev.isFree ? 'bg-lime-400/20 text-lime-300' : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {ev.priceLabel}
                        </span>
                      </div>
                    </div>

                    <h2 className="text-lg font-extrabold leading-snug text-white">{ev.title}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{ev.description}</p>

                    <div className="mt-4 space-y-1.5 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-lime-400" />
                        <span>
                          {ev.date}
                          {ev.endDate !== ev.date ? ` to ${ev.endDate}` : ''} · {ev.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-rose-400" />
                        <span>
                          <strong className="text-white">{ev.area}</strong> — {ev.venue}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-cyan-400" />
                        <span>By {ev.organizer}</span>
                      </div>
                    </div>

                    {ev.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ev.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] font-semibold text-slate-400"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-800 pt-3">
                    <a
                      href={ev.rsvpUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => awardXp(`rsvp-${ev.id}`, 25)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-lime-400 px-3 py-2 text-xs font-black text-slate-950 transition hover:bg-lime-300"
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
                      className="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-cyan-300 hover:border-cyan-400"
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
