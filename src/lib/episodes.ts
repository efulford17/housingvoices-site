// Build-time episode loader. Episodes are baked into the HTML: no client-side widgets.
// Production: fetches the Castos RSS feed and fails the build if it can't (the last good deploy stays live).
// Offline dev / preview: set HV_OFFLINE=1 to use src/data/fixtures (a snapshot taken Dec 12, 2026).
import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import { site } from '../config/site';
import youtubeMap from '../data/youtube-map.json';
import extrasRaw from '../data/episode-extras.json';

export interface Guest { name: string; org?: string; title?: string }
export interface Episode {
  id: string;            // hv21-p1, hv08, hv-intro
  base: string;          // hv21, hv08
  number: number | null; // 21
  part: number | null;   // 1
  code: string;          // "HV21 P1"
  title: string;         // display title, suffix stripped
  date: string;          // YYYY-MM-DD
  duration: string;      // 47 min
  season: number;
  summary: string[];
  audio: string;
  art: string;
  transcriptUrl: string;
  castosLink: string;
  youtubeId: string;
  guests: Guest[];
  takeaways: string[];
  guestBio: string;
  guestBioDraft: boolean;
  guestPhoto: string;
  related: string[];
  transcript: string;    // plain text, may be empty
  metaDescription: string; // optional hand-written search/share description
  transcriptEdited: boolean; // transcript was cleaned up by hand
}
export interface Short { id: string; date: string; title: string }

const OFFLINE = process.env.HV_OFFLINE === '1';
const ROOT = process.cwd();
const extras = extrasRaw as Record<string, any>;
const CASTOS_ASSETS = 'https://episodes.castos.com/691fca6e2a6d49-47743727';

export function parseCode(rawTitle: string) {
  const m = rawTitle.match(/\|\s*HV\s*(\d+|Intro)(?:\s*P\s*(\d+))?\s*$/i);
  if (!m) return null;
  const isIntro = /intro/i.test(m[1]);
  const number = isIntro ? null : parseInt(m[1], 10);
  const part = m[2] ? parseInt(m[2], 10) : null;
  const base = isIntro ? 'hv-intro' : `hv${String(number).padStart(2, '0')}`;
  const id = part ? `${base}-p${part}` : base;
  const code = isIntro ? 'HV Intro' : `HV${String(number).padStart(2, '0')}${part ? ` P${part}` : ''}`;
  const title = rawTitle.replace(/\s*\|\s*HV\s*(\d+|Intro)(\s*P\s*\d+)?\s*$/i, '').trim();
  return { id, base, number, part, code, title };
}

function minutes(d: string) {
  const p = d.split(':').map(Number);
  const s = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : p[0];
  return `${Math.round(s / 60)} min`;
}

// Feed show notes have a few known rough edges; tidy them for display.
export function cleanSummary(paras: string[]): string[] {
  return paras
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/:\s*$/.test(p))                  // "Key topics discussed:"
    .filter((p) => !/\bat$/.test(p))                       // truncated duplicate paragraph (HV19)
    .map((p) => p.replace(/\bBri\b/g, 'Bre').replace(/Bre and her co-host/g, 'Bre and Marty'))
    .slice(0, 2);
}

