# ekatvahum.com landing page

A single static page with no build step. It is hosted on GitHub Pages: push to `main` and the site updates in about a minute. `CNAME` holds the domain.

- `index.html` holds the page, all copy, SEO tags and structured data (FAQ)
- `assets/css/style.css` holds colours, fonts and layout. The palette is at the top
- `assets/js/main.js` holds the WhatsApp number, animations and client stories (`STORIES`)
- `robots.txt` and `sitemap.xml` are for Google

Preview locally: `cd site && python3 -m http.server 4321` and open http://127.0.0.1:4321

## Things to swap when you have them

| What | Where it goes | Notes |
|---|---|---|
| Professional photos (hero, about, training) | `assets/img/` with the same file names | Current photos are cropped from your screen recording and are soft. Hero: portrait or 4:5, face upper third, warm light. |
| More client stories | `STORIES` in `assets/js/main.js` plus a card in `index.html` | Get written consent from each client. |
| Logo as SVG or a transparent PNG | `assets/img/logo-mark.png`, `logo-mark-sm.png`, favicons | Current mark was cut out of the AI-generated logo image and has slight edge noise. |
| Instagram / YouTube / LinkedIn links | Footer in `index.html` | Left out because there were no real links yet. |
| Next Home Workouts batch date | Announcement bar at top of `index.html` | Currently says "ask for the next start date". |
| Google Search Console + Analytics | `<head>` of `index.html` | Verify the domain after it goes live, then submit `sitemap.xml`. |

## Writing rules

All copy follows `.claude/skills/humane-writing/SKILL.md` (built from Wikipedia's "Signs of AI writing"). Use that skill for any new copy.
