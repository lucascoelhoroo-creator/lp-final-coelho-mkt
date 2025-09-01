"use client"

import type React from "react"

import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface CtaButtonProps {
  scrollToFinalCtaSection: React.RefObject<HTMLDivElement | null> // Permitir null aqui
}

export function CtaButton({ scrollToFinalCtaSection }: CtaButtonProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleButtonClick = () => {
    // Redirecionar para a VideoPlayerSection em vez da FinalCtaSection
    const videoPlayerSection = document.querySelector('[data-section="video-player"]')
    if (videoPlayerSection) {
      videoPlayerSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className="flex justify-center md:justify-start">
      <button
        ref={ref}
        className={`text-white font-semibold px-8 py-4 md:px-8 md:py-4 rounded-full flex items-center gap-3 md:gap-3 transition-all duration-1000 ease-out hover:scale-105 shadow-lg font-sans cursor-pointer relative overflow-hidden text-base md:text-base whitespace-nowrap ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{
          background: "linear-gradient(135deg, #6eba40 0%, #85e14e 100%)",
          boxShadow: "0 10px 25px rgba(110, 186, 64, 0.25)",
          transitionDelay: isVisible ? "200ms" : "0ms",
        }}
        onClick={handleButtonClick}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "linear-gradient(135deg, #5da536 0%, #73c943 100%)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "linear-gradient(135deg, #6eba40 0%, #85e14e 100%)"
        }}
      >
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-12 blur-sm" />

        <span className="text-base md:text-lg relative z-10">Garanta seu acesso agora!</span>
        <div className="w-6 h-6 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center relative z-10">
          <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
        </div>

        <style jsx>{`
          @keyframes shimmer {
            0% {
              transform: translateX(-100%) skewX(12deg);
            }
            100% {
              transform: translateX(300%) skewX(12deg);
            }
          }
          .animate-shimmer {
            animation: shimmer 2s ease-in-out infinite;
          }
        `}</style>
      </button>
    </div>
  )
}
