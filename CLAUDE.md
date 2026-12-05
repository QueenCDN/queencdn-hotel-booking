# CLAUDE.md — Project Rules

This project was created from **queencdn-astro-starter**. Read this file first, then `docs/prompt.md` (what to build) and `docs/design.md` (how it must look). Follow all three strictly.

## Stack

- Astro 7 (static output), TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/vite` — design tokens live in `src/styles/global.css` (`@theme`)
- Icons: `@lucide/astro` only (`import { Phone } from '@lucide/astro'`)
- Sitemap: `@astrojs/sitemap`
- Hosting: GitHub Pages (project site under `/queencdn-hotel-booking/`, deployed by `.github/workflows/deploy.yml`). Every internal link and public file path goes through `url()` from `src/lib/url.ts`
- Forms: demo only (`src/lib/demo-form.ts`): browser validation and a success state, nothing is sent
- No backend, no UI frameworks (React/Vue) unless the brief asks for it

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:4321
npm run build     # type check + production build to dist/
npm run preview   # preview the production build
```

## Project Structure

```
src/
├── config/
│   ├── site.ts          # brand, URL, SEO defaults, business info, socials — edit first
│   └── navigation.ts    # main menu
├── components/
│   ├── seo/             # SEO.astro (meta tags) + Schema.astro (JSON-LD) — do not duplicate
│   ├── layout/          # Header, Footer
│   └── ui/ sections/    # create for buttons, cards, page sections
├── data/                # JSON / TS data: services, prices, team, FAQ...
├── content/             # Markdown collections: blog posts, projects, rooms...
├── layouts/BaseLayout.astro
├── lib/schema.ts        # schema.org builders
├── pages/               # routes; robots.txt.ts generates robots.txt
└── styles/global.css    # Tailwind import + design tokens
public/                  # favicon.svg, og-default.png, static files
docs/                    # prompt.md (brief) and design.md (design rules)
```

## Rules for Every Page

1. Every page uses `BaseLayout` and passes a **unique** `title` and `description` (140–160 characters). Never add `<title>` or meta tags manually.
2. Exactly **one `<h1>`** per page, headings go in order (h1 → h2 → h3), no skipping.
3. Use semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, lists for lists.
4. Every image has a meaningful `alt` (empty `alt=""` only for decorative images). Use Astro `<Image />` from `astro:assets` for local images: it sets width/height and optimizes formats.
5. Internal links use `url()`: `<a href={url('/services')}>` (adds the base and the trailing slash). Links to other sites get `rel="noopener"` and `target="_blank"` only when really needed.
6. Content (texts, services, prices, team) lives in `src/data/` or `src/content/`, not inside components.
7. Pages that must not be indexed (thank-you, technical pages): pass `noindex` and add the path to `site.noindexPaths`.
8. Forms are demo forms with a unique `name`. Every field has a `<label>` and a correct `type` and `autocomplete`.

## schema.org

- Business data is in `site.business` (`src/config/site.ts`). Set `type` to the right schema.org type: `Dentist`, `BeautySalon`, `Restaurant`, `RealEstateAgent`, `Hotel`, `GeneralContractor`, `EducationalOrganization`, `ExerciseGym`, `LegalService`, `Organization` (for SaaS).
- `BaseLayout` adds the business and WebSite schema to every page automatically.
- Add page-specific schema through the `schema` prop using builders from `src/lib/schema.ts`:
  - `breadcrumbSchema()` on every inner page
  - `faqSchema()` on pages with an FAQ block
  - `serviceSchema()` on service / price pages

```astro
<BaseLayout title="Services" description="..." schema={[breadcrumbSchema([...]), faqSchema(faq)]}>
```

## Design

- All colors and fonts come from tokens in `global.css` (`bg-bg`, `text-fg`, `text-primary`, `bg-accent`, `font-heading`...). No random hex values in markup.
- Fonts: install with Fontsource (`npm i @fontsource-variable/<font>`), import in `BaseLayout.astro`, set `--font-heading` / `--font-body` in `global.css`.
- Header and Footer are intentionally unstyled — restyle them per project.
- Follow `docs/design.md` (forbidden / required lists) without exceptions.

## Starting a New Site (checklist)

- [ ] Fill `src/config/site.ts`: name, url, titles, description, lang, business type and data, socials
- [ ] Update `src/config/navigation.ts`
- [ ] Set colors and fonts in `src/styles/global.css` from `docs/design.md`
- [ ] Replace `public/favicon.svg` and `public/og-default.png` (1200×630)
- [ ] Remove the example `contacts.astro` content if not needed
- [ ] Update `README.md`

## SEO Checklist (run before every deploy)

- [ ] Every page has a unique title and description
- [ ] One `<h1>` per page, correct heading order
- [ ] All images have `alt`, width/height, and are optimized
- [ ] `site.url` is the real production URL
- [ ] `/sitemap-index.xml` and `/robots.txt` open and list correct URLs
- [ ] JSON-LD is valid (validator.schema.org / Google Rich Results Test)
- [ ] Social preview looks right (opengraph.xyz)
- [ ] Lighthouse 90+ in all four categories, mobile and desktop
- [ ] No console errors, no broken links, 404 page works
- [ ] Forms validate and show the success state

## How to Work

1. Build one section at a time, then stop for review.
2. Do not add pages, features or dependencies that are not in `docs/prompt.md`.
3. Write real content for the brand, never Lorem ipsum.
4. Run `npm run build` after big changes — it must pass with 0 errors.
