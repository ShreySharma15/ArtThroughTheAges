export interface MapBounds {
  north: number;
  south: number;
  west: number;
  east: number;
}

// Exact geographic bounds for the Equirectangular (Plate Carrée) India map asset
export const INDIA_MAP_BOUNDS: MapBounds = {
  north: 37.5,
  south: 5.0,
  west: 67.0,
  east: 99.0,
};

/**
 * Transforms real latitude & longitude into normalized percentages (0-100%)
 * for responsive pin placement over the equirectangular map asset.
 */
export function projectCoordinates(
  lat: number,
  lng: number,
  bounds: MapBounds = INDIA_MAP_BOUNDS
): { x: number; y: number } {
  const x = ((lng - bounds.west) / (bounds.east - bounds.west)) * 100;
  const y = ((bounds.north - lat) / (bounds.north - bounds.south)) * 100;
  return {
    x: Number(Math.max(0, Math.min(100, x)).toFixed(2)),
    y: Number(Math.max(0, Math.min(100, y)).toFixed(2)),
  };
}

export interface ArchaeologicalLocation {
  id: string;
  name: string;
  stateOrRegion: string;
  historicalPeriod: string;
  era: string;
  riverBasin: string;
  significance: string;
  coordinates: {
    lat: number;
    lng: number;
    svgX: number; // calculated normalized % on map (0-100)
    svgY: number; // calculated normalized % on map (0-100)
  };
  artifactId: string;
  artifactName: string;
  excavationOrHeritageNotes: string;
}

const rawLocations = [
  {
    id: "mohenjo-daro",
    name: "Mohenjo-daro",
    stateOrRegion: "Sindh (Indus River Valley, Pakistan)",
    historicalPeriod: "Indus Valley Civilization",
    era: "c. 2500 – 1900 BCE",
    riverBasin: "Indus (Sindhu) River",
    significance: "Largest metropolis of the ancient Bronze Age world, featuring the Great Bath, granaries, and street grids.",
    lat: 27.33,
    lng: 68.14,
    artifactId: "dancing-girl",
    artifactName: "Dancing Girl",
    excavationOrHeritageNotes: "Excavated in 1926 by Ernest J. H. Mackay. Designated a UNESCO World Heritage site in 1980.",
  },
  {
    id: "agra",
    name: "Agra & Fatehpur Sikri",
    stateOrRegion: "Uttar Pradesh (Yamuna River Basin)",
    historicalPeriod: "Mughal Empire",
    era: "c. 1526 – 1707 CE",
    riverBasin: "Yamuna River",
    significance: "Imperial Mughal capital hosting the royal painting ateliers (Karkhanas), Taj Mahal, and Agra Fort.",
    lat: 27.18,
    lng: 78.02,
    artifactId: "mughal-miniature",
    artifactName: "Jahangir's Dream (Miniature)",
    excavationOrHeritageNotes: "Center of imperial workshops where master painters Abu'l Hasan, Bishandas, and Mansur created illuminated royal folios.",
  },
  {
    id: "sarnath",
    name: "Sarnath & Varanasi",
    stateOrRegion: "Uttar Pradesh (Middle Gangetic Plain)",
    historicalPeriod: "Mauryan & Gupta Empires",
    era: "c. 250 BCE – 500 CE",
    riverBasin: "Ganga and Varuna Rivers",
    significance: "The holy Deer Park (Isipatana) where Buddha turned the Wheel of Law; epicenter of Ashokan pillar monuments and classical Gupta sculpture.",
    lat: 25.38,
    lng: 83.02,
    artifactId: "lion-capital",
    artifactName: "Lion Capital of Ashoka & Sarnath Buddha",
    excavationOrHeritageNotes: "Site of the original Ashokan Pillar erected c. 250 BCE and excavated in 1904–1905 by F. O. Oertel.",
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    stateOrRegion: "Madhya Pradesh (Bundelkhand)",
    historicalPeriod: "Chandela Dynasty (Early Medieval)",
    era: "c. 950 – 1050 CE",
    riverBasin: "Ken and Betwa Rivers",
    significance: "Monumental stone temple city with soaring sandstone Shikharas and thousands of masterly high-relief celestial sculptures.",
    lat: 24.85,
    lng: 79.92,
    artifactId: "khajuraho-sculpture",
    artifactName: "Khajuraho Vrikshika & Temple Sculptures",
    excavationOrHeritageNotes: "Rediscovered by British engineer T. S. Burt in 1838. UNESCO World Heritage Site since 1986.",
  },
  {
    id: "thanjavur",
    name: "Thanjavur & Chidambaram",
    stateOrRegion: "Tamil Nadu (Kaveri Delta)",
    historicalPeriod: "Imperial Chola Dynasty",
    era: "c. 850 – 1279 CE",
    riverBasin: "Kaveri (Cauvery) River Basin",
    significance: "Imperial capital of the Great Living Chola Temples and the supreme global center of Panchaloha lost-wax bronze casting.",
    lat: 10.79,
    lng: 79.14,
    artifactId: "chola-nataraja",
    artifactName: "Chola Bronze Nataraja",
    excavationOrHeritageNotes: "Home to the Brihadisvara Temple completed in 1010 CE by Rajaraja I; UNESCO World Heritage Site.",
  },
  {
    id: "travancore",
    name: "Travancore & Kilimanoor",
    stateOrRegion: "Kerala (Malabar Coast)",
    historicalPeriod: "Colonial & Early Modern Era",
    era: "c. 1850 – 1906 CE",
    riverBasin: "Karamana & Periyar Rivers",
    significance: "Birthplace of Raja Ravi Varma; site of the fusion of European oil realism with classical Sanskrit lore.",
    lat: 8.50,
    lng: 76.95,
    artifactId: "raja-ravi-varma",
    artifactName: "Shakuntala",
    excavationOrHeritageNotes: "Royal palace of Kilimanoor where Ravi Varma was trained before establishing the Lonavala press in 1894.",
  },
];

export const locations: ArchaeologicalLocation[] = rawLocations.map((loc) => {
  const projected = projectCoordinates(loc.lat, loc.lng);
  return {
    id: loc.id,
    name: loc.name,
    stateOrRegion: loc.stateOrRegion,
    historicalPeriod: loc.historicalPeriod,
    era: loc.era,
    riverBasin: loc.riverBasin,
    significance: loc.significance,
    coordinates: {
      lat: loc.lat,
      lng: loc.lng,
      svgX: projected.x,
      svgY: projected.y,
    },
    artifactId: loc.artifactId,
    artifactName: loc.artifactName,
    excavationOrHeritageNotes: loc.excavationOrHeritageNotes,
  };
});
