"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function Navigation({ scrollY }: { scrollY: number }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsScrolled(scrollY > 50)
  }, [scrollY])

  const navLinks = [
    { label: "Work", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          WebBloom
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm hover:text-primary transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <button className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center"
        >
          <span
            className={`absolute w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border animate-in fade-in duration-200">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <button className="w-full px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 font-medium mt-4">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
