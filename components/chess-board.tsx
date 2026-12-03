"use client"

import { Suspense, useRef, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { ContactShadows, Environment, OrbitControls, PerspectiveCamera } from "@react-three/drei"
import type { Position, GameState, ValidMoves } from "@/types/chess"
import ChessPieceModel from "./chess-piece-model"
import ChessSquare from "./chess-square"
import SuggestedMoveIndicator from "./suggested-move-indicator"
import CosmicBackground from "./cosmic-background"
import CheckIndicator from "./check-indicator"
import RimLight from "./rim-light"
import BoardPedestal from "./board-pedestal"

interface ChessBoardProps {
  gameState: GameState
  selectedPiece: Position | null
  setSelectedPiece: (position: Position | null) => void
  validMoves: ValidMoves
  movePiece: (from: Position, to: Position) => void
  isWhiteTurn: boolean
  singlePlayerMode?: boolean
  suggestedMove: { from: Position; to: Position } | null
  checkingPiece: Position | null
}

export default function ChessBoard({
  gameState,
  selectedPiece,
  setSelectedPiece,
  validMoves,
  movePiece,
  isWhiteTurn,
  singlePlayerMode = true,
  suggestedMove,
  checkingPiece,
}: ChessBoardProps) {
  const controlsRef = useRef<any>(null)
  const [cameraPosition] = useState<[number, number, number]>([0, 9.5, 11.5])

  return (
    <div className="h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: cameraPosition, fov: 38, near: 0.1, far: 200 }}
      >
        <Suspense fallback={null}>
          <CosmicBackground />
          <RimLight />
          <Environment preset="warehouse" environmentIntensity={0.35} />

          <PerspectiveCamera makeDefault position={cameraPosition} fov={38} />
          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom
            enableRotate
            minPolarAngle={0.35}
            maxPolarAngle={Math.PI / 2.15}
            minDistance={7}
            maxDistance={18}
            target={[0, 0, 0]}
          />

          <group position={[-3.5, 0, -3.5]}>
            <BoardPedestal />

            {Array.from({ length: 8 }, (_, row) =>
              Array.from({ length: 8 }, (_, col) => {
                const position: Position = { row, col }
                const isSelected = selectedPiece?.row === row && selectedPiece?.col === col
                const isValidMove = validMoves[`${row},${col}`]
                const isSuggestedFrom = suggestedMove?.from.row === row && suggestedMove?.from.col === col
                const isSuggestedTo = suggestedMove?.to.row === row && suggestedMove?.to.col === col
                const isCheckingPiece = checkingPiece?.row === row && checkingPiece?.col === col

                return (
                  <ChessSquare
                    key={`${row}-${col}`}
                    position={position}
                    isLight={(row + col) % 2 === 0}
                    isSelected={isSelected}
                    isValidMove={!!isValidMove}
                    isSuggestedFrom={isSuggestedFrom}
                    isSuggestedTo={isSuggestedTo}
                    isCheckingPiece={isCheckingPiece}
                    onClick={() => {
                      const piece = gameState[row][col]

                      if (selectedPiece && isValidMove) {
                        movePiece(selectedPiece, position)
                        setSelectedPiece(null)
                        return
                      }

                      if (
                        piece &&
                        ((piece.color === "white" && isWhiteTurn) ||
                          (piece.color === "black" && !isWhiteTurn && !singlePlayerMode))
                      ) {
                        setSelectedPiece(position)
                      } else if (!isValidMove) {
                        setSelectedPiece(null)
                      }
                    }}
                  />
                )
              }),
            )}

            {isWhiteTurn && suggestedMove && (
              <>
                <SuggestedMoveIndicator position={suggestedMove.from} type="from" />
                <SuggestedMoveIndicator position={suggestedMove.to} type="to" />
              </>
            )}

            {checkingPiece && <CheckIndicator position={checkingPiece} />}

            {gameState.flatMap((row, rowIndex) =>
              row
                .map((piece, colIndex) => {
                  if (!piece) return null
                  return (
                    <ChessPieceModel
                      key={`piece-${rowIndex}-${colIndex}-${piece.type}-${piece.color}`}
                      piece={piece}
                      position={{ row: rowIndex, col: colIndex }}
                    />
                  )
                })
                .filter(Boolean),
            )}
          </group>

          <ContactShadows
            position={[0, -0.68, 0]}
            opacity={0.55}
            scale={18}
            blur={2.4}
            far={8}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
