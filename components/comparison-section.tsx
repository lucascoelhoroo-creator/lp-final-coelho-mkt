"use client"

import { SectionBadge } from "./section-badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ComparisonSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="min-h-screen bg-black relative py-20 px-4 md:px-8 lg:px-12">
      <div
        ref={ref}
        className={`w-full max-w-6xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <SectionBadge>Comparação</SectionBadge>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Por que escolher
            <br />o{" "}
            <span className="relative text-[#2ef108]">
              Shopify Payments
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2ef108]"></div>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-300 text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed px-4">
            Enquanto outros cursos entregam pouco,
            <br />
            nós oferecemos resultados reais:
          </p>
        </div>

        <div className="relative">
          {/* Border gradient container */}
          <div
            className="relative pt-16 pb-4 px-4 md:p-8 lg:p-12 backdrop-blur-sm"
            style={{
              clipPath: "polygon(60px 0%, 100% 0%, 100% calc(100% - 60px), calc(100% - 60px) 100%, 0% 100%, 0% 60px)",
              boxShadow: "0 0 20px rgba(51, 225, 67, 0.3)",
            }}
          >
            <div
              className="absolute inset-0 p-[2px]"
              style={{
                background: "linear-gradient(45deg, #33e143, white, #33e143, white, #33e143)",
                clipPath: "polygon(60px 0%, 100% 0%, 100% calc(100% - 60px), calc(100% - 60px) 100%, 0% 100%, 0% 60px)",
              }}
            >
              <div
                className="w-full h-full relative overflow-hidden"
                style={{
                  backgroundColor: "#0e0e0e",
                  clipPath:
                    "polygon(60px 0%, 100% 0%, 100% calc(100% - 60px), calc(100% - 60px) 100%, 0% 100%, 0% 60px)",
                }}
              >
                {/* Background gradient sutil no fundo */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t to-transparent"
                  style={{
                    background: "linear-gradient(to top, #33e14310, transparent)",
                  }}
                />
              </div>
            </div>

            {/* Conteúdo da tabela */}
            <div className="relative z-10">
              <div className="grid grid-cols-3 gap-0 relative max-w-full md:max-w-4xl mx-auto overflow-x-auto">
                {/* Divisores verticais */}
                <div className="absolute left-1/3 top-0 bottom-0 w-px bg-gray-700/50"></div>
                <div className="absolute left-2/3 top-0 bottom-0 w-px bg-gray-700/50"></div>

                {/* Headers */}
                <div className="text-left px-1 md:px-6 min-w-0">
                  <h3 className="text-gray-400 text-2xs md:text-xl font-medium mb-6 md:mb-8 whitespace-nowrap overflow-hidden">
                    Características
                  </h3>
                </div>
                <div className="text-center px-1 md:px-6">
                  <h3 className="text-gray-400 text-2xs md:text-xl font-medium mb-6 md:mb-8">Outros cursos</h3>
                </div>
                <div className="text-center px-1 md:px-6">
                  <h3 className="text-2xs md:text-xl font-bold mb-6 md:mb-8 bg-gradient-to-r from-[#2ef108] to-white bg-clip-text text-transparent">
                    Shopify Payments
                  </h3>
                </div>

                {/* Row 1 - Taxa de Aprovação */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-300 text-2xs md:text-base leading-tight">Taxa de Aprovação de Vendas</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-400 text-2xs md:text-base">35% - 49%</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-white text-2xs md:text-base font-medium">99% Global</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>

                {/* Row 2 - Suporte */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-300 text-2xs md:text-base">Suporte</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-400 text-2xs md:text-base">Limitado</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-white text-2xs md:text-base font-medium leading-tight">24h + Calls semanais</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>

                {/* Row 3 - Atualizações */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-300 text-2xs md:text-base">Atualizações</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-400 text-2xs md:text-base">Anuais</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-white text-2xs md:text-base font-medium">Constantes</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>

                {/* Row 4 - Foco */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-300 text-2xs md:text-base">Foco</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-400 text-2xs md:text-base">Teórico</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-white text-2xs md:text-base font-medium">100% Prático</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>

                {/* Row 5 - Garantia */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-300 text-2xs md:text-base">Garantia</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-gray-400 text-2xs md:text-base">30 dias</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6 relative">
                  <p className="text-white text-2xs md:text-base font-medium">Vitalícia</p>
                  <div className="absolute bottom-0 left-1 md:left-4 right-1 md:right-4 h-px bg-gray-700/50"></div>
                </div>

                {/* Row 6 - Bônus (última linha sem borda) */}
                <div className="text-left py-5 md:py-4 px-1 md:px-6">
                  <p className="text-gray-300 text-2xs md:text-base">Bônus</p>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6">
                  <p className="text-gray-400 text-2xs md:text-base">Básicos</p>
                </div>
                <div className="text-center py-5 md:py-4 px-1 md:px-6">
                  <p className="text-white text-2xs md:text-base font-medium leading-tight">Ferramentas Premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
