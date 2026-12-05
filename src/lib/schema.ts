/**
 * schema.org (JSON-LD) builders.
 * Business data comes from src/config/site.ts.
 * Test the output: https://validator.schema.org and Google Rich Results Test.
 */
import { site } from '../config/site';
import { absUrl } from './url';

/** Main amenities for the Hotel schema */
const hotelAmenities = ['Outdoor pool', 'Free breakfast', 'Free Wi-Fi', 'Free parking', 'Air conditioning', 'Beach sunbeds', 'Airport transfer'];

type Json = Record<string, unknown>;

const sameAs = () => Object.values(site.social).filter(Boolean);

/** Main business entity. Type is set in site.business.type (Dentist, Restaurant, Hotel...) */
export function businessSchema(): Json {
  const b = site.business;
  const schema: Json = {
    '@context': 'https://schema.org',
    '@type': b.type,
    '@id': `${site.url}/#business`,
    name: site.name,
    legalName: b.legalName,
    url: absUrl('/'),
    image: absUrl(site.ogImage),
    logo: absUrl('/favicon.svg'),
    description: site.description,
    telephone: b.phone,
    email: b.email,
    sameAs: sameAs(),
  };

  if (b.type !== 'Organization') {
    Object.assign(schema, {
      priceRange: b.priceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address.street,
        addressLocality: b.address.city,
        addressRegion: b.address.region,
        postalCode: b.address.postalCode,
        addressCountry: b.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: b.geo.lat,
        longitude: b.geo.lng,
      },
      knowsLanguage: b.languages,
      checkinTime: b.checkIn,
      checkoutTime: b.checkOut,
      numberOfRooms: b.rooms,
      petsAllowed: false,
      amenityFeature: hotelAmenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    });
  }

  return schema;
}

/** WebSite entity, added on every page */
export function websiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: absUrl('/'),
    inLanguage: site.lang,
    publisher: { '@id': `${site.url}/#business` },
  };
}

/** Breadcrumbs (Home is added automatically): [{ name: 'Services', path: '/services' }] */
export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

/** FAQ block: [{ question: '...', answer: '...' }] */
export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** A single service or product with a price */
export function serviceSchema(service: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: { '@id': `${site.url}/#business` },
    ...(service.price !== undefined && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: service.currency ?? 'EUR',
      },
    }),
  };
}

/** A room type: HotelRoom with an Offer "from" price per night. `image` is a built asset src (already includes the base). */
export function hotelRoomSchema(r: {
  name: string;
  description: string;
  path: string;
  image: string;
  size: number;
  guests: number;
  bed: string;
  priceFrom: number;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: r.name,
    description: r.description,
    url: absUrl(r.path),
    image: site.origin + r.image,
    bed: { '@type': 'BedDetails', typeOfBed: r.bed, numberOfBeds: 1 },
    occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests },
    floorSize: { '@type': 'QuantitativeValue', value: r.size, unitCode: 'MTK' },
    containedInPlace: { '@id': `${site.url}/#business` },
    offers: {
      '@type': 'Offer',
      price: r.priceFrom,
      priceCurrency: 'EUR',
      unitText: 'per night',
      availability: 'https://schema.org/InStock',
    },
  };
}

/** A list of pages (ItemList) */
export function itemListSchema(items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: absUrl(item.path) })),
  };
}
