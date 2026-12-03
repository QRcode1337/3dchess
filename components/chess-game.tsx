"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import ChessBoard from "./chess-board"
import MoveHistory from "./move-history"
import GameStatus from "./game-status"
import CapturedPieces from "./captured-pieces"
import { useChessGame } from "@/hooks/use-chess-game"
import { Check, Lightbulb, RotateCcw, Undo2 } from "lucide-react"

export default function ChessGame() {
  const {
    gameState,
    selectedPiece,
    setSelectedPiece,
    validMoves,
    movePiece,
    undoMove,
    resetGame,
    gameStatus,
    moveHistory,
    isWhiteTurn,
    isThinking,
    difficulty,
    setDifficulty,
    suggestedMove,
    suggestMove,
    applySuggestedMove,
    isSuggesting,
    checkingPiece,
    capturedPieces,
  } = useChessGame()

  return (
    <div className="relative h-full w-full">
      {/* Full-bleed 3D stage — never shrunk by the rail */}
      <div className="absolute inset-0">
        <ChessBoard
          gameState={gameState}
          selectedPiece={selectedPiece}
          setSelectedPiece={setSelectedPiece}
          validMoves={validMoves}
          movePiece={movePiece}
          isWhiteTurn={isWhiteTurn}
          suggestedMove={isWhiteTurn ? suggestedMove : null}
          singlePlayerMode={true}
          checkingPiece={checkingPiece}
        />
      </div>

      {/* Top-left brand + status HUD */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 flex max-w-md flex-col gap-3 md:left-6 md:top-6">
        <div className="pointer-events-auto observatory-panel px-4 py-3">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-xl font-bold tracking-tight text-foreground md:text-2xl">
              3D Chess
            </h1>
            <Badge variant="outline" className="font-mono-ui tracking-[0.18em]">
              OBSERVATORY
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            You play White · AI responds on Black
          </p>
        </div>
        <div className="pointer-events-auto">
          <GameStatus status={gameStatus} isWhiteTurn={isWhiteTurn} isThinking={isThinking} />
        </div>
      </div>

      {/* Floating control rail — overlays the stage, board stays full viewport */}
      <aside className="absolute bottom-0 right-0 top-0 z-20 flex w-full max-w-full flex-col justify-end p-3 sm:p-4 md:w-[min(22rem,32vw)] md:justify-center md:p-5">
        <div className="observatory-panel flex max-h-[min(92dvh,52rem)] flex-col gap-4 overflow-hidden p-4 md:p-5">
          <div className="flex flex-col gap-2">
            <span className="observatory-label">Difficulty</span>
            <ToggleGroup
              type="single"
              value={difficulty}
              onValueChange={(value) => {
                if (value) setDifficulty(value)
              }}
              className="grid w-full grid-cols-3 gap-1 rounded-md border border-border bg-secondary/40 p-1"
            >
              <ToggleGroupItem value="easy" className="rounded-sm text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
                Easy
              </ToggleGroupItem>
              <ToggleGroupItem value="medium" className="rounded-sm text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
                Medium
              </ToggleGroupItem>
              <ToggleGroupItem value="hard" className="rounded-sm text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
                Hard
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <Separator />

          <CapturedPieces capturedPieces={capturedPieces} />

          {isWhiteTurn && gameStatus === "active" && (
            <div className="flex flex-col gap-2">
              <span className="observatory-label">Assist</span>
              <Button
                onClick={suggestMove}
                disabled={isSuggesting || isThinking}
                className="w-full"
              >
                <Lightbulb data-icon="inline-start" />
                {isSuggesting ? "Analyzing…" : "Suggest Move"}
              </Button>
              {suggestedMove && (
                <Button onClick={applySuggestedMove} variant="secondary" className="w-full">
                  <Check data-icon="inline-start" />
                  Apply Suggested Move
                </Button>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={undoMove}
                  disabled={moveHistory.length === 0 || isThinking}
                  variant="outline"
                  className="flex-1"
                >
                  <Undo2 data-icon="inline-start" />
                  Undo
                </Button>
              </TooltipTrigger>
              <TooltipContent>Undo the last full turn</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button onClick={resetGame} variant="outline" className="flex-1">
                  <RotateCcw data-icon="inline-start" />
                  Reset
                </Button>
              </TooltipTrigger>
              <TooltipContent>Start a new game</TooltipContent>
            </Tooltip>
          </div>

          <Separator />

          <div className="min-h-0 flex-1">
            <MoveHistory moves={moveHistory} />
          </div>
        </div>
      </aside>
    </div>
  )
}
