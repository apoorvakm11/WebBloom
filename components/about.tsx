"use client"

import {
  Environment,
  MeshDistortMaterial,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import { Bloom, EffectComposer } from "@react-three/postprocessing"
import { useRef } from "react"
import * as THREE from "three"

function EnergyCore() {
  const coreRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Points>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3
      coreRef.current.rotation.x = t * 0.2
      coreRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05)
    }

    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.5
    }
  })

  // Particle ring
  const count = 800
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2
    positions[i * 3] = Math.cos(angle) * 2
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.2
    positions[i * 3 + 2] = Math.sin(angle) * 2
  }

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} />
      <Environment preset="city" />

      {/* Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.2, 4]} />
        <MeshDistortMaterial
          color="#a855f7"
          emissive="#c084fc"
          emissiveIntensity={1}
          roughness={0.1}
          metalness={0.8}
          distort={0.4}
          speed={2}
        />
      </mesh>

      {/* Particle Ring */}
      <points ref={ringRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#e9d5ff" />
      </points>

      <EffectComposer>
        <Bloom intensity={2.2} luminanceThreshold={0.15} />
      </EffectComposer>

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
    </>
  )
}


export default function About() {
  return (
    <section id="about" className="py-20 px-4 md:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Crafting Digital Excellence</h2>
            <p className="text-lg text-muted-foreground mb-4">
              With experience in digital design and development, I combine strategic thinking with
              creative excellence to deliver transformative results.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Every project is an opportunity to push boundaries and create something that resonates with your audience.
              Let's build something remarkable together.
            </p>
            <button className="px-8 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium">
              Learn More
            </button>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border">
            <Canvas>
                <EnergyCore />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  )
}
