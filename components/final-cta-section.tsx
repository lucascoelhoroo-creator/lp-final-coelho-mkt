"use client"

import { SectionBadge } from "./section-badge"
import { ArrowRight, Clock } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function FinalCtaSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [oldPrice, setOldPrice] = useState(0)
  const [currentPrice, setCurrentPrice] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)

          const animateOldPrice = () => {
            const start = 0
            const end = 9497
            const duration = 3000 // Increased from 2000 to 3000ms for slower animation
            const startTime = performance.now()

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime
              const progress = Math.min(elapsed / duration, 1)
              const easeOutCubic = 1 - Math.pow(1 - progress, 3)
              const current = Math.floor(start + (end - start) * easeOutCubic)

              setOldPrice(current)

              if (progress < 1) {
                requestAnimationFrame(animate)
              }
            }

            requestAnimationFrame(animate)
          }

          const animateCurrentPrice = () => {
            const start = 0
            const end = 497
            const duration = 3000 // Increased from 2000 to 3000ms for slower animation
            const startTime = performance.now()

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime
              const progress = Math.min(elapsed / duration, 1)
              const easeOutCubic = 1 - Math.pow(1 - progress, 3)
              const current = Math.floor(start + (end - start) * easeOutCubic)

              setCurrentPrice(current)

              if (progress < 1) {
                requestAnimationFrame(animate)
              }
            }

            requestAnimationFrame(animate)
          }

          setTimeout(animateOldPrice, 500)
          setTimeout(animateCurrentPrice, 800)
        }
      },
      { threshold: 0.2 }, // Reduced threshold for earlier trigger
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section className="min-h-screen bg-black py-20 px-8 md:px-12">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto text-center transition-all duration-1500 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        {/* Header */}
        <div className="mb-0">
          {" "}
          {/* removed all margin bottom from mb-4 to mb-0 */}
          <div className="mb-8">
            <SectionBadge>Oferta Limitada</SectionBadge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transforme suas vendas <span style={{ color: "#16f902" }}>hoje!</span>
          </h2>
          <div className="w-24 h-1 mx-auto mb-8" style={{ backgroundColor: "#16f902" }}></div>
          <p className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed">
            <span style={{ color: "#16f902" }}>Esta é sua chance única de dominar o mercado global.</span> Não deixe
            para amanhã o que pode transformar sua vida financeira hoje mesmo!
          </p>
        </div>

        {/* SVG Container */}
        <div className="flex justify-center -mt-20">
          {" "}
          {/* increased negative margin from -mt-12 to -mt-20 */}
          <img
            src="/IMG_DEVICES_GROUP.svg"
            alt="Dispositivos"
            className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] lg:w-[800px] lg:h-[800px] xl:w-[900px] xl:h-[900px] opacity-80 object-contain"
          />
        </div>

        {/* Pricing */}
        <div className="mb-12 -mt-32">
          {" "}
          {/* increased negative margin from -mt-24 to -mt-32 */}
          <p className="text-gray-400 text-xl line-through mb-2">De R$ {oldPrice.toLocaleString("pt-BR")},00</p>
          <p className="text-gray-300 text-lg mb-4">Por apenas:</p>
          <div className="text-6xl md:text-7xl font-bold mb-4" style={{ color: "#16f902" }}>
            R$ {currentPrice.toLocaleString("pt-BR")},00
          </div>
          <p className="text-gray-400 text-lg">Investimento único • Acesso vitalício</p>
        </div>

        {/* CTA Button */}
        <div className="mb-12">
          <a
            href="https://lastlink.com/p/C603477A8/checkout-payment/"
            target="_self"
            className="text-white font-normal px-8 md:px-12 py-4 md:py-6 rounded-full flex items-center gap-3 md:gap-4 transition-all duration-300 hover:scale-105 shadow-lg font-sans cursor-pointer relative overflow-hidden text-base md:text-lg mx-auto inline-flex"
            style={{
              background: "linear-gradient(135deg, #16f902 0%, #0ea800 100%)",
              boxShadow: "0 10px 25px rgba(22, 249, 2, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #0ea800 0%, #0c9600 100%)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #16f902 0%, #0ea800 100%)"
            }}
          >
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-12 blur-sm" />
            <span className="relative z-10 md:hidden">Garanta seu acesso agora!</span>
            <span className="relative z-10 hidden md:inline">Garanta seu acesso agora e transforme suas vendas</span>
            <div className="w-6 h-6 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center relative z-10">
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </div>
            <style jsx>{`
              @keyframes shimmer {
                0% { transform: translateX(-100%) skewX(12deg); }
                100% { transform: translateX(300%) skewX(12deg); }
              }
              .animate-shimmer {
                animation: shimmer 2s ease-in-out infinite;
              }
            `}</style>
          </a>
        </div>

        {/* Urgency */}
        <div className="flex items-center justify-center gap-2 mb-16 text-gray-400">
          <Clock className="w-5 h-5" />
          <span>Últimas vagas disponíveis • Oferta expira em breve!</span>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {/* Column 1 */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Venda Global em Dólar,</p>
                <p className="text-gray-400 text-sm">mesmo do zero!</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Calls Exclusivas no Discord</p>
                <p className="text-gray-400 text-sm">todas as quintas às 19h!</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Tutoriais Exclusivos</p>
                <p className="text-gray-400 text-sm">de Otimização</p>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Aprovação do Shopify Payments</p>
                <p className="text-gray-400 text-sm">em 99% dos casos!</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Ferramentas da Spy Gratuitas</p>
                <p className="text-gray-400 text-sm">(Adsparo, Pipiads, Big Spy)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Garantia Vitalícia</p>
                <p className="text-gray-400 text-sm">de Acesso</p>
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Ideal para Novatos, Experts,</p>
                <p className="text-gray-400 text-sm">Dropshippers e Infoprodutores</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Ferramentas de IA Gratuitas</p>
                <p className="text-gray-400 text-sm">(ChatGPT, Leonardo IA, AI Audio Avatar)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Comunidade Ativa</p>
                <p className="text-gray-400 text-sm">para Networking</p>
              </div>
            </div>
          </div>

          {/* Column 4 */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Suporte 24h com</p>
                <p className="text-gray-400 text-sm">equipe dedicada</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">Temas Gratuitos</p>
                <p className="text-gray-400 text-sm">para Shopify</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent mt-1 flex-shrink-0" />
              <div>
                <p className="text-white font-medium font-bold">E muito mais...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
