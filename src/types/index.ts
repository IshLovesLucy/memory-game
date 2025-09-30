// API response types
export interface GameAnimalImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: unknown[];
}

// Game types
export interface GameCard {
  id: string;
  imageData: GameAnimalImage;
  isFlipped: boolean;
  isMatched: boolean;
  pairId: string;
}

export interface GameState {
  cards: GameCard[];
  flippedCards: GameCard[];
  matchedPairs: number;
  turns: number;
  isGameWon: boolean;
  isLoading: boolean;
  error: string | null;
}

// Component prop types
export interface CardProps {
  card: GameCard;
  onCardClick: (card: GameCard) => void;
  disabled?: boolean;
}

export interface AspectRatioBoxProps {
  children: React.ReactNode;
  ratio?: number;
  className?: string;
}
