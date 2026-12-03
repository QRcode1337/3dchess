"use client"

import { useMemo } from "react"
import type { ChessPiece } from "@/types/chess"
import { ChessPiece as ChessPieceIcon } from "./chess-piece-icons"
import { Badge } from "@/components/ui/badge"

interface CapturedPiecesProps {
  capturedPieces: ChessPiece[]
}

export default function CapturedPieces({ capturedPieces }: CapturedPiecesProps) {
  const { whiteCaptured, blackCaptured, materialAdvantage } = useMemo(() => {
    const pieceValues: Record<string, number> = {
      pawn: 1,
      knight: 3,
      bishop: 3,
      rook: 5,
      queen: 9,
      king: 0,
    }

    const whitePieces = capturedPieces.filter((piece) => piece.color === "white")
    const blackPieces = capturedPieces.filter((piece) => piece.color === "black")
    const sortByValue = (a: ChessPiece, b: ChessPiece) => pieceValues[b.type] - pieceValues[a.type]

    const whiteCapturedSorted = [...whitePieces].sort(sortByValue)
    const blackCapturedSorted = [...blackPieces].sort(sortByValue)
    const whiteValue = blackCapturedSorted.reduce((sum, piece) => sum + pieceValues[piece.type], 0)
    const blackValue = whiteCapturedSorted.reduce((sum, piece) => sum + pieceValues[piece.type], 0)

    return {
      whiteCaptured: whiteCapturedSorted,
      blackCaptured: blackCapturedSorted,
      materialAdvantage: whiteValue - blackValue,
    }
  }, [capturedPieces])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="observatory-label">Captured</span>
        {materialAdvantage !== 0 && (
          <Badge variant={materialAdvantage > 0 ? "default" : "secondary"} className="font-mono-ui">
            {materialAdvantage > 0 ? `+${materialAdvantage}` : materialAdvantage} White
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div>
          <div className="mb-1 text-xs text-muted-foreground">White took</div>
          <div className="flex min-h-7 flex-wrap gap-1">
            {blackCaptured.length > 0 ? (
              blackCaptured.map((piece, index) => (
                <div key={`b-${index}`} className="size-6 rounded-sm bg-secondary/60 p-0.5">
                  <ChessPieceIcon piece={piece} />
                </div>
              ))
            ) : (
              <span className="font-mono-ui text-xs text-muted-foreground">—</span>
            )}
          </div>
        </div>
        <div>
          <div className="mb-1 text-xs text-muted-foreground">Black took</div>
          <div className="flex min-h-7 flex-wrap gap-1">
            {whiteCaptured.length > 0 ? (
              whiteCaptured.map((piece, index) => (
                <div key={`w-${index}`} className="size-6 rounded-sm bg-secondary/60 p-0.5">
                  <ChessPieceIcon piece={piece} />
                </div>
              ))
            ) : (
              <span className="font-mono-ui text-xs text-muted-foreground">—</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
