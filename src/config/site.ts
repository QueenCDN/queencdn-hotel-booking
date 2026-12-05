/**
 * Site configuration — brand, URL, SEO defaults, business info, socials.
 * The site lives on GitHub Pages under a sub-path, so every internal link goes through url() from src/lib/url.ts.
 */

export type BusinessType = 'Organization' | 'LocalBusiness' | 'Hotel';

export const site = {
  name: 'Azure Bay',
  /** Host of the production site (no trailing slash) */
  origin: 'https://queencdn.github.io',
  /** Sub-path on GitHub Pages (no trailing slash). Must match `base` in astro.config.mjs */
  base: '/queencdn-hotel-booking',
  get url() {
    return this.origin + this.base;
  },
  titleTemplate: '%s · Azure Bay Boutique Hotel, Crete',
  defaultTitle: 'Azure Bay — Boutique Hotel by the Sea in Agia Marina, Crete',
  description:
    'A family boutique hotel of twelve rooms 60 m from the beach in Agia Marina, Chania. Sea-view rooms, pool, breakfast till 11 and −10% when you book direct.',
  lang: 'en',
  locale: 'en_US',
  ogImage: '/og-default.png',
  themeColor: '#173A2E',
  /** Paths (without base) that get noindex and are excluded from the sitemap */
  noindexPaths: ['/404'],

  business: {
    type: 'Hotel' as BusinessType,
    legalName: 'Azure Bay Hotel IKE',
    phone: '+30 28210 6 84 20',
    phoneHref: '+302821068420',
    whatsapp: '+30 694 812 0420',
    email: 'stay@azurebay.gr',
    priceRange: '€€',
    licence: 'MHTE 1042K012A0081',
    since: 1987,
    rooms: 12,
    season: 'April to October',
    seasonShort: 'Apr–Oct',
    checkIn: '15:00',
    checkOut: '11:00',
    lateCheckOut: '14:00',
    address: {
      street: 'Agia Marina Beach Road 112',
      city: 'Agia Marina, Chania',
      region: 'Crete',
      postalCode: '73014',
      country: 'GR',
    },
    geo: { lat: 35.5196, lng: 23.9246 },
    receptionText: 'Reception 8:00–23:00, phone 24/7 in season',
    languages: ['English', 'Greek', 'German', 'Italian', 'French'],
    languagesShort: 'EN · EL · DE · IT · FR',
  },

  social: {
    instagram: 'https://www.instagram.com/azurebay.crete',
    whatsapp: 'https://wa.me/306948120420',
    facebook: 'https://www.facebook.com/azurebay.crete',
  },
};

export type Site = typeof site;
