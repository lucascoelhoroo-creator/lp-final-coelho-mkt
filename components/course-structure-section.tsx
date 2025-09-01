"use client"

import type React from "react"
import { CtaButton } from "@/components/cta-button"
import { SectionBadge } from "./section-badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface CourseStructureSectionProps {
  finalCtaSectionRef: React.RefObject<HTMLDivElement | null>
}

export function CourseStructureSection({ finalCtaSectionRef }: CourseStructureSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-black py-20 px-8 md:px-12 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex justify-center mb-16">
          <CtaButton scrollToFinalCtaSection={finalCtaSectionRef} />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block mb-8">
            <SectionBadge>Conteúdo do Curso</SectionBadge>
          </div>

          {/* Title */}
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-[#2ef108]">Estrutura completa</span>
          </h2>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">para o seu sucesso!</h2>

          <div className="w-16 h-1 bg-[#2ef108] mb-8 mx-auto"></div>

          {/* Description text */}
          <div className="text-gray-400 text-lg leading-relaxed space-y-4">
            <p>
              Cada módulo foi criado de forma estratégica para acelerar sua aprovação e{" "}
              <span className="text-white font-semibold">abrir as portas do mercado internacional.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
