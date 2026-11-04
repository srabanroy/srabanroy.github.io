# Sraban Roy · portfolio

Personal portfolio, journal and photo site. Phase 1: the home page, built from the approved design (Stitch layout, "Teal at night" theme).

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where things live

| Path | What it is |
|---|---|
| `content/site.ts` | Home page words, experience, links, builds. Anything in `[square brackets]` is a placeholder. |
| `content/work.ts` | Every project and professional case note. Each entry becomes a page at `/work/<slug>`. |
| `content/research.ts` | Research interests and expertise shown at `/research`. |
| `content/journal.ts` | Journal posts, each at `/journal/<slug>`. |
| `content/cv.ts` | The web CV at `/cv` (no phone number). Visitors can save it as a PDF. |
| `content/samples.ts` | The "How I work" engagement walkthrough at `/samples`, built on a fictional clinic scenario. |
| `app/globals.css` | Design tokens: colours for light and dark, fonts, spacing. |
| `app/page.tsx` | The home page. `app/work`, `app/research` and `app/journal` hold the other pages. |
| `components/` | Header, footer, theme toggle, hero illustration, pipeline stages, article styles. |
| `public/projects/` | Project images and figures. |
| `next.config.ts` | Static export settings for GitHub Pages. |
| `scripts/postexport.mjs` | Post-build fixes for GitHub Pages. |

## Quick switches in `content/site.ts`

- `profile`: headline, intro and role shown at the top of the home page and in link previews.
- `capabilities`: the "What I do" pillars and the proof numbers under them.
- `profile.links.booking`: add a Calendly-style link and a "Book a 15-minute chat" button appears.
- `testimonials`: add LinkedIn recommendation quotes (with permission) and a "What people say" section appears.
- `show`: turns the walk, note and photo placeholders back on once you have real content.
- `outcomes` on any entry in `content/work.ts`: measurable results, shown in a box near the top of that case note.

## Adding a project or case note

Add an entry to `caseStudies` in `content/work.ts` with a new `slug`. To show it on the home page, add the slug to `homeWork` in `content/site.ts`. Keep facts to what's in your CV, reports or repos, and credit teammates on group work.

## Publishing

The site is live at **https://srabanroy.github.io**. Every push to `main` rebuilds and publishes it through GitHub Actions (`.github/workflows/deploy.yml`).

- `npm run build` exports static files to `out/` (and fixes preview-image file names for GitHub Pages).
- `npm run preview` serves `out/` locally to check the exported site.
- The live URL used in share links and previews is set by `NEXT_PUBLIC_SITE_URL` in the workflow. Change it there if you add a custom domain.
- GitHub Pages can't send security headers, so the Content-Security-Policy lives in a `<meta>` tag in `app/layout.tsx`. When later phases need a server (private posts, Strava), move hosting to Vercel.

## Adding your own hero photo

1. Put a day photo and a dusk or night photo in `public/hero/` (WebP, about 2400px wide, under 300 KB each).
2. Strip location data first. On a Mac: open in Preview, then **Tools › Show Inspector › GPS › Remove Location Info**.
3. Set `photoLight`, `photoDark` and `alt` in `hero` inside `content/site.ts`.

Until then, the site shows an original illustration that switches between day and night with the theme.

## Theme

Light and dark follow the visitor's system setting, with a toggle in the header that remembers their choice. Fonts are self-hosted through Fontsource, so no requests go to Google.

## Next phases

1. Portfolio core: about, project case-study pages, CV download. *(this phase)*
2. Journal and admin: Supabase, public/unlisted/private posts, mobile quick-post.
3. Photos: uploads, grid, EXIF stripping.
4. Strava: walk drafts, route privacy, stats.
5. Polish: RSS, search, a "Now" page, LinkedIn posting.
