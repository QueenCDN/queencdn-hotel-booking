/**
 * Dates and guests for the booking bar and the booking form (runs on the client too).
 */
import { monthSeason, roomPrices, stayTotal, type RoomPrice } from '../data/prices';

export const guestOptions = [
  { value: '1-0', label: '1 adult', adults: 1, kids: 0 },
  { value: '2-0', label: '2 adults', adults: 2, kids: 0 },
  { value: '2-1', label: '2 adults, 1 child', adults: 2, kids: 1 },
  { value: '2-2', label: '2 adults, 2 children', adults: 2, kids: 2 },
  { value: '3-0', label: '3 adults', adults: 3, kids: 0 },
];
export const defaultGuests = '2-0';

export const guestsCount = (value: string) => {
  const g = guestOptions.find((o) => o.value === value) ?? guestOptions[1];
  return g.adults + g.kids;
};

/** yyyy-mm-dd in local time */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parseIso = (s: string | null) => {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
};
export const addDays = (d: Date, n: number) => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
};
export const nightsBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86400000);

/** "Sat, 14 Jun" */
export const prettyDate = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

const isOpen = (d: Date) => monthSeason[d.getMonth()] !== null;

/** A sensible default stay: a Saturday at least 3 weeks ahead, in the open season, 5 nights */
export function defaultStay(today = new Date()) {
  let d = addDays(new Date(today.getFullYear(), today.getMonth(), today.getDate()), 21);
  d = addDays(d, (6 - d.getDay() + 7) % 7);
  while (!isOpen(d) || !isOpen(addDays(d, 5))) d = addDays(d, 7);
  return { checkIn: d, checkOut: addDays(d, 5) };
}

/** First and last open day of the season that contains (or follows) a date: for the date pickers */
export const seasonBounds = (year: number) => ({ min: new Date(year, 3, 1), max: new Date(year, 9, 31) });

/** Cheapest room that fits the guests, with the total for the stay */
export function cheapestStay(checkIn: Date, checkOut: Date, guests: number) {
  const fit = roomPrices.filter((r) => r.maxGuests >= guests);
  let best: { room: RoomPrice; final: number; total: number; nights: number; closed: boolean } | null = null;
  for (const room of fit) {
    const t = stayTotal(room, checkIn, checkOut);
    if (!best || t.final < best.final) best = { room, ...t };
  }
  return best;
}
