"use client"

import { SectionBadge } from "./section-badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface BonusCardProps {
  title: string
  price: string
  items: string[]
}

function BonusCard({ title, price, items }: BonusCardProps) {
  return (
    <div
      className="relative p-6 h-full backdrop-blur-sm"
      style={{
        clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
        boxShadow:
          "0 0 20px rgba(22, 249, 2, 0.3), -10px 0 30px rgba(22, 249, 2, 0.2), 10px 0 30px rgba(22, 249, 2, 0.2)",
      }}
    >
      <div
        className="absolute inset-0 p-[2px] bg-gradient-to-r from-[#16f902] via-white via-[#16f902] via-white to-[#16f902]"
        style={{
          clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
        }}
      >
        <div
          className="w-full h-full bg-black relative overflow-hidden"
          style={{
            clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
          }}
        >
          {/* Subtle bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#16f902]/10 to-transparent"></div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col h-full text-center">
        <h3 className="text-xl font-bold mb-4 bg-gradient-to-b from-[#16f902] to-[#0ea800] bg-clip-text text-transparent">
          {title}
        </h3>

        <div className="mb-4">
          <div className="text-3xl font-bold" style={{ color: "#16f902" }}>
            {price}
          </div>
          <div className="text-gray-400 text-sm">Valor de mercado</div>
          <div className="w-16 h-0.5 bg-white mt-2 mb-4 mx-auto"></div>
        </div>

        <div className="flex-1">
          {items.map((item, index) => (
            <div key={index} className="text-gray-300 text-sm mb-2">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function BonusSection() {
  const { ref, isVisible } = useScrollAnimation()

  const bonuses = [
    {
      title: "Spy Tools Premium",
      price: "R$ 2.400",
      items: ["Adspro Premium", "Pipiads Pro", "Big Spy Access"],
    },
    {
      title: "Ferramentas de IA",
      price: "R$ 1.800",
      items: ["Chat GPT Prompts", "Leonardo IA Pro", "AI Audio Avatar"],
    },
    {
      title: "Temas Shopify",
      price: "R$ 3.200",
      items: ["10 Temas Premium", "Customizações", "Templates Prontos"],
    },
    {
      title: "Tutoriais Exclusivo",
      price: "R$ 1.600",
      items: ["Vídeos Avançados", "Casos Práticos", "Updates Mensais"],
    },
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
            <SectionBadge>Bônus Inclusos</SectionBadge>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tenha acesso
            <br />a <span style={{ color: "#16f902" }}>Bônus Exclusivos</span>
          </h2>

          <div className="w-24 h-1 mx-auto mb-8" style={{ backgroundColor: "#16f902" }}></div>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Ferramentas premium e recursos exclusivos
            <br />
            para <span className="text-white font-bold">acelerar seus resultados!</span>
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bonuses.map((bonus, index) => (
            <BonusCard key={index} title={bonus.title} price={bonus.price} items={bonus.items} />
          ))}
        </div>
      </div>
    </section>
  )
}
