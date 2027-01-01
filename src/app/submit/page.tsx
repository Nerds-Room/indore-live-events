'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, ExternalLink, Sparkles } from 'lucide-react';

export default function SubmitIndoreEventPage() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2027-01-25');
  const [endDate, setEndDate] = useState('2027-01-25');
  const [time, setTime] = useState('11:00 AM IST');
  const [category, setCategory] = useState('Meetup');
  const [area, setArea] = useState('Vijay Nagar');
  const [venue, setVenue] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [isFree, setIsFree] = useState(true);
  const [priceLabel, setPriceLabel] = useState('Free');
  const [description, setDescription] = useState('');
  const [rsvpUrl, setRsvpUrl] = useState('');
  const [tags, setTags] = useState('AI, Tech, Indore');
  const [copied, setCopied] = useState(false);

  const jsonSnippet = useMemo(() => {
    const obj = {
      id: `${date}-${(title || 'indore-event').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28)}`,
      title: title.trim() || 'Indore Tech Meetup',
      date,
      time: time.trim() || 'TBA',
      endDate: endDate || date,
      category,
      area,
      venue: venue.trim() || 'Indore',
      organizer: organizer.trim() || 'Community',
      isFree,
      priceLabel: isFree ? 'Free' : priceLabel.trim() || 'Paid',
      description: description.trim() || 'Community tech event in Indore.',
      rsvpUrl: rsvpUrl.trim() || 'https://lu.ma/...',
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };
    return JSON.stringify(obj, null, 2);
  }, [title, date, endDate, time, category, area, venue, organizer, isFree, priceLabel, description, rsvpUrl, tags]);

  const issueUrl = useMemo(() => {
    const issueTitle = `[Event] ${title.trim() || 'New Indore Event'} (${date})`;
    const body = `### Add to \`data/events.json\`\n\`\`\`json\n${jsonSnippet}\n\`\`\``;
    return `https://github.com/Nerds-Room/indore-live-events/issues/new?title=${encodeURIComponent(
      issueTitle
    )}&body=${encodeURIComponent(body)}`;
  }, [title, date, jsonSnippet]);

  const canSubmit = Boolean(title.trim() && rsvpUrl.trim().startsWith('http'));

  const copyJson = async () => {
    await navigator.clipboard.writeText(jsonSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Indore Events
      </Link>

      <header className="mb-6 border-b-2 border-slate-900 pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-amber-200 px-3 py-0.5 text-xs font-black uppercase tracking-wider text-slate-900">
          <Sparkles className="h-3.5 w-3.5" /> Host Quest (+100 XP) · Zero-Backend
        </div>
        <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">Submit a Verified Indore Event</h1>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        <section className="space-y-3 rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[5px_5px_0px_0px_#0F172A] md:col-span-7">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event Title *"
            className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none"
          />
          <div className="grid gap-2 sm:grid-cols-3">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900" />
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900" />
            <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (IST)" className="rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900">
              {['Hackathon', 'AI & ML', 'Meetup', 'Workshop', 'Startup', 'Campus Fest'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900">
              {['Vijay Nagar', 'Bhawarkuan', 'Super Corridor', 'IIT Indore / Simrol', 'Rajwada / Central', 'Online / Hybrid'].map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Venue / College Name" className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900" />
          <input value={organizer} onChange={(e) => setOrganizer(e.target.value)} placeholder="Organizer / Club Name" className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900" />
          <input value={rsvpUrl} onChange={(e) => setRsvpUrl(e.target.value)} placeholder="RSVP / Luma / Unstop URL (https://...) *" className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900" />
          <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description of the event..." className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 p-2.5 text-xs text-slate-900" />
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-700">
            <label className="flex items-center gap-1.5">
              <input type="checkbox" checked={isFree} onChange={(e) => setIsFree(e.target.checked)} />
              Free Entry
            </label>
            {!isFree && (
              <input value={priceLabel} onChange={(e) => setPriceLabel(e.target.value)} placeholder="e.g. ₹199" className="w-28 rounded-lg border-2 border-slate-300 bg-slate-50 px-2 py-1 text-xs text-slate-900" />
            )}
          </div>
          <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma-separated)" className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900" />

          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={canSubmit ? issueUrl : '#'}
              target={canSubmit ? '_blank' : undefined}
              rel="noreferrer"
              onClick={(e) => {
                if (!canSubmit) e.preventDefault();
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-900 px-4 py-2 text-xs font-black text-white shadow-[3px_3px_0px_0px_#0F172A] ${
                canSubmit ? 'bg-indigo-600 hover:bg-indigo-500' : 'cursor-not-allowed bg-slate-400 opacity-60'
              }`}
            >
              <ExternalLink className="h-3.5 w-3.5" /> Submit Event (GitHub)
            </a>
            <button onClick={copyJson} className="inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-900 bg-amber-200 px-3 py-2 text-xs font-bold text-slate-900 hover:bg-amber-300">
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied JSON' : 'Copy JSON'}
            </button>
          </div>
        </section>

        <section className="rounded-2xl border-2 border-slate-900 bg-white p-4 shadow-[5px_5px_0px_0px_#6366F1] md:col-span-5">
          <h2 className="mb-2 text-sm font-black text-slate-900">Generated `events.json` Entry</h2>
          <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-emerald-300">
            {jsonSnippet}
          </pre>
        </section>
      </div>
    </div>
  );
}