function htmlToParas(html: string): string[] {
  return html
    .split(/<\/p>/i)
    .map((s) => s.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').trim())
    .filter((p) => p && !/^(Hosted by|- |Resources|Guest:|Key topics|•)/i.test(p));
}

function vttToText(vtt: string) {
  return vtt
    .split(/\r?\n/)
    .filter((l) => l && !/^WEBVTT/.test(l) && !/-->/.test(l) && !/^\d+$/.test(l) && !/^NOTE/.test(l))
    .join('\n');
}

interface RawItem { title: string; date: string; dur: string; audio: string; art: string; vtt: string; link: string; paras: string[] }

function loadFixture(): RawItem[] {
  const tsv = fs.readFileSync(path.join(ROOT, 'src/data/fixtures/castos.tsv'), 'utf8');
  return tsv.trim().split('\n').map((line) => {
    const [title, date, dur, castosId, mp3, img, desc] = line.split('\t');
    return {
      title, date, dur,
      audio: `${CASTOS_ASSETS}/${castosId}/${mp3}`,
      art: `${CASTOS_ASSETS}/images/${castosId}/${img}`,
      vtt: `https://media-assets.castos.com/transcripts/${castosId}/transcript.vtt`,
      link: '',
      paras: desc.split(' ¶ '),
    };
  });
}

async function loadCastos(): Promise<RawItem[]> {
  const res = await fetch(site.feeds.castos);
  if (!res.ok) throw new Error(`Castos feed returned ${res.status}; failing the build so the last good deploy stays live.`);
  const xml = await res.text();
  const doc = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@' }).parse(xml);
  const items = [].concat(doc?.rss?.channel?.item ?? []);
  if (!items.length) throw new Error('Castos feed had no episodes; failing the build.');
  return items.map((i: any) => ({
    title: String(i.title),
    date: new Date(i.pubDate).toISOString().slice(0, 10),
    dur: String(i['itunes:duration'] ?? ''),
    audio: i.enclosure?.['@url'] ?? '',
    art: i['itunes:image']?.['@href'] ?? '',
    vtt: i['podcast:transcript']?.['@url'] ?? '',
    link: String(i.link ?? ''),
    paras: htmlToParas(String(i['content:encoded'] ?? i.description ?? '')),
  }));
}

let cache: Promise<Episode[]> | null = null;
export function getEpisodes(): Promise<Episode[]> {
  return (cache ??= build());
}

async function build(): Promise<Episode[]> {
  const raw = OFFLINE ? loadFixture() : await loadCastos();
  // Full episodes on YouTube are titled "... | HV## P#"; pick new ones up from the channel feed so a new
  // upload shows its thumbnail without editing youtube-map.json (the map still covers older videos).
  const fromFeed: Record<string, string> = {};
  for (const v of await loadYouTubeFeed()) {
    const c = parseCode(v.title);
    if (c && !fromFeed[c.id]) fromFeed[c.id] = v.id;
  }
  const episodes: Episode[] = [];
  for (const r of raw) {
    const c = parseCode(r.title);
    if (!c) { console.warn(`[episodes] skipped, no HV## suffix: ${r.title}`); continue; }
    const x = { ...(extras[c.base] ?? {}), ...(extras[c.id] ?? {}) };
    const youtubeId = (youtubeMap as Record<string, string>)[c.id] ?? x.youtubeId ?? fromFeed[c.id] ?? '';
    if (!youtubeId) console.warn(`[episodes] no YouTube match for ${c.code}; using the Castos square art`);
    let transcript = '';
    if (x.localTranscript) transcript = fs.readFileSync(path.join(ROOT, 'src/data/transcripts', x.localTranscript), 'utf8');
    else if (!OFFLINE && r.vtt) {
      try { const t = await fetch(r.vtt); if (t.ok) transcript = vttToText(await t.text()); } catch { /* transcript is optional */ }
    }
    episodes.push({
      ...c,
      date: r.date,
      duration: minutes(r.dur),
      season: c.number !== null && c.number > 24 ? 2 : 1,
      summary: x.summary ?? cleanSummary(r.paras),
      audio: r.audio, art: r.art, transcriptUrl: r.vtt, castosLink: r.link,
      youtubeId,
      guests: x.guests ?? [],
      takeaways: x.takeaways ?? [],
      guestBio: x.guestBio ?? '', guestBioDraft: !!x.guestBioDraft, guestPhoto: x.guestPhoto ?? '',
      related: x.related ?? [],
      transcript,
      metaDescription: x.metaDescription ?? '',
      transcriptEdited: !!x.transcriptEdited,
    });
  }
  episodes.sort((a, b) => b.date.localeCompare(a.date));
  return episodes;
}

interface FeedVideo { id: string; date: string; title: string }
let ytCache: Promise<FeedVideo[]> | null = null;
// YouTube channel RSS (latest ~15 uploads). Optional: an empty list just means no new matches.
function loadYouTubeFeed(): Promise<FeedVideo[]> {
  return (ytCache ??= (async () => {
    if (OFFLINE) return [];
    try {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.feeds.youtubeChannelId}`);
      if (!res.ok) throw new Error(`YouTube feed ${res.status}`);
      const doc = new XMLParser().parse(await res.text());
      return [].concat(doc?.feed?.entry ?? [])
        .map((e: any) => ({ id: String(e['yt:videoId']), date: String(e.published).slice(0, 10), title: String(e.title) }));
    } catch {
      console.warn('[youtube] channel feed unavailable');
      return [];
    }
  })());
}

export async function getShorts(): Promise<Short[]> {
  const fallback = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/fixtures/youtube-shorts.json'), 'utf8'));
  if (OFFLINE) return fallback();
  const list = (await loadYouTubeFeed()).filter((s) => !/\|\s*HV/i.test(s.title));
  if (!list.length) {
    console.warn('[shorts] YouTube feed unavailable; using the saved shorts list.');
    return fallback();
  }
  return list;
}

export function formatDate(d: string) {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// Search/share description: whole sentences up to at least ~120 characters; past ~240 it is
// trimmed at a word with an ellipsis. Abbreviations like "Dr." don't end a sentence.
export function metaDescription(text: string, min = 120, max = 240) {
  const t = text.replace(/\s+/g, ' ').trim();
  const parts = t.split(/(?<!\b(?:Dr|Mr|Mrs|Ms|St|Sen|Rep|Gov|Jr|Sr|vs)\.)(?<=[.!?])\s+/);
  let out = '';
  for (const p of parts) {
    if (out.length >= min) break;
    out = out ? `${out} ${p}` : p;
  }
  if (out.length > max) out = out.slice(0, max).replace(/\s+\S*$/, '') + '…';
  return out;
}
