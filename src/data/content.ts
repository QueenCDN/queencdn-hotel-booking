/**
 * Texts of the site: home sections, amenities, book direct, location, guestbook, contacts, booking, page meta.
 * No staff on the site: the focus is rooms, sea, food and the guests' holiday.
 */
import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.jpg', { eager: true });
const img = (path: string) => all[`../assets/${path}.jpg`].default;

export const hero = {
  label: '12 rooms · 60 m from the beach · since 1987',
  title: 'Your quiet place <em>by the sea.</em>',
  lead: 'A small family hotel in Agia Marina, west of Chania. Slow breakfasts under the vine, a pool with a sea view and a sandy beach one minute from your door.',
  perks: [
    { icon: 'sun', text: '300 sunny days' },
    { icon: 'waves', text: 'Sea 24° in June' },
    { icon: 'coffee', text: 'Breakfast till 11:00' },
    { icon: 'baby', text: 'Kids under 6 stay free' },
  ],
  image: img('site/hero'),
  imageAlt: 'A woman on a hotel balcony looking out at the sea on a sunny morning',
  weather: [
    { icon: 'sun', text: '27° today' },
    { icon: 'waves', text: 'Sea 24°' },
    { icon: 'sunset', text: 'Sunset 20:41' },
  ],
};

export const story = {
  label: 'Our story',
  title: 'A house of twelve rooms, <em>a garden of lemons.</em>',
  text: 'Azure Bay started in 1987 as six rooms above a lemon garden. It is still the same family house, now with twelve rooms, a pool, a terrace for breakfast and the same rule: every guest should feel like they came to visit friends.',
  facts: [
    { value: '60 m', text: 'to the sandy beach' },
    { value: '12', text: 'rooms and suites' },
    { value: '9.4', text: 'guest rating, 640 reviews' },
  ],
  images: [
    { image: img('site/story-pool'), alt: 'The hotel pool with sunbeds, palm trees and white walls' },
    { image: img('site/story-garden'), alt: 'Sunbeds by the pool under pink bougainvillea' },
    { image: img('site/story-breakfast'), alt: 'Breakfast table with pastries, fruit and orange juice' },
  ],
};

/** Hotel amenities (10+). The first six are shown on the home page. */
export const amenities = [
  { icon: 'waves', title: 'Pool with a sea view', text: 'Salt-water pool, 8:00–20:00, shallow end for kids' },
  { icon: 'coffee', title: 'Breakfast till 11:00', text: 'Cretan honey, yoghurt, eggs, warm bougatsa, on the terrace' },
  { icon: 'umbrella', title: 'Beach sunbeds', text: 'Two sunbeds and an umbrella on the beach for every room' },
  { icon: 'car', title: 'Free parking', text: 'Shaded parking behind the house, 14 places' },
  { icon: 'wifi', title: 'Fast Wi-Fi', text: '200 Mbit/s fibre in every room and by the pool' },
  { icon: 'plane', title: 'Airport transfer', text: 'Free for 5+ nights booked direct, €45 otherwise' },
  { icon: 'snowflake', title: 'Air conditioning', text: 'Quiet AC and ceiling fans in every room' },
  { icon: 'wine', title: 'Pool bar', text: 'Fresh juices, Greek coffee, local wine and raki, 10:00–22:00' },
  { icon: 'baby', title: 'For families', text: 'Cots, high chairs, beach toys and a fenced pool' },
  { icon: 'bike', title: 'Bikes to borrow', text: 'Four city bikes, free, the coast road is flat' },
  { icon: 'clock', title: 'Late check-out', text: 'Until 14:00 for direct bookings, if the room is free' },
  { icon: 'luggage', title: 'Luggage room', text: 'Leave your bags and swim before an evening flight' },
];

export const roomsPreview = {
  label: 'Rooms & suites',
  title: 'Pick your <em>key.</em>',
  /** Rooms on the home page: the first one is the big card */
  ids: ['sea-view-suite', 'sea-balcony', 'family'],
};

export const direct = {
  label: 'Why book direct',
  title: 'Same room, <em>better stay.</em>',
  text: 'Booking sites take up to 18% from small hotels. When you book with us, we give that back to you.',
  image: img('site/band-pool'),
  rows: [
    { name: 'Price', us: 'Best price, −10%', them: 'Standard rate', themNo: true },
    { name: 'Late check-out', us: 'Free until 14:00', them: '11:00', themNo: true },
    { name: 'Airport transfer', us: 'Free for 5+ nights', them: '€45 each way', themNo: true },
    { name: 'Cancellation', us: 'Free up to 7 days', them: 'Depends on rate', themNo: false },
    { name: 'Welcome', us: 'Wine & fruit in the room', them: '—', themNo: false },
  ],
};

