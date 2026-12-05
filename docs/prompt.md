# Project Brief — Azure Bay

> Boutique hotel & apartments website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** rooms, amenities and texts live in data files (`src/content/` or `src/data/`), each room has its own page
- **Forms:** demo only: browser validation and a success state, nothing is sent (`src/lib/demo-form.ts`)
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English only
- No backend in this version: booking works as a request form

## 2. Hosting

- **GitHub Pages**, project site at https://queencdn.github.io/queencdn-hotel-booking/
- Deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)
- `base: '/queencdn-hotel-booking'` in `astro.config.mjs`, every internal link goes through `url()`

## 3. Concept & Vision

**Idea:** a small boutique hotel by the Mediterranean sea. The site should feel like the first day of vacation: sun, sea, sand tones, slow mornings. Its job is to make guests book directly, not through booking platforms.

**Audience:** couples and families from Europe planning a beach holiday.

**Personality:** relaxed, warm, sunny, cozy.

**Key message:** "Your quiet place by the sea."

**What makes it stand out:** beautiful room pages, a clear "why book direct" offer (best price, free late check-out) and a simple booking request.

## 4. Pages

### Home
- Hero: sea view photo, headline, booking widget (check-in, check-out, guests)
- Short story of the place
- Rooms preview
- Amenities: pool, breakfast, beach, parking, Wi-Fi
- "Why book direct" block
- Location teaser
- Guest reviews
- Booking call to action

### Rooms
- Room type cards: photo, name, size, guests, price per night "from"

### Room Page
- Photo gallery
- Description, size, bed type, max guests, amenities
- Price per night by season
- "Request booking" button

### Booking
- Form: check-in, check-out, guests, room type, name, email, phone, comment
- Success state after submit

### Location
- Map, distance to beach, airport and center, nearby places to visit

### Contacts
- Address, phone, email, messengers

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation and "Book now" button
- Footer with contacts and social links
- Booking widget, room card, gallery, amenity item, review card
- Season price table
- Booking form (demo form)

## 6. Content & Assets

- Fictional but realistic content: 4–5 room types with seasonal prices in EUR, 10+ amenities, 6+ reviews
- Photos from Unsplash / Pexels: sea, rooms, pool, breakfast, beach
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Every room has its own generated page
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms validate and show a success state (demo, nothing is sent)
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
