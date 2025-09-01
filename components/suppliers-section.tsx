"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

export function SuppliersSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-black min-h-screen flex items-center justify-end px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 z-10 bg-black/70 backdrop-blur-sm"></div>

      <div
        className={`relative z-20 w-full max-w-md mr-8 lg:mr-16 space-y-8 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center justify-start gap-3">
          <div className="w-12 h-12 bg-[#16f902] rounded-full flex items-center justify-center shadow-lg shadow-[#16f902]/50">
            <span className="text-black font-bold text-xl">1</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700">
            <Play className="w-4 h-4 text-white fill-white" />
            <span className="text-white font-medium">XX Aulas</span>
          </div>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#16f902] leading-tight text-left">
          Fornecedores
          <br />
          Internacionais
        </h2>

        <div className="space-y-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" />
            <span className="text-gray-300 text-lg">Encontrando os melhores</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" />
            <span className="text-gray-300 text-lg">Técnicas de negociação</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" />
            <span className="text-gray-300 text-lg">Logística otimizada</span>
          </div>
        </div>
      </div>
    </section>
  )
}
