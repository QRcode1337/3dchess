"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type { ChessPiece, Position } from "@/types/chess"
import { THREE } from "@/lib/three-singleton"

interface ChessPieceModelProps {
  piece: ChessPiece
  position: Position
}

export default function ChessPieceModel({ piece, position }: ChessPieceModelProps) {
  const { row, col } = position
  const groupRef = useRef<THREE.Group>(null)
  const targetPosition = useMemo(() => new THREE.Vector3(col, 0, row), [col, row])

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.lerp(targetPosition, 0.22)
    }
  })

  const material = useMemo(() => {
    if (piece.color === "white") {
      return new THREE.MeshPhysicalMaterial({
        color: 0xf4f1ea,
        metalness: 0.12,
        roughness: 0.28,
        clearcoat: 0.55,
        clearcoatRoughness: 0.35,
        reflectivity: 0.4,
      })
    }
    return new THREE.MeshPhysicalMaterial({
      color: 0x14171c,
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.18,
      reflectivity: 0.55,
      // Subtle cool sheen — not purple neon
      emissive: 0x1a2433,
      emissiveIntensity: 0.12,
    })
  }, [piece.color])

  return (
    <group ref={groupRef} position={[col, 0, row]} castShadow receiveShadow>
      {renderPieceGeometry(piece.type, material)}
    </group>
  )
}

function renderPieceGeometry(pieceType: string, material: THREE.Material) {
  switch (pieceType) {
    case "pawn":
      return (
        <group position={[0, 0.28, 0]}>
          <mesh material={material} castShadow receiveShadow position={[0, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.3, 0.14, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.14, 0.2, 0.32, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.48, 0]}>
            <sphereGeometry args={[0.16, 24, 24]} />
          </mesh>
        </group>
      )

    case "rook":
      return (
        <group position={[0, 0.3, 0]}>
          <mesh material={material} castShadow receiveShadow>
            <cylinderGeometry args={[0.26, 0.32, 0.18, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.22, 0.26, 0.55, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.68, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.12, 24]} />
          </mesh>
          {[-0.14, 0.14].map((x) =>
            [-0.14, 0.14].map((z) => (
              <mesh key={`${x}-${z}`} material={material} castShadow position={[x, 0.8, z]}>
                <boxGeometry args={[0.1, 0.16, 0.1]} />
              </mesh>
            )),
          )}
        </group>
      )

    case "knight":
      return (
        <group position={[0, 0.3, 0]}>
          <mesh material={material} castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.32, 0.16, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.16, 0.22, 0.35, 24]} />
          </mesh>
          <mesh
            material={material}
            castShadow
            receiveShadow
            position={[0, 0.55, 0.08]}
            rotation={[0.55, 0, 0]}
          >
            <boxGeometry args={[0.22, 0.42, 0.28]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0.02, 0.78, -0.02]}>
            <sphereGeometry args={[0.12, 20, 20]} />
          </mesh>
        </group>
      )

    case "bishop":
      return (
        <group position={[0, 0.3, 0]}>
          <mesh material={material} castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.3, 0.14, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.14, 0.2, 0.4, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.62, 0]}>
            <coneGeometry args={[0.18, 0.42, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.88, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
          </mesh>
        </group>
      )

    case "queen":
      return (
        <group position={[0, 0.32, 0]}>
          <mesh material={material} castShadow receiveShadow>
            <cylinderGeometry args={[0.28, 0.34, 0.16, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.18, 0.26, 0.48, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.66, 0]}>
            <sphereGeometry args={[0.24, 24, 24]} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i / 5) * Math.PI * 2
            return (
              <mesh
                key={i}
                material={material}
                castShadow
                position={[Math.cos(a) * 0.16, 0.9, Math.sin(a) * 0.16]}
              >
                <sphereGeometry args={[0.05, 12, 12]} />
              </mesh>
            )
          })}
          <mesh material={material} castShadow receiveShadow position={[0, 0.98, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
          </mesh>
        </group>
      )

    case "king":
      return (
        <group position={[0, 0.32, 0]}>
          <mesh material={material} castShadow receiveShadow>
            <cylinderGeometry args={[0.28, 0.34, 0.16, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.18, 0.26, 0.5, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 0.7, 0]}>
            <sphereGeometry args={[0.24, 24, 24]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 1.02, 0]}>
            <boxGeometry args={[0.1, 0.28, 0.1]} />
          </mesh>
          <mesh material={material} castShadow receiveShadow position={[0, 1.02, 0]}>
            <boxGeometry args={[0.28, 0.1, 0.1]} />
          </mesh>
        </group>
      )

    default:
      return (
        <mesh material={material} castShadow receiveShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[0.45, 0.55, 0.45]} />
        </mesh>
      )
  }
}
