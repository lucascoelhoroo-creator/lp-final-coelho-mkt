"use client"

import { SectionBadge } from "./section-badge"
import { TargetAudienceCard } from "./target-audience-card"
import { ImportantNoteCard } from "./important-note-card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function TargetAudienceSection() {
  const { ref, isVisible } = useScrollAnimation()

  const idealForItems = [
    "Players experientes prontos para multiplicar resultados e escalar globalmente.",
    "Iniciantes inteligentes que preferem começar do jeito certo, sem perder tempo e dinheiro testando no escuro.",
    "Dropshippers estratégicos em busca de mercados internacionais mais lucrativos.",
    "Infoprodutores ambiciosos que querem transformar seus produtos em marcas globais.",
    "Negócios low ticket que precisam vender em volume alto e com margens consistentes.",
    "Empresas SaaS querendo conquistar receita recorrente no mundo todo.",
    "Marcas de nutracêuticos com produtos de alta demanda e potencial internacional.",
    "Empreendedores visionários que se recusam a ficar limitados ao mercado local.",
  ]

  const notForItems = [
    "Quem compra cursos e nunca aplica nada.",
    "Quem procura um atalho mágico sem trabalho real.",
    "Quem não está disposto a dedicar energia, foco e consistência para implementar e colher resultados.",
  ]

  return (
    <section className="min-h-screen bg-black py-20 px-8 md:px-12">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <SectionBadge>Para quem é este curso?</SectionBadge>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 font-sans text-white">
            Este método é para quem está <br className="hidden md:block" />
            pronto para{" "}
            <span className="font-extrabold italic" style={{ color: "#2ef108" }}>
              jogar em outro nível.
            </span>
          </h2>
          <div className="w-24 h-1 mx-auto mb-8" style={{ backgroundColor: "#2ef108" }} />

          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-sans">
            Se você quer crescer rápido, dominar novos mercados e ter um negócio que funciona em escala global, então
            este é o seu lugar.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Card - Ideal para quem */}
          <div className="lg:row-span-2 flex">
            <TargetAudienceCard
              title="Ideal para quem:"
              titleColor="#33e143"
              items={idealForItems}
              borderColor="#33e143"
              clipPathType="ideal"
            />
          </div>

          {/* Right Top Card - Não é para quem */}
          <div className="flex">
            <TargetAudienceCard
              title={
                <span>
                  <span className="bg-gradient-to-r from-[#ef4444] to-[#7f1d1d] bg-clip-text text-transparent font-normal">
                    Não é
                  </span>{" "}
                  <span className="text-gray-300 font-normal">para quem:</span>
                </span>
              }
              titleColor="#ef4444"
              items={notForItems}
              borderColor="#ef4444"
              clipPathType="not-for"
            />
          </div>

          {/* Right Bottom Card - Importante */}
          <div className="flex">
            <ImportantNoteCard />
          </div>
        </div>
      </div>
    </section>
  )
}