export const seasonsBlock = {
  label: 'Seasons & prices',
  title: 'When to <em>come.</em>',
  text: 'Garden Double, per night with breakfast. The sea is warmest in August and September, quietest in May and October.',
};

export const location = {
  label: 'Location',
  title: 'Close to <em>everything good.</em>',
  image: img('places/harbour'),
  imageAlt: 'The old Venetian harbour of Chania with its domed mosque at dusk',
  distances: [
    { icon: 'umbrella', value: '60 m', place: 'Agia Marina sandy beach', time: '1 min walk' },
    { icon: 'landmark', value: '9 km', place: 'Chania old Venetian harbour', time: '15 min, bus every 20 min' },
    { icon: 'plane', value: '24 km', place: 'Chania airport (CHQ)', time: '30 min, free transfer' },
    { icon: 'mountain', value: '45 km', place: 'Samaria Gorge, Balos lagoon by boat', time: 'day trips' },
  ],
};

/** Places around the hotel (location page). lat/lng for the map. */
export const places = [
  {
    id: 'beach',
    name: 'Agia Marina beach',
    distance: '60 m',
    time: '1 min walk',
    text: 'Long, sandy and shallow for the first metres, with tavernas along the promenade. Our sunbeds are in front of the hotel.',
    tip: 'Swim to Thodorou island only with a boat: the strait has currents.',
    image: img('places/beach'),
    alt: 'Sandy beach with umbrellas and clear water',
    lat: 35.5207,
    lng: 23.9242,
  },
  {
    id: 'chania',
    name: 'Chania old town',
    distance: '9 km',
    time: '15 min by car or bus',
    text: 'The Venetian harbour, the lighthouse, narrow streets full of bougainvillea and the covered market. Go for the evening walk and stay for dinner.',
    tip: 'Bus every 20 minutes from the stop 150 m from the hotel, €2.',
    image: img('places/old-town'),
    alt: 'Narrow street in Chania old town with pink flowers',
    lat: 35.5164,
    lng: 24.0177,
  },
  {
    id: 'lighthouse',
    name: 'Egyptian lighthouse',
    distance: '10 km',
    time: '20 min',
    text: 'The 1.5 km walk along the harbour wall to the lighthouse is the best way to see the sunset over the old town.',
    tip: 'Take water and go one hour before sunset.',
    image: img('places/lighthouse'),
    alt: 'People walking along the stone harbour wall to the lighthouse',
    lat: 35.5197,
    lng: 24.0164,
  },
  {
    id: 'balos',
    name: 'Balos lagoon',
    distance: '58 km',
    time: '1 h 10 min + boat',
    text: 'The famous lagoon with white sand and shallow turquoise water. The easiest way is the boat from Kissamos, we book the tickets for you.',
    tip: 'Go early, before 10:00, the boats arrive at noon.',
    image: img('places/balos'),
    alt: 'Balos lagoon with turquoise water, white sand and the island',
    lat: 35.5797,
    lng: 23.5878,
  },
  {
    id: 'samaria',
    name: 'Samaria Gorge',
    distance: '45 km',
    time: 'full day',
    text: 'A 16 km walk down one of the longest gorges in Europe, ending at the sea in Agia Roumeli. Open from May to October.',
    tip: 'We pack a breakfast box for you if you leave at 6:00.',
    image: img('places/samaria'),
    alt: 'Hikers walking through the narrow rocky walls of the gorge',
    lat: 35.2958,
    lng: 23.9628,
  },
  {
    id: 'elafonisi',
    name: 'Elafonisi',
    distance: '75 km',
    time: '1 h 40 min',
    text: 'Pink sand, warm shallow water and a small island you can walk to. Good for small children, bring an umbrella.',
    tip: 'Combine it with the Chrysoskalitissa monastery on the way.',
    image: img('places/elafonisi'),
    alt: 'Aerial view of the shallow lagoon and pink sand of Elafonisi',
    lat: 35.2712,
    lng: 23.5418,
  },
];

export const gettingHere = [
  { icon: 'plane', title: 'From Chania airport (CHQ)', text: '24 km, about 30 minutes. Free transfer for 5+ nights booked direct, €45 otherwise. Taxis wait outside arrivals, about €40.' },
  { icon: 'ship', title: 'From Souda port', text: 'The night ferry from Piraeus arrives at 6:00. 18 km to the hotel, we can pick you up and give you an early breakfast.' },
  { icon: 'car', title: 'By car', text: 'Take the national road west from Chania, exit Agia Marina, then 400 m towards the sea. Free shaded parking behind the house.' },
  { icon: 'bus', title: 'By bus', text: 'KTEL buses from Chania bus station every 20 minutes, 15 minutes to the "Agia Marina centre" stop, then 150 m on foot.' },
];

