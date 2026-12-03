"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { THREE } from "@/lib/three-singleton"
import type { Position } from "@/types/chess"

interface CheckIndicatorProps {
  position: Position
}

export default function CheckIndicator({ position }: CheckIndicatorProps) {
  const { row, col } = position
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const pulse = Math.sin(clock.getElapsedTime() * 4.5) * 0.15 + 0.9
      groupRef.current.scale.set(pulse, 1, pulse)
    }
  })

  return (
    <group ref={groupRef} position={[col, 0.1, row]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.36, 0.48, 48]} />
        <meshBasicMaterial color={0xd45d4a} side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
      <pointLight position={[0, 0.35, 0]} intensity={0.65} color={0xd45d4a} distance={1.6} />
    </group>
  )
}
