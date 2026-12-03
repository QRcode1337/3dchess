"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { THREE } from "@/lib/three-singleton"
import type { Position } from "@/types/chess"

interface SuggestedMoveIndicatorProps {
  position: Position
  type: "from" | "to"
}

export default function SuggestedMoveIndicator({ position, type }: SuggestedMoveIndicatorProps) {
  const { row, col } = position
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const pulse = Math.sin(clock.getElapsedTime() * 3.2) * 0.12 + 0.92
      groupRef.current.scale.set(pulse, 1, pulse)
      groupRef.current.position.y = 0.08 + Math.sin(clock.getElapsedTime() * 2.2) * 0.04
    }
  })

  return (
    <group ref={groupRef} position={[col, 0.08, row]}>
      {type === "from" ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.32, 0.42, 48]} />
          <meshBasicMaterial color={0xc4a35a} side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
      ) : (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.18, 0.4, 48]} />
          <meshBasicMaterial color={0xd4b46a} side={THREE.DoubleSide} transparent opacity={0.7} />
        </mesh>
      )}
    </group>
  )
}
