/** A marker on the Leaflet map */
export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  /** Text inside the pill */
  label: string;
  /** Popup HTML */
  popup?: string;
  kind?: 'hotel' | 'place';
}
