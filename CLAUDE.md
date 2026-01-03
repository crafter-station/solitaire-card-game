# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 solitaire card game with a retro 8-bit aesthetic. The game uses React 19, TypeScript, and Tailwind CSS v4 with shadcn/ui components.

## Development Commands

```bash
# Install dependencies (uses pnpm)
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## Architecture

### Game State Management

The core game state lives in [components/solitaire-game.tsx](components/solitaire-game.tsx) using React's `useState`. The `GameState` type defines:
- `stock`: Cards remaining in the deck
- `waste`: Cards drawn from stock (top card is waste[0])
- `foundations`: 4 piles for building up suits from A to K
- `tableau`: 7 columns for the main playing area

All game state updates are immutable - the component deep clones the state before modifications.

### Game Logic Separation

Core solitaire rules are isolated in [lib/game-logic.ts](lib/game-logic.ts):
- `initializeDeck()`: Creates and shuffles a 52-card deck
- `canMoveToTableau()`: Validates tableau moves (opposite color, descending rank)
- `canMoveToFoundation()`: Validates foundation moves (same suit, ascending rank)

Card type definitions live in [lib/types.ts](lib/types.ts).

### Drag and Drop System

The game uses native HTML5 drag and drop:
- Cards track drag state via `draggedCard` and `dragFromPile` in the main component
- [components/card-pile.tsx](components/card-pile.tsx) handles tableau column rendering with stacked cards (24px vertical offset)
- Cards are only draggable when `faceUp: true`
- Multiple cards can be moved together from tableau piles (all cards from the dragged card downward)

### Component Structure

- [components/game-card.tsx](components/game-card.tsx): Renders individual cards with suit symbols and rank display
- [components/card-pile.tsx](components/card-pile.tsx): Renders tableau columns with vertical stacking and drop zones
- [components/solitaire-game.tsx](components/solitaire-game.tsx): Main game component orchestrating all game logic and UI

### Styling Approach

Uses Tailwind CSS v4 with custom CSS variables for retro theming defined in [app/globals.css](app/globals.css). The color palette uses muted/desaturated colors for an 8-bit aesthetic:
- Primary colors: `#8b6f80` (mauve), `#6b8e99` (teal)
- Background: `#2a2a3e` (dark blue-purple)
- Foreground: `#a8d5ba` (mint green)

The project uses the "Press Start 2P" font (loaded via Google Fonts) for pixel-perfect retro text rendering with custom text-pixel classes.

## Path Aliases

TypeScript path aliases are configured in [tsconfig.json](tsconfig.json):
- `@/*` maps to the root directory
- Import using `@/components`, `@/lib`, `@/hooks`

## UI Components

The project uses shadcn/ui (New York style) with components in [components/ui/](components/ui/). Configuration in [components.json](components.json).

## Build Configuration

[next.config.mjs](next.config.mjs) has:
- `typescript.ignoreBuildErrors: true` - TypeScript errors don't block builds
- `images.unoptimized: true` - Images are not optimized by Next.js

## Key Implementation Details

1. **Card Movement**: When moving cards from tableau to tableau, the `moveCard()` function moves the selected card plus all cards on top of it. Foundation moves only accept single cards.

2. **Face-Up Logic**: After moving cards from a tableau pile, the top remaining card is automatically flipped face-up.

3. **Stock Recycling**: When the stock is empty, clicking it moves all waste cards back to stock (face-down, reversed order).

4. **Win Condition**: Game is won when all 4 foundations have 13 cards each (checked in useEffect).

5. **Move Validation**: Drop zones show reduced opacity (40%) when dragged card cannot be legally placed there.
