"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import type { Move } from "@/types/chess"

interface MoveHistoryProps {
  moves: Move[]
}

export default function MoveHistory({ moves }: MoveHistoryProps) {
  const movesByTurn = []
  for (let i = 0; i < moves.length; i += 2) {
    movesByTurn.push({
      number: Math.floor(i / 2) + 1,
      white: moves[i],
      black: i + 1 < moves.length ? moves[i + 1] : null,
    })
  }

  return (
    <div className="flex h-full min-h-[10rem] flex-col gap-2">
      <span className="observatory-label">Move history</span>
      <ScrollArea className="h-[12rem] rounded-md border border-border/70 bg-secondary/20 md:h-[14rem]">
        <div className="p-2">
          {movesByTurn.length === 0 ? (
            <div className="py-6 text-center font-mono-ui text-xs text-muted-foreground">
              No moves yet
            </div>
          ) : (
            <table className="w-full font-mono-ui text-xs">
              <thead>
                <tr className="text-left text-muted-foreground">
                  <th className="px-1 py-1 font-medium">#</th>
                  <th className="px-1 py-1 font-medium">White</th>
                  <th className="px-1 py-1 font-medium">Black</th>
                </tr>
              </thead>
              <tbody>
                {movesByTurn.map((turn) => (
                  <tr key={turn.number} className="border-t border-border/40">
                    <td className="px-1 py-1.5 text-muted-foreground">{turn.number}.</td>
                    <td className="px-1 py-1.5 text-foreground">{formatMove(turn.white)}</td>
                    <td className="px-1 py-1.5 text-foreground">
                      {turn.black ? formatMove(turn.black) : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

function formatMove(move: Move | null): string {
  if (!move) return ""

  const { piece, from, to, isCapture, isCheck, isCheckmate, isCastle, promotion } = move

  if (isCastle) {
    return to.col > from.col ? "O-O" : "O-O-O"
  }

  let notation = ""

  if (piece.type !== "pawn") {
    // Knight = N in algebraic notation
    notation += piece.type === "knight" ? "N" : piece.type.charAt(0).toUpperCase()
  }

  if (isCapture) {
    if (piece.type === "pawn") {
      notation += String.fromCharCode(97 + from.col)
    }
    notation += "x"
  }

  notation += String.fromCharCode(97 + to.col) + (8 - to.row)

  if (promotion) {
    notation += "=" + promotion.charAt(0).toUpperCase()
  }

  if (isCheckmate) {
    notation += "#"
  } else if (isCheck) {
    notation += "+"
  }

  return notation
}
