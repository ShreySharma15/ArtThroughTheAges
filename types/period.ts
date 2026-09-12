export interface Period {
  id: string;
  order: number;
  name: string;
  sanskritOrHindiName?: string;
  era: string;
  startYear: number; // Negative for BCE
  endYear: number;
  duration: string;
  tagline: string;
  summary: string;
  historicalContext: string;
  artisticHallmarks: string[];
  keyDynasties: string[];
  primaryArtifactId: string;
  themeColor: string;
  accentColor: string;
}
