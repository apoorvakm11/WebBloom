"use client"

import { Environment, OrbitControls, PerspectiveCamera } from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import { Bloom, EffectComposer } from "@react-three/postprocessing"
import { useMemo, useRef } from "react"
import * as THREE from "three"

function EnergyCore() {
  const coreRef = useRef<THREE.Mesh>(null)
  const shardsRef = useRef<THREE.Group>(null)
  const particleRef = useRef<THREE.Points>(null)

  // Create orbiting shards positions
  const shardCount = 12
  const shards = useMemo(() => {
    const arr: THREE.Vector3[] = []
    for (let i = 0; i < shardCount; i++) {
      const angle = (i / shardCount) * Math.PI * 2
      arr.push(new THREE.Vector3(Math.cos(angle) * 2, Math.sin(angle) * 0.5, Math.sin(angle) * 2))
    }
    return arr
  }, [])

  // Create particle cloud
  const particleCount = 300
  const particles = useMemo(() => {
    const arr = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [])

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime()

    // Pulsate core
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.1)
      coreRef.current.rotation.x += 0.005
      coreRef.current.rotation.y += 0.01
      coreRef.current.material.color.setHSL((Math.sin(t) + 1) / 2, 0.7, 0.5)
    }

    // Rotate shards
    if (shardsRef.current) {
      shardsRef.current.rotation.y += 0.01
    }

    // Slight camera float
    camera.position.x = Math.sin(t * 0.2) * 0.5
    camera.position.y = Math.sin(t * 0.1) * 0.3
    camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <Environment preset="sunset" />

      {/* Central Energy Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1, 5]} />
        <meshStandardMaterial
          emissive="#a855f7"
          emissiveIntensity={1.5}
          metalness={0.7}
          roughness={0.2}
          color="#c084fc"
        />
      </mesh>

      {/* Orbiting shards */}
      <group ref={shardsRef}>
        {shards.map((pos, i) => (
          <mesh key={i} position={pos}>
            <tetrahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#ec4899" emissive="#f472b6" emissiveIntensity={0.8} />
          </mesh>
        ))}
      </group>

      {/* Particle cloud */}
      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particleCount} array={particles} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#22d3ee" size={0.05} sizeAttenuation />
      </points>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2} />
      </EffectComposer>

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

export default function Hero({ scrollY }: { scrollY: number }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-20">
      <div className="absolute inset-0 w-full h-full">
        <Canvas>
          <EnergyCore />
        </Canvas>
      </div>

      <div className="relative z-10 h-full min-h-screen flex flex-col items-center justify-center px-4">
        <div
          className="text-center max-w-4xl mx-auto transition-all duration-300"
          style={{ opacity: 1 - scrollY / 500, transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Elevate Your
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Digital Presence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
            Premium services combining creative design, technical expertise, and strategic innovation.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium">
              Start Your Project
            </button>
            <button className="px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-200 font-medium">
              Explore Work
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
