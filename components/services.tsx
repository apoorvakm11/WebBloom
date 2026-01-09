"use client"

import { PerspectiveCamera } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Bloom, EffectComposer } from "@react-three/postprocessing"

import { useEffect, useRef, useState } from "react"
import type * as THREE from "three"

const services = [
  {
    id: 1,
    title: "Web Design & Development",
    description: "Custom websites built with modern technologies and design principles.",
    icon: "✨",
    color: "#a855f7",
  },
  {
    id: 2,
    title: "Brand Strategy",
    description: "Comprehensive branding solutions to establish your market position.",
    icon: "🎯",
    color: "#ec4899",
  },
  {
    id: 3,
    title: "UX/UI Design",
    description: "User-centered design creating intuitive and beautiful digital products.",
    icon: "🎨",
    color: "#06b6d4",
  },
  {
    id: 4,
    title: "3D & Animation",
    description: "Immersive 3D experiences and smooth animations that captivate.",
    icon: "🎬",
    color: "#f59e0b",
  },
]

function HelixAnimation({ color }: { color: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const particlesRef = useRef<THREE.Points>(null)

  useEffect(() => {
    const animate = () => {
      if (groupRef.current) groupRef.current.rotation.z += 0.02
      if (particlesRef.current) particlesRef.current.rotation.y += 0.01
      requestAnimationFrame(animate)
    }
    animate()
  }, [])

  const particleCount = 100
  const particles = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 4
    particles[i * 3] = Math.cos(angle) * 1.5
    particles[i * 3 + 1] = (i / particleCount - 0.5) * 3
    particles[i * 3 + 2] = Math.sin(angle) * 1.5
  }

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
      <group ref={groupRef}>
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={particleCount} array={particles} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={0.08} color={color} sizeAttenuation />
        </points>
      </group>
      <EffectComposer>
        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} intensity={1.5} />
      </EffectComposer>
    </>
  )
}

export default function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.2 })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-20 px-4 md:px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business goals and creative vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`group relative overflow-hidden rounded-lg border-2 transition-all duration-300 cursor-pointer ${
                hoveredId === service.id
                  ? "border-primary bg-primary/5 transform -translate-y-2"
                  : "border-border bg-card/50 hover:border-border"
              }`}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {hoveredId === service.id && (
                <div className="absolute inset-0 w-full h-20 opacity-60">
                  <Canvas>
                    <HelixAnimation color={service.color} />
                  </Canvas>
                </div>
              )}

              <div className="p-6 relative z-10">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* New line below cards */}
        <div className="mt-8 text-center text-lg font-medium text-primary">
          Wedding Websites, Portfolio Websites, Business Websites and many more..
        </div>
      </div>
    </section>
  )
}
