# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glass on every element, 3D blobs and abstract "AI" shapes (liquid glass is allowed only where the Design Direction says, see below)
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

> "The first day of holiday." A sunny, warm and human boutique hotel site: sand and shell backgrounds, deep cypress-green blocks, olive details and one bougainvillea-violet accent (no booking-site blue), with liquid-glass panels floating over photos. Photos of people living the holiday (morning on the balcony, kids in the pool, dinner at sunset), with the practical answers right next to them: price per night by season, what is included, how far the beach is.

### Mood / References

- A holiday postcard rather than a hotel chain: stamps, handwritten-feel captions, room key tags, a guestbook
- Rich but light: big photos, colour blocks, many small useful elements (nights counter, seasons strip, book-direct comparison)
- No staff portraits (as on Olive & Ember): the focus is rooms, sea, food and the guests' day
- Place: Agia Marina, 9 km west of Chania, Crete (Greece). Azure Bay Boutique Hotel, Agia Marina Beach Road 112, 73014 Chania, +30 28210 6 84 20. 60 m to the beach, 9 km to Chania old harbour, 24 km to Chania airport (CHQ)

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Sand | #F3EADB |
| Surface (cards, widget) | Shell | #FBF7F0 |
| Text / dark blocks | Cypress | #173A2E |
| Secondary (labels, details) | Olive | #6E7536 |
| Accent (buttons, prices, links) | Bougainvillea | #7246A6 |

Muted text: #5C6A63. Hairlines: Cypress at 14%. On dark blocks the accent becomes Lilac #CDB5F2. Seasons: low #E6DCC4, mid #E1D4F3, high Bougainvillea.

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings, prices, numbers | Gloock | 400 |
| Body, UI | Outfit | 300–700 |

- Display headings 60–110px, line-height 0.95; one phrase in Bougainvillea via colour (Gloock has no italic)
- Labels: Outfit 12px, 600, uppercase, letter-spacing 0.18em, Olive

### Spacing & Radius

- Container 1280px, padding 20px mobile / 40px desktop
- Section spacing about 88px desktop / 60px mobile
- Radius 20px on photos and cards (soft, sunny), 999px on buttons, chips and the booking bar
- Soft warm shadow only on the booking bar and floating cards

### Liquid Glass

- Light glass: white 55→18% gradient, `backdrop-filter: blur(22px) saturate(170%)`, 1px white 65% border, inner top highlight. Used on the booking bar (over the hero photo and soft violet/olive glows) and the location card over the photo (more opaque, 86→66%, for readable text)
- Dark glass: white 24→6%, blur 20px, white text. Used on weather chips, the stamp, room price chips and "open" buttons over photos, the book-direct table on the photo band, the final CTA panel
- Glass only over photos or colour glows, never over flat sand; text contrast stays WCAG AA

### Signature Devices

1. **Booking bar with a live summary:** check-in, check-out, guests → "5 nights · from €780 · −10% booked direct", then "Check availability"
2. **Room key tags:** each room card hangs from a brass key tag with its number; the price sits in a glass chip on the photo
3. **Book direct vs. booking sites:** a dark photo band (pool) with the comparison in a glass table (price, late check-out, airport transfer, cancellation, welcome drink)
4. **Seasons strip:** twelve months coloured by season with the price "from" per night and sea temperature
5. **Guestbook:** reviews as postcards with a country stamp, date of stay and room

### Components Notes

- Logo: a sun half over two wave lines, "Azure Bay" in Gloock; waves in Bougainvillea (Lilac on dark)
- Amenities as round icon tiles (Lucide) with one line each — on the rooms and room pages, not on the home page
- Location: distances on a dotted line (beach 60 m · Chania 9 km · airport 24 km) + OSM map
- No section numbering, no emojis
