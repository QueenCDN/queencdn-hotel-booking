/**
 * Seasons and nightly prices. No images here: the booking scripts import this file on the client.
 * Prices are per room per night, breakfast included, in EUR.
 */

export type Season = 'low' | 'mid' | 'high';

export interface RoomPrice {
  id: string;
  name: string;
  number: string;
  maxGuests: number;
  /** "from" price per night for each season */
  prices: Record<Season, number>;
}

export const roomPrices: RoomPrice[] = [
  { id: 'garden-double', name: 'Garden Double', number: '03', maxGuests: 2, prices: { low: 95, mid: 140, high: 175 } },
  { id: 'sea-balcony', name: 'Sea Balcony Room', number: '05', maxGuests: 2, prices: { low: 135, mid: 175, high: 225 } },
  { id: 'pool-studio', name: 'Pool Terrace Studio', number: '11', maxGuests: 3, prices: { low: 150, mid: 195, high: 250 } },
  { id: 'family', name: 'Family Room', number: '08', maxGuests: 4, prices: { low: 160, mid: 210, high: 265 } },
  { id: 'sea-view-suite', name: 'Sea View Suite', number: '01', maxGuests: 3, prices: { low: 190, mid: 245, high: 310 } },
];

export const seasons: { id: Season; name: string; months: string; text: string }[] = [
  { id: 'low', name: 'Low season', months: 'April, May, October', text: 'Quiet beach, sea 18–23°, best for walking and day trips' },
  { id: 'mid', name: 'Mid season', months: 'June, September', text: 'Warm sea, fewer people, our favourite time' },
  { id: 'high', name: 'High season', months: 'July, August', text: 'Hot days, the warmest sea, book early' },
];

/** Month → season. 0 = January. null = hotel closed. */
export const monthSeason: (Season | null)[] = [null, null, null, 'low', 'low', 'mid', 'high', 'high', 'mid', 'low', null, null];

/** Twelve months for the seasons strip: Garden Double price "from" and sea temperature */
export const months = [
  { m: 'Jan', price: null, sea: null },
  { m: 'Feb', price: null, sea: null },
  { m: 'Mar', price: null, sea: null },
  { m: 'Apr', price: 95, sea: 18 },
  { m: 'May', price: 110, sea: 20 },
  { m: 'Jun', price: 140, sea: 23 },
  { m: 'Jul', price: 175, sea: 25 },
  { m: 'Aug', price: 185, sea: 26 },
  { m: 'Sep', price: 145, sea: 25 },
  { m: 'Oct', price: 105, sea: 23 },
  { m: 'Nov', price: null, sea: null },
  { m: 'Dec', price: null, sea: null },
] as const;

/** Book direct: −10% off the nightly rate */
export const directDiscount = 0.1;

/** Price of one night for a room on a date (null if the hotel is closed) */
export const nightPrice = (room: RoomPrice, date: Date) => {
  const s = monthSeason[date.getMonth()];
  return s ? room.prices[s] : null;
};

/** Total for a stay: every night priced by its own season, then −10% direct */
export function stayTotal(room: RoomPrice, checkIn: Date, checkOut: Date) {
  let total = 0;
  let nights = 0;
  let closed = false;
  const d = new Date(checkIn);
  while (d < checkOut) {
    const p = nightPrice(room, d);
    if (p === null) closed = true;
    else total += p;
    nights++;
    d.setDate(d.getDate() + 1);
  }
  const discount = Math.round(total * directDiscount);
  return { nights, total, discount, final: total - discount, closed };
}

export const euro = (n: number) => `€${n.toLocaleString('en-US')}`;
