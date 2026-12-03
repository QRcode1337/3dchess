"use client"

import { useMemo, useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import { THREE } from "@/lib/three-singleton"
import type { Position } from "@/types/chess"

interface ChessSquareProps {
  position: Position
  isLight: boolean
  isSelected: boolean
  isValidMove: boolean
  isSuggestedFrom?: boolean
  isSuggestedTo?: boolean
  isCheckingPiece?: boolean
  onClick: () => void
}

const LIGHT = new THREE.Color(0xc9b896)
const DARK = new THREE.Color(0x4a5a48)
const SELECTED = new THREE.Color(0xc4a35a)
const VALID = new THREE.Color(0x5faf86)
const SUGGEST_FROM = new THREE.Color(0xe0c06a)
const SUGGEST_TO = new THREE.Color(0xd4a84a)
const CHECK = new THREE.Color(0xd45d4a)
const HOVER_LIGHT = new THREE.Color(0xddd0b4)
const HOVER_DARK = new THREE.Color(0x5a6b58)

export default function ChessSquare({
  position,
  isLight,
  isSelected,
  isValidMove,
  isSuggestedFrom = false,
  isSuggestedTo = false,
  isCheckingPiece = false,
  onClick,
}: ChessSquareProps) {
  const { row, col } = position
  const [hovered, setHovered] = useState(false)
  const meshRef = useRef<THREE.Mesh>(null)
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: isLight ? LIGHT.clone() : DARK.clone(),
        roughness: 0.82,
        metalness: 0.04,
      }),
    [isLight],
  )

  useFrame(() => {
    if (!meshRef.current) return
    const mat = meshRef.current.material as THREE.MeshStandardMaterial
    let target = isLight ? LIGHT : DARK
    if (isCheckingPiece) target = CHECK
    else if (isSuggestedFrom) target = SUGGEST_FROM
    else if (isSuggestedTo) target = SUGGEST_TO
    else if (isSelected) target = SELECTED
    else if (isValidMove) target = VALID
    else if (hovered) target = isLight ? HOVER_LIGHT : HOVER_DARK
    mat.color.lerp(target, 0.18)
  })

  return (
    <group position={[col, 0, row]}>
      <mesh
        ref={meshRef}
        position={[0, 0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        castShadow
        onClick={(e) => {
          e.stopPropagation()
          onClick()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = "auto"
        }}
        material={material}
      >
        <planeGeometry args={[0.98, 0.98]} />
      </mesh>

      {isValidMove && (
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.16, 32]} />
          <meshBasicMaterial color={0x5faf86} transparent opacity={0.7} />
        </mesh>
      )}
    </group>
  )
}
