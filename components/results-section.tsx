"use client"

import { SectionBadge } from "./section-badge"
import { FeatureCard } from "./feature-card"
import { StatCard } from "./stat-card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ResultsSection() {
  const { ref, isVisible } = useScrollAnimation()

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
            <SectionBadge>Por que escolher nosso método?</SectionBadge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Resultados <span style={{ color: "#2ef108" }}>Comprovados</span>
          </h2>
          <div className="w-24 h-1 mx-auto mb-8" style={{ backgroundColor: "#2ef108 " }}></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Nosso método exclusivo garante aprovação e resultados reais no mercado global!
          </p>
        </div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <FeatureCard
            icon={
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM11 19.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            }
            title="Vendas Globais"
            description="Configure sua loja e infoproduto para receber pagamentos de qualquer lugar do mundo, expandindo seu mercado infinitamente."
          />
          <FeatureCard
            icon={<img src="/FORNECEDORES_ICONE.svg" alt="Fornecedores Premium" className="w-20 h-20" />}
            title="Fornecedores Premium"
            description="Acesso exclusivo aos melhores fornecedores internacionais de documentos e ativos com produtos de alta qualidade e preços acessíveis."
          />
          <FeatureCard
            icon={<img src="/CAMPANHAS_OTIMIZADAS_ICONE.svg" alt="Campanhas Otimizadas" className="w-20 h-20" />}
            title="Campanhas Otimizadas"
            description="Estratégias avançadas de marketing digital para maximizar seu ROI e escalar suas vendas rapidamente. Ganhe em dólar mesmo que nunca tenha feito isso anteriormente."
          />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
          <StatCard
            icon={<img src="/GARANTIA_VITALICIA_ICONE.svg" alt="Garantia Vitalícia" className="w-20 h-20" />}
            title="Garantia Vitalícia"
            subtitle="100% Sem Riscos"
          />

          {/* Vertical separator */}
          <div
            className="absolute left-1/4 top-1/3 bottom-1/3 w-0.5 hidden md:block"
            style={{ backgroundColor: "#282826" }}
          ></div>

          <StatCard
            icon={<img src="/COMUNIDADE_EXCLUSIVA_ICONE.svg" alt="Comunidade Exclusiva" className="w-20 h-20" />}
            title="Comunidade Exclusiva"
            subtitle="500+ Membros Ativos"
          />

          {/* Vertical separator */}
          <div
            className="absolute left-2/4 top-1/3 bottom-1/3 w-0.5 hidden md:block"
            style={{ backgroundColor: "#282826" }}
          ></div>

          <StatCard
            icon={<img src="/SUPORTE_ICONE.svg" alt="Suporte Premium" className="w-20 h-20" />}
            title="Suporte Premium"
            subtitle="24h Disponível"
          />

          {/* Vertical separator */}
          <div
            className="absolute left-3/4 top-1/3 bottom-1/3 w-0.5 hidden md:block"
            style={{ backgroundColor: "#282826" }}
          ></div>

          <StatCard
            icon={<img src="/CHECK_ICONE.svg" alt="99% de Aprovação" className="w-20 h-20" />}
            title="99% de Aprovação"
            subtitle="Taxa Comprovada"
          />
        </div>
      </div>
    </section>
  )
}
