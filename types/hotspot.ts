export interface Hotspot {
  id: string;
  title: string;
  sanskritTerm?: string;
  description: string;
  significance: string;
  position: {
    x: number;
    y: number;
    z?: number;
  };
  cameraTarget?: {
    x: number;
    y: number;
    z: number;
  };
}
