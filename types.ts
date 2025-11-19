export interface Movie {
  id: string;
  title: string;
  year: string;
  director: string;
  tagline: string;
  overview: string;
  imageUrl: string;
  backdropUrl: string;
  rating: number;
  duration: string;
  boxOffice: string;
  genres: string[];
  cast: { name: string; role: string }[];
  techSpecs: {
    visualEffects: string;
    sound: string;
    aiConcept: string;
  };
}

export interface AIAnalysisData {
  analysis: string;
  loading: boolean;
  error: string | null;
}

export enum ViewState {
  GRID = 'GRID',
  DETAIL = 'DETAIL',
}