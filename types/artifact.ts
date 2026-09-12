import { Hotspot } from "./hotspot";

export interface Artifact {
  id: string;
  slug: string;
  name: string;
  alternateName?: string;
  periodId: string;
  periodName: string;
  date: string;
  circaYear: number; // Negative for BCE, positive for CE
  location: string;
  currentLocation: string;
  accessionNumber: string;
  material: string;
  technique: string;
  dimensions: string;
  description: string;
  historicalContext: string;
  significance: string;
  symbolism: string;
  techniqueDetails: string;
  curatorNotes: string;
  image: string;
  highResolutionImage?: string;
  fallbackImage?: string;
  source?: {
    institution: string;
    title: string;
    artistOrCulture?: string;
    photographer?: string;
    url: string;
    license: string;
    attribution: string;
  };
  model?: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  hotspots?: Hotspot[];
  colorPalette?: {
    primary: string;
    accent: string;
  };
  comparisonPoints?: {
    purpose: string;
    patronage: string;
    aestheticStyle: string;
    metallurgyOrMedium: string;
  };
}
