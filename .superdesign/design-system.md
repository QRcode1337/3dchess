# 3D Chess — Design System (Total Upgrade)

## Product
Single-player 3D chess in the browser (Next.js + React Three Fiber). One primary surface: play. Job to be done: make a confident move against the AI with clear status, suggestions, and history — without chrome competing with the board.

## Visual direction
**Tournament Observatory** — architectural gaming UI. The board is the hero plane. Controls feel like a competition desk: precise, tactile, restrained. Not stock shadcn, not purple-glow “AI dark mode,” not cream-and-serif brochure.

## Brand
- Product name: **3D Chess** (wordmark in the control rail header; no invented logo mark)
- Tone: competitive calm, clarity under pressure

## Color
| Token | Hex | Use |
| --- | --- | --- |
| void | `#07090D` | App shell behind/around the board |
| ink | `#0E1116` | Primary panels |
| slate | `#1A212B` | Raised control surfaces |
| line | `#2A3340` | Hairline borders / dividers |
| bone | `#E7E2D6` | Primary text |
| mute | `#9AA3B2` | Secondary text |
| brass | `#C4A35A` | Suggest / focus / material advantage |
| danger | `#D45D4A` | Check / checkmate |
| ok | `#5FAF86` | Your turn / ready pulse |
| board-light | `#C9B896` | Light squares (2D mock) |
| board-dark | `#4A5A48` | Dark squares (2D mock) |
| piece-white | `#F4F1EA` | White pieces |
| piece-black | `#1C1F24` | Black pieces |

No purple gradients. No neon glow stacks. Brass is the only warm accent.

## Typography
- Display / titles: **Syne** (600–800), tight tracking on large titles
- UI / body: **Manrope** (400–600)
- Readouts (difficulty, clocks, coords): **IBM Plex Mono** (400–500), 11–12px, wide tracking on labels
- Do not use Inter, Roboto, Arial, system-ui, Playfair, or generic purple gradient marketing type

## Layout
- Desktop: board occupies ~72–78% width, full viewport height; control rail ~22–28% on the right
- Mobile: board on top (~55vh), control stack below with sticky primary actions
- No card grids in the hero/board area. Control rail may use section stacks separated by hairlines — not boxed card clutter
- One composition: brand wordmark + turn status + board + one primary action cluster

## Components (upgraded chrome)
- **Status strip**: turn / check / thinking — icon + title + one line; brass left rule when suggesting; danger tint when in check
- **Difficulty**: segmented control or select styled as a technical readout (not default gray Select)
- **Actions**: Suggest (primary brass outline), Apply (solid brass when available), Undo / Reset as quiet ghost
- **Captured**: compact icon row with material ± in mono
- **History**: dense mono table, zebra via slate/ink, no heavy header bar

## Motion
1. Control rail sections fade/slide in 280ms `cubic-bezier(0.16, 1, 0.3, 1)` on load
2. Suggest highlight: soft brass pulse on from/to squares (2D mock or UI ring)
3. Turn change: status strip crossfades; thinking shows a restrained mono “CALCULATING…” shimmer (no spinner carnival)

## 3D board presentation (design mocks)
When the real WebGL canvas cannot render in a static draft, show a high-fidelity isometric/perspective board mock in the same proportions, dark observatory backdrop (deep void with sparse stars — subtle, not nebula wallpaper), matching square/piece colors above.

## Constraints
- Keep all game controls: difficulty, suggest, apply, undo, reset, captures, move history, turn/status
- Preserve single-player white-vs-AI flow
- Prefer sharp corners (2–4px max); no pill clusters
- Prefer hairlines over drop shadows; one soft ambient shadow under the board only
