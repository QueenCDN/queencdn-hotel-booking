/**
 * Room types. Each room has its own page (/rooms/<id>).
 * Photos: src/assets/rooms/<id>.jpg (cover) and <id>-2…4.jpg (gallery).
 */
import type { ImageMetadata } from 'astro';
import { roomPrices, type RoomPrice } from './prices';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/rooms/*.jpg', { eager: true });
const photo = (name: string) => photos[`../assets/rooms/${name}.jpg`].default;

export interface Room extends RoomPrice {
  /** Short line for cards */
  short: string;
  intro: string;
  description: string[];
  size: number;
  guests: string;
  bed: string;
  view: string;
  floor: string;
  /** Icon tiles on the room page: icon name + label (see src/lib/icons.ts) */
  amenities: { icon: string; label: string }[];
  /** "Good for" line on the card */
  goodFor: string;
  /** Things worth knowing before booking */
  notes: string[];
  cover: ImageMetadata;
  coverAlt: string;
  gallery: { image: ImageMetadata; alt: string }[];
}

const common = [
  { icon: 'snowflake', label: 'Air conditioning' },
  { icon: 'wifi', label: 'Fast Wi-Fi' },
  { icon: 'coffee', label: 'Coffee & tea' },
  { icon: 'refrigerator', label: 'Mini fridge' },
  { icon: 'lock', label: 'Safe' },
  { icon: 'shower', label: 'Rain shower' },
];

const base = (id: string) => roomPrices.find((r) => r.id === id)!;

