"use client"

import { SectionBadge } from "./section-badge"
import { useEffect, useRef, useState } from "react"

export function ProvenResultsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [animatedValues, setAnimatedValues] = useState({
    approval: 0,
    students: 0,
    countries: 0,
    years: 0,
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateNumbers()
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  const animateNumbers = () => {
    const duration = 2000 // 2 seconds
    const startTime = Date.now()

    const targetValues = {
      approval: 99,
      students: 500,
      countries: 50,
      years: 5,
    }

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)

      setAnimatedValues({
        approval: Math.floor(targetValues.approval * easeOutQuart),
        students: Math.floor(targetValues.students * easeOutQuart),
        countries: Math.floor(targetValues.countries * easeOutQuart),
        years: Math.floor(targetValues.years * easeOutQuart),
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center py-20">
      <div
        ref={sectionRef}
        className={`container mx-auto px-4 text-center transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center justify-center mb-12">
          <SectionBadge>Resultados Comprovados</SectionBadge>
        </div>

        {/* Main Title */}
        <div className="mb-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-[#16f902]">{animatedValues.approval}%</span>{" "}
            <span className="text-white">de Aprovação</span>
            <br />
            <span className="text-white">Garantida</span>
          </h2>

          {/* Decorative line */}
          <div className="w-32 h-1 bg-[#16f902] mx-auto mt-6"></div>
        </div>

        {/* Description */}
        <div className="max-w-4xl mx-auto mb-20">
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
            Nosso método exclusivo garante uma{" "}
            <span className="text-white font-semibold">
              taxa de aprovação de {animatedValues.approval}% no Shopify Payments, mesmo para iniciantes.
            </span>
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Stat 1 */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-b from-[#16f902] to-[#0d7a01] bg-clip-text text-transparent">
                {animatedValues.approval}%
              </span>
            </div>
            <p className="text-white text-lg font-medium">
              Taxa de Aprovação
              <br />
              Global
            </p>
          </div>

          {/* Stat 2 */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-b from-[#16f902] to-[#0d7a01] bg-clip-text text-transparent">
                {animatedValues.students}+
              </span>
            </div>
            <p className="text-white text-lg font-medium">Alunos Aprovados</p>
          </div>

          {/* Stat 3 */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-b from-[#16f902] to-[#0d7a01] bg-clip-text text-transparent">
                {animatedValues.countries}+
              </span>
            </div>
            <p className="text-white text-lg font-medium">Países Atendidos</p>
          </div>

          {/* Stat 4 */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-b from-[#16f902] to-[#0d7a01] bg-clip-text text-transparent">
                {animatedValues.years} anos
              </span>
            </div>
            <p className="text-white text-lg font-medium">de Experiência</p>
          </div>
        </div>
      </div>
    </section>
  )
}
