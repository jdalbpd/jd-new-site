# jd-new-site

New portfolio for **JD Albarrán**, Senior Product Designer. Built with Astro and Tailwind CSS v4.
Layout inspired by the Bestfolios / Sam Ortega Framer template, rebuilt from scratch with the jdalbpd design tokens.
The old site (`jdalbpd.github.io`) stays untouched as a backup.

## Run it

```bash
git clone --recurse-submodules https://github.com/jdalbpd/jd-new-site.git
cd jd-new-site
npm install
npm run dev
```

If you cloned without submodules: `git submodule update --init`.

## Where things live

| What | Where |
|---|---|
| Case study writing (single source of truth) | `content/case-studies` → git submodule of `jdalbpd/cases-studies` |
| Portfolio layer: order, covers, outcomes, galleries | `src/data/projects.ts` |
| Shared copy (method steps, tools, languages) | `src/data/content.ts` |
| Site settings (email, socials, nav) | `src/lib/site.ts` |
| Tokens | `src/styles/tokens/` — `primitives.css` → `semantics.css` (dark + light on the same names) |
| Project images | `public/images/<project>/` |

## Pages

- `/` Home: hero, work strip, selected work, approach teaser, system teaser, about teaser, contact
- `/work/` all case studies with a Client / Concept filter
- `/work/<slug>/` case study: meta, cover, at a glance, key screens, full write-up with sticky table of contents
- `/approach/` method: design systems and design engineering, each point linked to the case study that shows it
- `/system/` the token layer of this site, values update live with the theme switch
- `/about/` bio, experience, languages, tools

## Theme

Light/dark switch in the header. The first visit follows the system setting; the choice is saved in `localStorage`.
The theme is set on `<html data-theme>` before paint (inline script in `src/layouts/Base.astro`).

## Images

Real screens come from Figma: ItalyCasa (dashboard, wizard frame, bulk upload), NEXIA, Intérprete di Busta Paga, Turismo Roma and Targhino.
Every other visual is a labelled placeholder. To replace one:

1. Put the file in `public/images/<project>/`
2. In `src/data/projects.ts`, swap the `placeholder` entry for an `image` entry (`frame: 'phone' | 'screen' | 'plain'`)

## To do before launch

- [ ] Real images for MyINPS, Soloist, TraceQ
- [ ] ItalyCasa: token chain diagram and Figma variables panel (still placeholders)
- [ ] About: portrait and earlier roles from the CV
- [ ] Add frontmatter to `07-interprete-busta-paga` in `cases-studies` (today the site uses a fallback in `projects.ts`)
- [ ] Italian version (EN/IT switch, as on the old site)
- [ ] Deploy: GitHub Pages workflow + redirects from `/case-studies/*` to `/work/*`