export const reviews = {
  label: 'Guestbook',
  title: 'Postcards from <em>our guests.</em>',
  score: '9.4',
  count: '640 reviews',
  items: [
    {
      text: 'The kids still talk about the pool and the lemon cake at breakfast. We booked next summer before we left.',
      name: 'The Müller family',
      from: 'Hamburg',
      room: 'Family Room',
      month: 'July',
      stamp: img('guests/family'),
    },
    {
      text: 'Honeymoon in the Sea View Suite. Waking up to that blue every morning, and the late check-out was a gift.',
      name: 'Chiara & Luca',
      from: 'Milan',
      room: 'Sea View Suite',
      month: 'June',
      stamp: img('guests/couple'),
    },
    {
      text: 'Quiet, spotless, one minute to the sea. They told us which taverna to pick every single night.',
      name: 'Emma W.',
      from: 'Leeds',
      room: 'Sea Balcony Room',
      month: 'September',
      stamp: img('guests/emma'),
    },
    {
      text: 'We stayed in October: warm sea, empty beach and the best price of the year. The Samaria breakfast box was perfect.',
      name: 'Jan & Sofie',
      from: 'Utrecht',
      room: 'Garden Double',
      month: 'October',
      stamp: img('places/samaria'),
    },
    {
      text: 'Ten steps from bed to pool. I swam every morning at eight when it was just me and the swallows.',
      name: 'Claire D.',
      from: 'Lyon',
      room: 'Pool Terrace Studio',
      month: 'May',
      stamp: img('places/beach'),
    },
    {
      text: 'The free transfer was waiting at 1 am after our delayed flight. Small hotel, big heart. Will come back.',
      name: 'Tomasz & Ania',
      from: 'Kraków',
      room: 'Sea Balcony Room',
      month: 'August',
      stamp: img('places/old-town'),
    },
  ],
};

export const cta = {
  label: 'Summer 2027 is open',
  title: 'Your room is waiting <em>by the sea.</em>',
  text: 'Book direct: −10%, late check-out until 14:00, wine on arrival.',
  image: img('site/cta'),
};

export const roomsPage = {
  label: 'Rooms & suites',
  title: 'Five kinds of rooms, <em>twelve keys.</em>',
  intro: 'Every room has air conditioning, a rain shower, linen sheets and breakfast on the terrace included. The difference is the view.',
  image: img('site/reading'),
  included: ['Breakfast till 11:00', 'Two beach sunbeds', 'Wi-Fi and parking', 'Daily cleaning', 'Towels for the pool and beach'],
};

export const booking = {
  label: 'Book direct',
  title: 'Request <em>your stay.</em>',
  intro: 'Send us your dates and we confirm within two hours (8:00–23:00). Nothing is charged now: you pay at the hotel, by card or cash.',
  perks: ['−10% on every night', 'Free late check-out until 14:00', 'Free airport transfer for 5+ nights', 'Free cancellation up to 7 days before arrival'],
  image: img('site/breakfast-balcony'),
  imageAlt: 'Breakfast on a balcony above the sea',
};

export const contacts = {
  label: 'Contacts',
  title: 'Write, call or <em>just come.</em>',
  intro: 'Questions about rooms, dates, transfers or day trips: we answer every message ourselves, usually within an hour.',
  image: img('site/sunset'),
  imageAlt: 'Sunset over the sea from the hotel terrace',
  topics: ['Rooms and dates', 'Airport transfer', 'Day trips', 'Special occasion', 'Something else'],
};

export const pages = {
  home: {
    title: 'Azure Bay — Boutique Hotel by the Sea in Agia Marina, Crete',
    description: 'A family boutique hotel of twelve rooms 60 m from the beach in Agia Marina, Chania. Sea-view rooms, pool, breakfast till 11 and −10% when you book direct.',
  },
  rooms: {
    title: 'Rooms & Suites',
    description: 'Five room types at Azure Bay, Crete: sea-view suite, balcony rooms, pool studios, family and garden rooms. Size, beds, view and prices per night by season.',
  },
  booking: {
    title: 'Book Your Stay',
    description: 'Request a room at Azure Bay in Agia Marina, Crete. Pick dates, guests and room, see the price with −10% direct discount. Confirmed within two hours.',
  },
  location: {
    title: 'Location & Places to Visit',
    description: 'Azure Bay is 60 m from Agia Marina beach, 9 km from Chania old town and 24 km from the airport. Map, how to get here and the best day trips in West Crete.',
  },
  contacts: {
    title: 'Contacts',
    description: 'Contact Azure Bay boutique hotel in Agia Marina, Chania, Crete: phone, WhatsApp, email and address. Questions about rooms, dates and transfers answered fast.',
  },
};
