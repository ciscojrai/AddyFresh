export interface GeoLabelItem {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'country' | 'city' | 'district' | 'street';
  minDistanceM: number;
  maxDistanceM: number;
  fontSize: number;
  color: string;
  outlineColor: string;
  outlineWidth: number;
  elevationM?: number;
}

// 1. Countries (Visible at extreme orbital altitudes)
export const WORLD_COUNTRIES: GeoLabelItem[] = [
  { id: 'c-us', name: 'UNITED STATES', lat: 39.8283, lng: -98.5795, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-jp', name: 'JAPAN', lat: 36.2048, lng: 138.2529, type: 'country', minDistanceM: 2000000, maxDistanceM: 22000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-fr', name: 'FRANCE', lat: 46.2276, lng: 2.2137, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-de', name: 'GERMANY', lat: 51.1657, lng: 10.4515, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-gb', name: 'UNITED KINGDOM', lat: 55.3781, lng: -3.4360, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-br', name: 'BRAZIL', lat: -14.2350, lng: -51.9253, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-ca', name: 'CANADA', lat: 56.1304, lng: -106.3468, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-mx', name: 'MEXICO', lat: 23.6345, lng: -102.5528, type: 'country', minDistanceM: 2000000, maxDistanceM: 22000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-es', name: 'SPAIN', lat: 40.4637, lng: -3.7492, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-it', name: 'ITALY', lat: 41.8719, lng: 12.5674, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 15, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-au', name: 'AUSTRALIA', lat: -25.2744, lng: 133.7751, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-kr', name: 'SOUTH KOREA', lat: 35.9078, lng: 127.7669, type: 'country', minDistanceM: 1800000, maxDistanceM: 20000000, fontSize: 14, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-cn', name: 'CHINA', lat: 35.8617, lng: 104.1954, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
  { id: 'c-in', name: 'INDIA', lat: 20.5937, lng: 78.9629, type: 'country', minDistanceM: 2500000, maxDistanceM: 25000000, fontSize: 16, color: '#f8fafc', outlineColor: '#020617', outlineWidth: 3.5 },
];

// 2. Major World Cities (Visible from continental to regional zoom)
export const MAJOR_CITIES: GeoLabelItem[] = [
  { id: 'city-tokyo', name: 'Tokyo', lat: 35.6762, lng: 139.6503, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-paris', name: 'Paris', lat: 48.8566, lng: 2.3522, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-ny', name: 'New York', lat: 40.7128, lng: -74.0060, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-london', name: 'London', lat: 51.5074, lng: -0.1278, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-berlin', name: 'Berlin', lat: 52.5200, lng: 13.4050, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-rio', name: 'Rio de Janeiro', lat: -22.9068, lng: -43.1729, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-austin', name: 'Austin', lat: 30.2672, lng: -97.7431, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-la', name: 'Los Angeles', lat: 34.0522, lng: -118.2437, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-sf', name: 'San Francisco', lat: 37.7749, lng: -122.4194, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-chicago', name: 'Chicago', lat: 41.8781, lng: -87.6298, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-toronto', name: 'Toronto', lat: 43.6532, lng: -79.3832, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-madrid', name: 'Madrid', lat: 40.4168, lng: -3.7038, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-rome', name: 'Rome', lat: 41.9028, lng: 12.4964, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-seoul', name: 'Seoul', lat: 37.5665, lng: 126.9780, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-sydney', name: 'Sydney', lat: -33.8688, lng: 151.2093, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'city-singapore', name: 'Singapore', lat: 1.3521, lng: 103.8198, type: 'city', minDistanceM: 25000, maxDistanceM: 7000000, fontSize: 13, color: '#38bdf8', outlineColor: '#020617', outlineWidth: 3.0 },
];

// 3. Districts and Neighborhoods (Visible when approaching metropolitan level)
export const DISTRICT_LABELS: GeoLabelItem[] = [
  // Tokyo Districts
  { id: 'dist-shibuya', name: 'Shibuya', lat: 35.6580, lng: 139.7016, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-roppongi', name: 'Roppongi', lat: 35.6628, lng: 139.7314, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-shinjuku', name: 'Shinjuku', lat: 35.6938, lng: 139.7034, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-harajuku', name: 'Harajuku', lat: 35.6702, lng: 139.7027, type: 'district', minDistanceM: 1000, maxDistanceM: 70000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-ginza', name: 'Ginza', lat: 35.6719, lng: 139.7649, type: 'district', minDistanceM: 1000, maxDistanceM: 80000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-akihabara', name: 'Akihabara', lat: 35.6983, lng: 139.7731, type: 'district', minDistanceM: 1000, maxDistanceM: 80000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },

  // Paris Districts
  { id: 'dist-marais', name: 'Le Marais', lat: 48.8566, lng: 2.3522, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-bercy', name: 'Bercy', lat: 48.8388, lng: 2.3786, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-montmartre', name: 'Montmartre', lat: 48.8867, lng: 2.3431, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-latin', name: 'Quartier Latin', lat: 48.8503, lng: 2.3436, type: 'district', minDistanceM: 1000, maxDistanceM: 75000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-bastille', name: 'Bastille', lat: 48.8531, lng: 2.3691, type: 'district', minDistanceM: 1000, maxDistanceM: 75000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },

  // Berlin Districts
  { id: 'dist-mitte', name: 'Mitte', lat: 52.5200, lng: 13.4050, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-kreuzberg', name: 'Kreuzberg', lat: 52.4986, lng: 13.3918, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-fhain', name: 'Friedrichshain', lat: 52.5158, lng: 13.4540, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },

  // New York Districts
  { id: 'dist-williamsburg', name: 'Williamsburg', lat: 40.7081, lng: -73.9571, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-bushwick', name: 'Bushwick', lat: 40.6944, lng: -73.9213, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-manhattan', name: 'Manhattan', lat: 40.7831, lng: -73.9712, type: 'district', minDistanceM: 1000, maxDistanceM: 95000, fontSize: 14, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 3.0 },
  { id: 'dist-soho', name: 'SoHo', lat: 40.7233, lng: -74.0030, type: 'district', minDistanceM: 1000, maxDistanceM: 75000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },

  // London Districts
  { id: 'dist-canadawater', name: 'Canada Water', lat: 51.4988, lng: -0.0465, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-shoreditch', name: 'Shoreditch', lat: 51.5285, lng: -0.0847, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-soho-ldn', name: 'Soho', lat: 51.5136, lng: -0.1365, type: 'district', minDistanceM: 1000, maxDistanceM: 80000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },

  // Rio de Janeiro Districts
  { id: 'dist-ipanema', name: 'Ipanema', lat: -22.9868, lng: -43.2038, type: 'district', minDistanceM: 1000, maxDistanceM: 90000, fontSize: 13, color: '#22d3ee', outlineColor: '#020617', outlineWidth: 2.8 },
  { id: 'dist-copacabana', name: 'Copacabana', lat: -22.9698, lng: -43.1868, type: 'district', minDistanceM: 1000, maxDistanceM: 85000, fontSize: 12, color: '#67e8f9', outlineColor: '#020617', outlineWidth: 2.8 },
];

// 4. Street Names and Avenues (Visible when zoomed in close < 3000m)
export const STREET_LABELS: GeoLabelItem[] = [
  // Tokyo / Shibuya streets
  { id: 'st-shibuya-center', name: 'Shibuya Center-Gai', lat: 35.6596, lng: 139.7001, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-inokashira', name: 'Inokashira-dori', lat: 35.6608, lng: 139.6991, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-meiji', name: 'Meiji-dori', lat: 35.6588, lng: 139.7032, type: 'street', minDistanceM: 0, maxDistanceM: 3500, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-dogenzaka', name: 'Dogenzaka', lat: 35.6575, lng: 139.6978, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-bunkamura', name: 'Bunkamura-dori', lat: 35.6592, lng: 139.6982, type: 'street', minDistanceM: 0, maxDistanceM: 2800, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-jinnan', name: 'Jinnan 1-Chome', lat: 35.6625, lng: 139.7012, type: 'street', minDistanceM: 0, maxDistanceM: 2800, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },

  // Paris / Le Marais & Bercy streets
  { id: 'st-rivoli', name: 'Rue de Rivoli', lat: 48.8558, lng: 2.3551, type: 'street', minDistanceM: 0, maxDistanceM: 3500, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-francs-bourgeois', name: 'Rue des Francs-Bourgeois', lat: 48.8576, lng: 2.3615, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-bercy-blvd', name: 'Boulevard de Bercy', lat: 48.8388, lng: 2.3786, type: 'street', minDistanceM: 0, maxDistanceM: 3500, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-bercy-quai', name: 'Quai de Bercy', lat: 48.8355, lng: 2.3798, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-saint-antoine', name: 'Rue Saint-Antoine', lat: 48.8542, lng: 2.3640, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },

  // New York / Brooklyn streets
  { id: 'st-stewart', name: 'Stewart Ave', lat: 40.7107, lng: -73.9264, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-meserole', name: 'Meserole St', lat: 40.7101, lng: -73.9312, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-johnson', name: 'Johnson Ave', lat: 40.7078, lng: -73.9288, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-morgan', name: 'Morgan Ave', lat: 40.7125, lng: -73.9328, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-flushing', name: 'Flushing Ave', lat: 40.7042, lng: -73.9355, type: 'street', minDistanceM: 0, maxDistanceM: 3500, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },

  // London / Canada Water streets
  { id: 'st-surreyquays', name: 'Surrey Quays Rd', lat: 51.4988, lng: -0.0465, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-lowerrd', name: 'Lower Rd', lat: 51.4972, lng: -0.0498, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-quebecway', name: 'Quebec Way', lat: 51.5005, lng: -0.0435, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },

  // Berlin / Mitte streets
  { id: 'st-kopenicker', name: 'Köpenicker Str.', lat: 52.5098, lng: 13.4215, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-heinrichheine', name: 'Heinrich-Heine-Str.', lat: 52.5118, lng: 13.4150, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-holzmarkt', name: 'Holzmarktstr.', lat: 52.5145, lng: 13.4258, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },

  // Rio / Ipanema streets
  { id: 'st-vieirasouto', name: 'Av. Vieira Souto', lat: -22.9868, lng: -43.2038, type: 'street', minDistanceM: 0, maxDistanceM: 3500, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-viscondepiraja', name: 'Rua Visconde de Pirajá', lat: -22.9845, lng: -43.2045, type: 'street', minDistanceM: 0, maxDistanceM: 3200, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
  { id: 'st-prudentemorais', name: 'Rua Prudente de Morais', lat: -22.9858, lng: -43.2040, type: 'street', minDistanceM: 0, maxDistanceM: 3000, fontSize: 11, color: '#ffffff', outlineColor: '#0f172a', outlineWidth: 2.5, elevationM: 8 },
];

export const ALL_GEO_LABELS: GeoLabelItem[] = [
  ...WORLD_COUNTRIES,
  ...MAJOR_CITIES,
  ...DISTRICT_LABELS,
  ...STREET_LABELS,
];
