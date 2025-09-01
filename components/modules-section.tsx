"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

interface Module {
  id: number
  title: string
  subtitle?: string
  items: string[]
}

const modules: Module[] = [
  {
    id: 1,
    title: "Fundamentos do Shopify Payments",
    items: ["Configuração inicial completa", "Documentação estratégica", "Primeiros passos seguros"],
  },
  {
    id: 2,
    title: "Aprovação Garantida",
    items: ["Método dos 99% revelado", "Como evitar rejeições", "Documentos que aprovam"],
  },
  {
    id: 3,
    title: "Fornecedores Internacionais",
    items: ["Encontrando os melhores", "Técnicas de negociação", "Logística otimizada"],
  },
  {
    id: 4,
    title: "Campanhas Globais",
    items: ["Facebook Ads internacional", "Google Ads para o mundo", "ROI maximizado"],
  },
]

export function ModulesSection() {
  // Gerar números aleatórios fixos para cada módulo (entre 11-14)
  const [moduleLessons] = useState<number[]>(() => 
    modules.map(() => Math.floor(Math.random() * (14 - 11 + 1)) + 11)
  );

  const [activeModule, setActiveModule] = useState(0)
  const [visibleModules, setVisibleModules] = useState<Set<number>>(new Set())
  const moduleRefs = useRef<(HTMLElement | null)[]>([])
  const [isScrolling, setIsScrolling] = useState(false)
  const [canScrollToNext, setCanScrollToNext] = useState(true)

  const videoSources = ["/BACK-01.mp4", "/BACK-02.mp4", "/BACK-03.mp4", "/BACK-04.mp4"]

  const scrollToNextModule = (currentIndex: number) => {
    const nextIndex = currentIndex + 1
    if (nextIndex < modules.length && moduleRefs.current[nextIndex]) {
      setIsScrolling(true)
      setCanScrollToNext(false)

      moduleRefs.current[nextIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })

      // Reset states after animation
      setTimeout(() => {
        setIsScrolling(false)
        setCanScrollToNext(true)
      }, 1500)
    }
  }

  const scrollToPreviousModule = (currentIndex: number) => {
    const prevIndex = currentIndex - 1
    if (prevIndex >= 0 && moduleRefs.current[prevIndex]) {
      setIsScrolling(true)
      setCanScrollToNext(false)

      moduleRefs.current[prevIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })

      // Reset states after animation
      setTimeout(() => {
        setIsScrolling(false)
        setCanScrollToNext(true)
      }, 1500)
    }
  }

  useEffect(() => {
    const handleScroll = (event: WheelEvent) => {
      // Don't proceed if already scrolling or can't scroll
      if (isScrolling || !canScrollToNext) return

      const currentModuleRef = moduleRefs.current[activeModule]
      if (!currentModuleRef) return

      const rect = currentModuleRef.getBoundingClientRect()
      const isCurrentModuleVisible = rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5

      if (isCurrentModuleVisible) {
        if (event.deltaY > 0 && activeModule < modules.length - 1) {
          scrollToNextModule(activeModule)
        }
        else if (event.deltaY < 0 && activeModule > 0) {
          scrollToPreviousModule(activeModule)
        }
      }
    }

    window.addEventListener("wheel", handleScroll, { passive: false })

    return () => {
      window.removeEventListener("wheel", handleScroll)
    }
  }, [activeModule, isScrolling, canScrollToNext])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCanScrollToNext(true)
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [activeModule])

  useEffect(() => {
    const observers = modules.map((_, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          setVisibleModules((prev) => {
            const newSet = new Set(prev)
            if (entry.isIntersecting) {
              newSet.add(index)
              setActiveModule(index)
            } else {
              newSet.delete(index)
            }
            return newSet
          })
        },
        {
          threshold: 0.4,
          rootMargin: "-20% 0px -20% 0px",
        },
      )
    })

    moduleRefs.current.forEach((ref, index) => {
      if (ref && observers[index]) {
        observers[index].observe(ref)
      }
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <div className="relative">
      {modules.map((module, index) => {
        const isVisible = visibleModules.has(index)
        const isActive = activeModule === index

        return (
          <section
            key={module.id}
            ref={(el) => {
              moduleRefs.current[index] = el
            }}
            className="relative bg-black min-h-screen flex items-center justify-start px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
          >






            <video
              key={`video-${index}`}
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-all duration-1000 ease-out ${
                isActive
                  ? "scale-100 opacity-100 blur-0"
                  : isVisible
                    ? "scale-105 opacity-80 blur-sm"
                    : "scale-110 opacity-60 blur-md"
              }`}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            >
              <source src={videoSources[index % videoSources.length]} type="video/mp4" />
            </video>

            <div
              className={`relative z-20 w-full max-w-lg ml-12 lg:ml-24 space-y-8 transition-all duration-700 ease-out ${
                isActive
                  ? "opacity-100 translate-y-0 scale-100"
                  : isVisible
                    ? "opacity-70 translate-y-4 scale-98"
                    : "opacity-40 translate-y-8 scale-95"
              }`}
            >
              <div
                className={`flex items-center justify-start gap-3 transition-all duration-500 ease-out ${
                  isActive
                    ? "translate-x-0 opacity-100"
                    : isVisible
                      ? "translate-x-2 opacity-80"
                      : "translate-x-6 opacity-50"
                }`}
              >
                <div
                  className={`w-12 h-12 bg-[#16f902] rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
                    isActive
                      ? "scale-100 shadow-lg shadow-[#16f902]/50"
                      : isVisible
                        ? "scale-95 shadow-md shadow-[#16f902]/30"
                        : "scale-90 shadow-sm shadow-[#16f902]/20"
                  }`}
                >
                  <span className="text-black font-bold text-xl">{module.id}</span>
                </div>
                <div
                  className={`flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border transition-all duration-500 ease-out ${
                    isActive ? "border-[#16f902]/30" : isVisible ? "border-[#16f902]/20" : "border-gray-700/30"
                  }`}
                >
                  <Play className="w-4 h-4 text-[#00ff25] fill-[#00ff25]" />
                  <span className="text-white font-medium">{moduleLessons[index]} Aulas</span>
                </div>
              </div>

              <h2
                className={`text-4xl sm:text-5xl md:text-6xl font-bold text-[#16f902] leading-tight text-left transition-all duration-600 ease-out ${
                  isActive
                    ? "translate-y-0 opacity-100"
                    : isVisible
                      ? "translate-y-2 opacity-90"
                      : "translate-y-6 opacity-60"
                }`}
                style={{
                  textShadow: isActive
                    ? "0 0 20px rgba(22, 249, 2, 0.3)"
                    : isVisible
                      ? "0 0 10px rgba(22, 249, 2, 0.2)"
                      : "none",
                }}
              >
                {module.title.includes(" ") ? (
                  <>
                    {module.title.split(" ").slice(0, -1).join(" ")}
                    <br />
                    {module.title.split(" ").slice(-1)}
                  </>
                ) : (
                  module.title
                )}
              </h2>

              <div className="space-y-4 text-left">
                {module.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className={`flex items-center gap-3 transition-all duration-500 ease-out ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : isVisible
                          ? "opacity-80 translate-x-1"
                          : "opacity-50 translate-x-4"
                    }`}
                    style={{
                      transitionDelay: isActive ? `${itemIndex * 100}ms` : "0ms",
                    }}
                  >
                    <div
                      className={`w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent transition-all duration-400 ${
                        isActive ? "opacity-100 scale-100" : isVisible ? "opacity-80 scale-95" : "opacity-60 scale-90"
                      }`}
                      style={{
                        filter: isActive
                          ? "drop-shadow(0 0 3px rgba(22, 249, 2, 0.5))"
                          : isVisible
                            ? "drop-shadow(0 0 2px rgba(22, 249, 2, 0.3))"
                            : "none",
                      }}
                    />
                    <span
                      className={`text-lg transition-all duration-400 ${
                        isActive ? "text-gray-200" : isVisible ? "text-gray-300" : "text-gray-400"
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
