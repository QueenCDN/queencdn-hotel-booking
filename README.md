# Azure Bay — Boutique Hotel Website with Direct Booking

A warm, photo-led website for a small family hotel by the sea in Agia Marina, west of Chania, Crete. It is built around what guests want to know before they book: what the rooms look like, what a stay really costs in their dates, what is included and how far the beach is. Every room has its own page, prices change by season, and the booking request is filled in for you from the dates you picked on the home page.

> Portfolio project by **queencdn**. "Azure Bay" is a fictional brand created for demonstration purposes. Photos: Unsplash.

**Live site:** https://queencdn.github.io/queencdn-hotel-booking/

## Design

"Liquid glass by the sea": warm sand backgrounds, deep cypress green and a bougainvillea violet accent with soft lilac. Gloock for headlines and prices, Outfit for text. Translucent glass panels over photos and blurred colour glows (booking bar, price chips, notes), sunny Mediterranean photography, brass key tags on room cards, a strip of months coloured by season. The site shows the place, the rooms and the stay, not the staff.

## Pages

| Page | Description |
|------|-------------|
| Home | Hero with a glass booking bar (dates, guests, live "5 nights · from €427"), the story of the house with "Included in every stay", rooms preview, book-direct band, prices by season, location teaser, guestbook, call to book |
| Rooms | Five room types with photos, size, guests, beds, view and prices for low / mid / high season, 12 amenities, prices by month |
| Room × 5 | Gallery with a full-screen viewer, key facts, description, "In the room", prices by season with the direct price, "Good to know", glass booking card, other rooms |
| Booking | Dates, guests and room prefilled from the address, rooms that do not fit the party are disabled, live summary priced night by night by season with −10% for booking direct, closed-season check, success state with a request number |
| Location | Leaflet + OpenStreetMap map with the hotel and day trips, distances, six places to visit with tips, how to get here |
| Contacts | Phone, WhatsApp, email, house rules, map and a question form |
| 404 | "This page went to the beach" |

## Key Features

- **Real price for your dates:** every night is priced by its own season, the direct discount is shown in euros
- **One booking flow:** the home booking bar and every room page send dates, guests and room to the booking form
- **Seasons made visible:** coloured month strip and season tables on the rooms pages
- **Map** loaded only when it comes into view, light tiles, hotel pin above the rest, photo popups
- Forms are front-end demos: browser validation and a success state, nothing is sent
- Accessible dialog, menu and forms, reduced-motion friendly, no layout shift from fonts
- Lighthouse 91–98 on mobile and 100 on desktop; accessibility, best practices and SEO 100

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Content in data files (`src/data/`): rooms, prices and seasons, texts, places, reviews
- **Leaflet** + OpenStreetMap for the map, **Lucide** icons, fonts self-hosted via **Fontsource** (Gloock, Outfit) with `font-display: optional` and preload
- **GitHub Pages**, deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)
- SEO: unique titles and descriptions, canonical URLs, Open Graph images (one per room), sitemap, robots.txt, schema.org (Hotel, HotelRoom, ItemList, BreadcrumbList, WebSite)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321/queencdn-hotel-booking/
npm run build     # type check + production build to dist/
npm run preview   # preview the build
```

The site lives under `/queencdn-hotel-booking/` on GitHub Pages, so internal links go through `url()` from `src/lib/url.ts`. Prices and seasons are in `src/data/prices.ts`, rooms in `src/data/rooms.ts` (photos in `src/assets/rooms/<id>.jpg`).

## Author

**queencdn** — turnkey web development
