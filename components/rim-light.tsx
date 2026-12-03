"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { SpotLight } from "@react-three/drei"

/** Brass/silver rim lighting so dark pieces read clearly without purple glow. */
export default function RimLight() {
  const spotLightRef = useRef<any>(null)

  useFrame(({ clock }) => {
    if (spotLightRef.current) {
      const time = clock.getElapsedTime()
      spotLightRef.current.position.x = Math.sin(time * 0.15) * 6
      spotLightRef.current.position.z = Math.cos(time * 0.15) * 6
    }
  })

  return (
    <>
      <SpotLight
        ref={spotLightRef}
        position={[-6, 11, -5]}
        angle={0.55}
        penumbra={0.65}
        intensity={1.1}
        distance={24}
        color={0xe8c878}
        castShadow
      />
      <spotLight
        position={[9, 7, 2]}
        angle={0.45}
        penumbra={0.7}
        intensity={0.55}
        distance={18}
        color={0xc5d4e8}
        castShadow={false}
      />
    </>
  )
}
