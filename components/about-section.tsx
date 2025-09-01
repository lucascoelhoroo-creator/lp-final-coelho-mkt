"use client"

import { Tilt } from "@/components/ui/tilt"
import { Spotlight } from "@/components/ui/spotlight"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image placeholder - left side */}
          <div className="order-2 lg:order-1">
            <Tilt
              rotationFactor={6}
              isRevese
              className="group relative rounded-3xl max-w-lg mx-auto lg:mx-0"
              springOptions={{
                stiffness: 26.7,
                damping: 4.1,
                mass: 0.2,
              }}
            >
              <Spotlight
                className="z-10 from-white/50 via-white/20 to-white/10 blur-2xl"
                size={248}
                springOptions={{
                  stiffness: 26.7,
                  damping: 4.1,
                  mass: 0.2,
                }}
              />
              <div
                className="bg-black rounded-3xl aspect-[4/5] w-full transition-all duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: "url(/FOTO_COELHO_SENTADO.png)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Image will be set as background */}
              </div>
            </Tilt>
          </div>

          {/* Content - right side */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-600">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5 16L3 7L8.5 10L12 4L15.5 10L21 7L19 16H5Z"
                  fill="#333333ff"
                  stroke="#333333ff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M5 16H19V18C19 18.5523 18.5523 19 18 19H6C5.44772 19 5 18.5523 5 18V16Z" fill="#333333ff" />
              </svg>
              <span>Especialista Reconhecido</span>
            </div>

            {/* Handle with green line */}
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl text-gray-600 font-light">@coelho.mkting</h3>
              <div className="w-16 h-1 bg-[#16f902] rounded-full"></div>
            </div>

            {/* Main title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
              5 anos transformando negócios digitais!
            </h2>

            {/* Description paragraphs */}
            <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed">
              <p>
                Com mais de 5 anos de experiência no mercado digital, @coelho.mktng já ajudou centenas de empreendedores
                a alcançarem múltiplos dígitos em vendas globais através de métodos comprovados.
              </p>

              <p>
                Especialista reconhecido em Shopify Payments, desenvolveu um método único que garante 99% de aprovação,
                mesmo para iniciantes no mercado internacional, revolucionando a forma como brasileiros vendem
                globalmente.
              </p>

              <p>
                Criador de uma das maiores comunidades de networking do Brasil, conectando empreendedores digitais de
                todo o país e facilitando parcerias que geram milhões em faturamento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
