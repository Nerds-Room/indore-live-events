import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const eventsPath = path.join(root, 'data', 'events.json');
const blocklistPath = path.join(root, 'blocklist.json');
const outPath = path.join(root, 'src', 'data', 'events.generated.json');

const ALLOWED_CATEGORIES = new Set(['Hackathon', 'AI & ML', 'Meetup', 'Workshop', 'Startup', 'Campus Fest']);
const ALLOWED_AREAS = new Set([
  'Vijay Nagar',
  'Bhawarkuan',
  'Super Corridor',
  'IIT Indore / Simrol',
  'Rajwada / Central',
  'Online / Hybrid',
]);

const events = JSON.parse(fs.readFileSync(eventsPath, 'utf8'));
if (!Array.isArray(events)) throw new Error('data/events.json must be an array');

const blocklist = fs.existsSync(blocklistPath)
  ? JSON.parse(fs.readFileSync(blocklistPath, 'utf8'))
  : { blockedUrls: [], blockedOrganizers: [], blockedKeywords: [] };

const blockedUrls = new Set((blocklist.blockedUrls || []).map((u) => String(u).toLowerCase().trim()));
const blockedOrganizers = new Set((blocklist.blockedOrganizers || []).map((o) => String(o).toLowerCase().trim()));
const blockedKeywords = (blocklist.blockedKeywords || []).map((k) => String(k).toLowerCase().trim()).filter(Boolean);

const cleaned = [];
for (const ev of events) {
  if (!ev.title || !ev.date || !ev.rsvpUrl) {
    throw new Error(`Event missing required fields (title, date, rsvpUrl): ${JSON.stringify(ev)}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ev.date)) {
    throw new Error(`Invalid date "${ev.date}" for "${ev.title}". Use YYYY-MM-DD.`);
  }
  if (!ALLOWED_CATEGORIES.has(ev.category)) {
    throw new Error(`Invalid category "${ev.category}" for "${ev.title}".`);
  }
  if (!ALLOWED_AREAS.has(ev.area)) {
    throw new Error(`Invalid Indore area "${ev.area}" for "${ev.title}".`);
  }

  const rsvpLower = String(ev.rsvpUrl).toLowerCase();
  const orgLower = String(ev.organizer || '').toLowerCase();
  const hay = `${ev.title} ${ev.description || ''} ${ev.venue || ''}`.toLowerCase();
  if (
    blockedUrls.has(rsvpLower) ||
    blockedOrganizers.has(orgLower) ||
    blockedKeywords.some((kw) => hay.includes(kw))
  ) {
    console.warn(`Skipped blocked event: ${ev.title}`);
    continue;
  }

  cleaned.push({
    id: ev.id || `${ev.date}-${ev.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}`,
    title: ev.title,
    date: ev.date,
    time: ev.time || 'TBA',
    endDate: ev.endDate || ev.date,
    category: ev.category,
    area: ev.area,
    venue: ev.venue || 'Indore',
    organizer: ev.organizer || 'Community',
    isFree: ev.isFree !== false,
    priceLabel: ev.priceLabel || (ev.isFree === false ? 'Paid' : 'Free'),
    description: ev.description || '',
    rsvpUrl: ev.rsvpUrl,
    tags: Array.isArray(ev.tags) ? ev.tags : [],
  });
}

cleaned.sort((a, b) => a.date.localeCompare(b.date));

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), events: cleaned }, null, 2), 'utf8');
console.log(`Validated ${cleaned.length} Indore event(s).`);
