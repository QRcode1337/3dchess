"use client"

import { useMemo } from "react"
import { THREE } from "@/lib/three-singleton"

/** Raised wooden stage under the 8×8 playable grid — makes the board feel sculptural. */
export default function BoardPedestal() {
  const wood = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x2a2118,
        roughness: 0.72,
        metalness: 0.08,
      }),
    [],
  )
  const rim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xc4a35a,
        roughness: 0.35,
        metalness: 0.65,
      }),
    [],
  )
  const felt = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x1a2420,
        roughness: 0.95,
        metalness: 0,
      }),
    [],
  )

  return (
    <group position={[3.5, 0, 3.5]}>
      {/* Thick plinth */}
      <mesh position={[0, -0.42, 0]} castShadow receiveShadow material={wood}>
        <boxGeometry args={[9.2, 0.55, 9.2]} />
      </mesh>
      {/* Brass rim edge */}
      <mesh position={[0, -0.12, 0]} castShadow receiveShadow material={rim}>
        <boxGeometry args={[8.55, 0.08, 8.55]} />
      </mesh>
      {/* Inner felt recess under squares */}
      <mesh position={[0, -0.06, 0]} receiveShadow material={felt}>
        <boxGeometry args={[8.05, 0.05, 8.05]} />
      </mesh>
    </group>
  )
}
