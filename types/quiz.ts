export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: number;
  periodId: string;
  periodName: string;
  era: string;
  question: string;
  options: QuizOption[];
  explanation: string;
  historicalContext: string;
  relatedArtifactSlug: string;
}

export interface QuizResultRating {
  title: string;
  subtitle: string;
  badge: string;
  minScore: number;
  maxScore: number;
  evaluation: string;
}
