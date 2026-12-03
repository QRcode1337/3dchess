# Extractable components

This app is a single self-contained game surface. No multi-page layout chrome.

## GameShell
- Source: `components/chess-game.tsx`
- Category: layout
- Description: Desktop split — 3/4 board canvas + 1/4 control sidebar (status, mode, difficulty, captures, suggest/undo/reset, move history)
- Extractable props: gameStatus (string), isWhiteTurn (boolean), difficulty (string), isThinking (boolean), isSuggesting (boolean), hasSuggestedMove (boolean), canUndo (boolean)
- Hardcoded: "Game Mode: Single Player" copy, AI Difficulty labels, button labels, Lucide icons, layout proportions

## GameStatusPanel
- Source: `components/game-status.tsx`
- Category: basic
- Description: Alert banner for turn / check / checkmate / stalemate / thinking
- Extractable props: status (string), isWhiteTurn (boolean), isThinking (boolean)
- Hardcoded: status copy, Alert variants, Lucide icons

## CapturedPiecesPanel
- Source: `components/captured-pieces.tsx`
- Category: basic
- Description: Material advantage + captured piece icon rows
- Extractable props: whiteCapturedCount (number), blackCapturedCount (number), materialAdvantage (number)
- Hardcoded: panel title, SVG piece icons, green/red advantage colors

## MoveHistoryPanel
- Source: `components/move-history.tsx`
- Category: basic
- Description: Scrollable algebraic move table
- Extractable props: moves (array), emptyLabel (string, default: "No moves yet")
- Hardcoded: table headers, ScrollArea height 200px, border/muted header chrome