export const rooms: Room[] = [
  {
    ...base('sea-view-suite'),
    short: 'Our best room: a king bed, a living corner and a wide balcony over the bay.',
    intro: 'The corner suite on the top floor, with the whole bay of Agia Marina and Thodorou island in front of the balcony.',
    description: [
      'Number 01 is the room our family kept for ourselves for years. Two big windows and a 12 m² balcony face the sea, so the first thing you see in the morning is the water and the small island across the bay.',
      'There is a king bed, a sofa that opens for a child, a stone bathroom with a bathtub by the window and a separate rain shower. In the evening the balcony gets the sunset, and we bring a bottle of Cretan wine on the first night.',
    ],
    size: 42,
    guests: 'up to 3',
    bed: 'King bed + sofa bed',
    view: 'Sea view, 12 m² balcony',
    floor: '2nd floor, corner',
    amenities: [{ icon: 'waves', label: 'Sea-view balcony' }, { icon: 'bath', label: 'Bathtub by the window' }, { icon: 'tv', label: 'Smart TV' }, { icon: 'wine', label: 'Welcome wine' }, ...common],
    goodFor: 'Couples, honeymoons',
    notes: ['Stairs only: the suite is on the 2nd floor, we carry your bags', 'A baby cot fits next to the bed, free on request'],
    cover: photo('sea-view-suite'),
    coverAlt: 'Sea View Suite: bedroom with glass doors open to the balcony and the sea',
    gallery: [
      { image: photo('sea-view-suite-2'), alt: 'Bathtub in front of an arched window with a sea view' },
      { image: photo('sea-view-suite-3'), alt: 'Stone bathroom with a deep bathtub and a double sink' },
      { image: photo('sea-view-suite-4'), alt: 'View of the coast and the mountain from the suite window' },
    ],
  },
  {
    ...base('sea-balcony'),
    short: 'A bright double with its own balcony looking over the sea.',
    intro: 'A bright double on the first floor with a balcony over the garden and the sea beyond it.',
    description: [
      'Four of our rooms are Sea Balcony Rooms. Each has a balcony with two chairs and a small table, just right for the first coffee of the day or a glass of wine before dinner.',
      'Inside: a queen bed with linen sheets, blue Cretan textiles, a desk by the window and a white tiled bathroom with a rain shower. Quiet, simple and full of light.',
    ],
    size: 28,
    guests: 'up to 2',
    bed: 'Queen bed',
    view: 'Sea view, balcony',
    floor: '1st floor',
    amenities: [{ icon: 'waves', label: 'Balcony with sea view' }, { icon: 'tv', label: 'Smart TV' }, ...common],
    goodFor: 'Couples, friends',
    notes: ['Two of the four rooms have twin beds, write it in the comment', 'Not suitable for an extra bed'],
    cover: photo('sea-balcony'),
    coverAlt: 'Sea Balcony Room: bed facing a glass door with the blue sea and palm leaves behind it',
    gallery: [
      { image: photo('sea-balcony-2'), alt: 'Balcony door open to the calm sea' },
      { image: photo('sea-balcony-3'), alt: 'Balcony with a breakfast table above the sea' },
      { image: photo('sea-balcony-4'), alt: 'White bathroom with towels' },
    ],
  },
  {
    ...base('pool-studio'),
    short: 'A studio on the ground floor with a terrace that opens to the pool.',
    intro: 'Ground floor studios where the terrace steps straight onto the pool deck. Morning swim before anyone else is awake.',
    description: [
      'The two Pool Terrace Studios open onto the pool. You have your own terrace with two sunbeds and a shade umbrella, so you can go from bed to water in ten steps.',
      'Inside there is a king bed, a sofa bed for a third guest, a small kitchenette with a fridge, kettle and two hobs for simple breakfasts or a late snack, and a walk-in shower.',
    ],
    size: 32,
    guests: 'up to 3',
    bed: 'King bed + sofa bed',
    view: 'Pool and garden, private terrace',
    floor: 'Ground floor',
    amenities: [{ icon: 'umbrella', label: 'Terrace on the pool' }, { icon: 'utensils', label: 'Kitchenette' }, { icon: 'tv', label: 'Smart TV' }, ...common],
    goodFor: 'Couples, friends, swimmers',
    notes: ['The pool is open 8:00–20:00, the terrace is yours all day', 'Step-free, good if stairs are hard'],
    cover: photo('pool-studio'),
    coverAlt: 'Pool Terrace Studio: sunbeds on a terrace by the turquoise pool and palm leaves',
    gallery: [
      { image: photo('pool-studio-2'), alt: 'Bed with white linen and blue pillows' },
      { image: photo('pool-studio-3'), alt: 'Window with a view of the sea, the hills and the trees' },
      { image: photo('pool-studio-4'), alt: 'Two white bathrobes on hooks in the bathroom' },
    ],
  },
  {
    ...base('family'),
    short: 'Two sleeping spaces, a garden patio and room for the beach toys.',
    intro: 'A big room for two adults and two children, with a garden patio, a sliding door between the beds and space for everything you bring to the beach.',
    description: [
      'The Family Room has a queen bed for the parents and two single beds behind a sliding wooden door, so the children can sleep while you read on the patio.',
      'The patio opens to the garden and the lemon trees, 20 steps from the pool. We add a baby cot, a bath seat and a high chair for free, and there are beach toys at reception to borrow.',
    ],
    size: 38,
    guests: '2 adults + 2 kids',
    bed: 'Queen bed + 2 single beds',
    view: 'Garden patio',
    floor: 'Ground floor',
    amenities: [{ icon: 'baby', label: 'Cot & high chair' }, { icon: 'trees', label: 'Garden patio' }, { icon: 'tv', label: 'Smart TV' }, ...common],
    goodFor: 'Families with kids',
    notes: ['Children under 6 stay free, breakfast included', 'Pool fence and a shallow end for small swimmers'],
    cover: photo('family'),
    coverAlt: 'Family Room: two beds, colourful rug and an open window to the garden',
    gallery: [
      { image: photo('family-2'), alt: 'A child waking up in a big white bed by the window' },
      { image: photo('family-3'), alt: 'Bedroom with blue curtains and a small sitting corner' },
      { image: photo('family-4'), alt: 'Bathroom with a bathtub and a shower' },
    ],
  },
  {
    ...base('garden-double'),
    short: 'Our cosiest room, with a patio under the lemon trees.',
    intro: 'Cosy rooms on the ground floor with a small patio under the lemon trees. Our best price, the same breakfast and the same beach.',
    description: [
      'The Garden Doubles are the oldest rooms of the house, from the first six rooms of 1987. Thick stone walls keep them cool on hot days, and the patio is shaded by the lemon trees.',
      'A double bed (or twin beds on request), a wooden wardrobe, a reading lamp and a bathroom with a walk-in shower. The sea is 60 m away, you just do not see it from the bed.',
    ],
    size: 24,
    guests: 'up to 2',
    bed: 'Double or twin beds',
    view: 'Lemon garden, patio',
    floor: 'Ground floor',
    amenities: [{ icon: 'trees', label: 'Patio in the garden' }, ...common],
    goodFor: 'Couples, solo travellers',
    notes: ['No sea view from the room', 'Twin beds on request, write it in the comment'],
    cover: photo('garden-double'),
    coverAlt: 'Garden Double: bed with white linen, a wooden headboard and a lantern on the wall',
    gallery: [
      { image: photo('garden-double-2'), alt: 'Tall window full of green garden leaves' },
      { image: photo('garden-double-3'), alt: 'Bright bathroom with a walk-in shower' },
      { image: photo('garden-double-4'), alt: 'Ripe lemons on the tree in front of the patio' },
    ],
  },
];

export const roomById = (id: string) => rooms.find((r) => r.id === id);

/** Lowest "from" price of a room */
export const fromPrice = (r: RoomPrice) => Math.min(...Object.values(r.prices));
