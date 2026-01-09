"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const projects = [
  {
    id: 1,
    title: "Immersive Web Experience",
    category: "Web Design",
    image: "/web.png",
    description: "A cutting-edge interactive website with 3D animations and smooth transitions.",
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Branding",
    image: "/luxury-brand-identity.png",
    description: "Comprehensive brand guidelines including logo design and visual language.",
  },
  {
    id: 3,
    title: "Digital Product Platform",
    category: "Product Design",
    image: "/saas-product-interface.jpg",
    description: "User-focused design for a complex digital product platform.",
  },
  {
    id: 4,
    title: "E-commerce Experience",
    category: "E-commerce",
    image: "/luxury-ecommerce-store.jpg",
    description: "Premium shopping experience with seamless checkout flow.",
  },
]

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [visibleIds, setVisibleIds] = useState<Set<number>>(new Set())
  const itemRefs = useRef<{ [key: number]: HTMLDivElement | null }>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = Number.parseInt(entry.target.getAttribute("data-id") || "0")
          if (entry.isIntersecting) {
            setVisibleIds((prev) => new Set([...prev, id]))
          }
        })
      },
      { threshold: 0.1 },
    )

    Object.values(itemRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="portfolio" className="py-20 px-4 md:px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Projects showcasing diverse design and development capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              ref={(el) => {
                if (el) itemRefs.current[project.id] = el
              }}
              data-id={project.id}
              className={`group cursor-pointer transition-all duration-500 ${
                visibleIds.has(project.id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-video bg-card border border-border transition-all duration-300 group-hover:border-primary">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className={`transition-all duration-300 ${hoveredId === project.id ? "translate-x-2" : ""}`}>
                <p className="text-sm text-primary font-medium mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
