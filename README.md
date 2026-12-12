# Housing Voices website (housingvoices.com)

Astro static site. Episodes come from the Castos RSS feed at build time (no "loading" widgets);
YouTube videos are matched by the `HV##` / `HV## P#` suffix in each title.

## Run it
    npm install
    npm run dev                       # live feeds
    HV_OFFLINE=1 npm run dev          # use the Dec 12 2026 snapshot in src/data/fixtures
    npm run build                     # production build into dist/ (fails if the Castos feed fails)

Preview build used for the private review link:
    HV_OFFLINE=1 HV_PREVIEW=1 npx astro build && node scripts/relativize.mjs dist

## Where things live
- `src/config/site.ts` – show info, listen/social links, hosts, team, credits
- `src/data/episode-extras.json` – guests, takeaways, guest bios, related episodes (keyed `hv08`, `hv21-p1`)
- `src/data/youtube-map.json` – episode id → YouTube video id (YouTube RSS only lists ~15 recent videos)
- `src/data/transcripts/` – local transcripts (HV08); other episodes use the Castos VTT at build time
- `public/_redirects` – old GoDaddy URLs → new pages (Cloudflare Pages)

## Still open
- Bre bio: council run, 2008 story, current job title (left out)
- Marty bio: Vina Moses board seat, Turkey reference (left out)
- Jamie McLeod-Skinner bio is a draft from the show notes
- Public contact email; 8 Season 1 bucket names; Adrian & Karen photo
- GitHub repo, Cloudflare Pages project, DNS cutover (not started; needs Ed's go-ahead)
