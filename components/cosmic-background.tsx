"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Stars } from "@react-three/drei"

/** Sparse observatory void — supports the board instead of competing with it. */
export default function CosmicBackground() {
  const starsRef = useRef<any>(null)

  useFrame(({ clock }) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = clock.getElapsedTime() * 0.012
    }
  })

  return (
    <>
      <Stars ref={starsRef} radius={120} depth={60} count={2800} factor={3.2} saturation={0.15} fade speed={0.35} />

      <ambientLight intensity={0.35} color={0xd8d4c8} />
      <hemisphereLight args={[0x9eb0c8, 0x1a1510, 0.45]} />

      {/* Key light — warm brass */}
      <directionalLight
        position={[6, 14, 4]}
        intensity={1.35}
        color={0xffe2b0}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0002}
      />

      {/* Fill — cool observatory */}
      <directionalLight position={[-8, 6, -4]} intensity={0.45} color={0x9bb6d4} />

      <fog attach="fog" args={[0x07090d, 28, 75]} />
      <color attach="background" args={[0x07090d]} />
    </>
  )
}
