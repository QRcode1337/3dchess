# Pages

## `/` (Home / Chess Game)
Entry: `app/page.tsx`
Dependencies:
- `components/chess-game.tsx`
  - `components/ui/button.tsx`
  - `components/ui/select.tsx`
  - `components/chess-board.tsx`
    - `components/chess-piece-model.tsx`
    - `components/chess-square.tsx`
    - `components/suggested-move-indicator.tsx`
    - `components/cosmic-background.tsx`
    - `components/check-indicator.tsx`
    - `components/rim-light.tsx`
    - `lib/three-singleton.ts`
  - `components/move-history.tsx`
    - `components/ui/scroll-area.tsx`
  - `components/game-status.tsx`
    - `components/ui/alert.tsx`
  - `components/captured-pieces.tsx`
    - `components/chess-piece-icons.tsx`
  - `hooks/use-chess-game.tsx`
    - `lib/chess-init.ts`
    - `lib/chess-rules.ts`
    - `types/chess.ts`
- `app/layout.tsx`
  - `app/globals.css`
