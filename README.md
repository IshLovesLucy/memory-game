# React Memory Matching Game

A modern React/TypeScript memory matching game.  
This application demonstrates clean architecture, performance optimization, accessibility practices, and professional development workflows.

## 🚀 Getting Started

```bash
# Install
unzip memory-game.zip
cd memory-game

# Install dependencies
npm install

# Start development
npm run dev
```

**Available Scripts:** `dev` | `start` | `lint` | `test` | `format`

---

## ✨ Features

**Core Game Mechanics:**

- Card matching logic with two-card flip limit
- Real-time turns counter
- Victory detection with "🎉 YOU WON!" message
- "New Game" reset functionality

**Technical Implementation:**

- SWR data fetching with intelligent caching
- Responsive 4-column CSS Grid layout
- Comprehensive Jest testing suite (Game, GameHeader, ErrorBoundary)
- Error boundaries with custom fallback UI
- Cat API integration (Dog API ready via constants)

---

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # Feature-based components with CSS Modules
│   ├── Game/            # Main game logic and state management
│   ├── GameHeader/      # Turns counter, victory message, reset button
│   ├── Card/            # Individual cards
│   ├── ErrorBoundary/   # Custom error handling with fallback UI
│   └── AspectRatioBox/  # Responsive image container
├── hooks/useGameData.ts # SWR hook: fetches from Cat/Dog API with error handling
├── types/index.ts       # Interfaces for cards, state, and component props
├── constants/index.ts   # API_BASE_URL and ANIMAL_IMAGES_LIMIT (8 images)
├── utils/index.ts       # Fisher-Yates shuffle algorithm implementation
└── assets/css/global.css # Global design tokens and responsive variables
```

### Key Interfaces

```typescript
interface GameCard {
  id: string;
  imageData: GameAnimalImage;
  isFlipped: boolean;
  isMatched: boolean;
  pairId: string;
}

interface GameState {
  cards: GameCard[];
  flippedCards: GameCard[];
  matchedPairs: number;
  turns: number;
  isGameWon: boolean;
  isLoading: boolean;
  error: string | null;
}
```

---

## 🎨 Design & Assets

- **CSS Modules + Design Tokens:** Component-scoped styling with centralized brand colors
- **Image Optimization:** Next.js Image component with WebP/AVIF support

```
public/
├── imgs/
│   ├── icon-logo-white-optimized.svg    # Placeholder logo
│   └── img-something-went-wrong.webp    # Error boundary fallback
└── favicon.ico                          # Standard favicon
```

---

## 🏛️ Technical Decisions

- **SWR Data Fetching:** Intelligent caching, background revalidation, and error handling
- **CSS Modules Migration:** Refactored from styled-components → CSS Modules for performance and TypeScript safety
- **Shuffle Algorithm:** Removed Lodash dependency, implemented Fisher-Yates for O(n) performance
- **Component Architecture:** Feature-based with co-located styles and tests (`.tsx`, `.module.css`, `.spec.tsx`)
- **TypeScript Strict Mode:** Interfaces for all state and props
- **Testing:** Jest + React Testing Library with `jsdom` environment
- **CI/CD:** ESLint + Prettier enforced in pipeline

---

## ⚡ Performance Optimizations

- SWR caching and deduplication
- Next.js `<Image />` with responsive sizes & lazy loading
- Fisher-Yates shuffle algorithm (no external deps)
- CSS Modules with automatic scoping/purging
- Error boundaries for graceful degradation

---

## 🔧 Configuration

**API Configuration:** Switch between Cat and Dog APIs in `src/constants/index.ts`

```typescript
export const API_BASE_URL = 'https://api.thecatapi.com/';
// export const API_BASE_URL = 'https://api.thedogapi.com/';
export const ANIMAL_IMAGES_LIMIT = 8;
```

**SWR Configuration:**

```typescript
{ revalidateOnFocus: false, revalidateOnReconnect: false }
```

---

## 🚀 Production Deployment

- Strict ESLint rules (`no-console: error`)
- TypeScript compilation with Next.js optimizations
- Production build via `npm run build` with code splitting & tree-shaking

---

## 🔮 Future Enhancements

- Accessibility: ARIA labels, keyboard navigation
- Animations: Framer Motion flip transitions
- Game statistics persistence (localStorage/server)
- Multiplayer support
- PWA/offline mode

---

## 🎯 Assessment Deliverables

- Fully functional memory game with all core mechanics
- Responsive, accessible UI
- Clean React/TypeScript architecture with CSS Modules
- Performance-focused implementation
- Comprehensive test suite with Jest/RTL

---

## 💡 Closing Note

This project reflects my approach to senior frontend engineering: balancing **clarity, performance, scalibility, and maintainability** while ensuring an engaging, responsive, and accessible user experience.

🎉 Built with React, TypeScript, Next.js, SWR, CSS Modules, and Jest. 🚀
