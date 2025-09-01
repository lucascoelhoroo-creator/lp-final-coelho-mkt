"use client"
import { SectionBadge } from "./section-badge"

export function TestimonialsSection() {
  const testimonials = [
    {
      text: "Esperança é um sentimento de pertencimento (mesmo não sendo tão ativo na comunidade)",
      name: "Fresco",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Sem o networking da comunidade n teria feito os meus primeiros 100k, muito boa a comunidade, muito boa mesmo.",
      name: "Matheus",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Futemax rlk aquii. Aquele tua live de low ticket na kirvano me ensinou uma par de coisa, por mais que tenha sido só por entretenimento",
      name: "Neto",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Tô fazendo criativos pela sua ajuda e auxílio mano, dou créditos pelo meu sucesso a Deus primeirante e a você.",
      name: "notcanoooo",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Fiz 7j esse mês graças a vc coelho me ajudou mt",
      name: "oi.venancio",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Networking que virou $$, ideias e muitas amizadees haha",
      name: "dcpessoal",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Fala coelhão. Irmão antes da tua comunidade 'algo que foi extraordinário pra minha mente' eu era um TOPO bem informado. Kakakakaka. Você serviu não só pra ensinar, mas pra dar uma direção, um norte com todo conhecimento que eu tinha. Pegar na mão (xingando às vezes) mas faz parte, fora toda a parte de acolhimento lá dentro da comunidade. #grupo2. Só tenho a agradecer por tudo meu aliado. Você é o cara!! Faço questão de dar esse feedback pra única pessoa que me ensinou REALMENTE. Tropa do rói negativo on sempre KAKAKAKAKA",
      name: "Gabriel",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
    {
      text: "Mandei lá no grupo esses dias, consegui fazer minha primeira venda anteontem, e ontem fiz 10 vendas, tudo seguindo suas dicas e do pessoas do grupo irmão, obrigado de verdade 🙏🏼",
      name: "Thomas Rudk",
      role: "",
      value: "",
      period: "",
      photo: "/ICONE_DEPOIMENTOS_FOTO.svg",
    },
  ]

  const TestimonialCard = ({ testimonial, cardIndex }: { testimonial: any; cardIndex: number }) => (
    <div className="relative">
      <div
        className={`p-6 rounded-md ${cardIndex === 1 ? "border-2 border-green-500" : ""}`}
        style={{
          boxShadow: cardIndex === 1 ? "0 0 20px rgba(51, 225, 67, 0.3)" : "none",
          backgroundColor: "#0e0e0e",
          ...(cardIndex !== 1 && {
            border: "2px solid transparent",
            backgroundImage:
              cardIndex === 0
                ? "linear-gradient(#0e0e0e, #0e0e0e), linear-gradient(to bottom, transparent 60%, #33e143 100%)"
                : cardIndex === 2
                  ? "linear-gradient(#0e0e0e, #0e0e0e), linear-gradient(to top, transparent 60%, #33e143 100%)"
                  : "none",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }),
        }}
      >
        <p className="text-gray-300 text-base leading-relaxed mb-6 font-poppins">"{testimonial.text}"</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={testimonial.photo || "/placeholder.svg"}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h4 className="text-white font-semibold text-sm font-poppins">{testimonial.name}</h4>
              {testimonial.role && <p className="text-gray-400 text-xs font-poppins">{testimonial.role}</p>}
            </div>
          </div>
          {(testimonial.value || testimonial.period) && (
            <div className="text-right">
              <span className="text-green-500 font-bold text-lg font-poppins">{testimonial.value}</span>
              <span className="text-gray-400 text-sm font-poppins">{testimonial.period}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <section className="bg-black py-20 px-8 md:px-12 relative overflow-hidden">
      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        
        @keyframes scrollDown {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        .scroll-up {
          animation: scrollUp 20s linear infinite;
        }
        
        .scroll-down {
          animation: scrollDown 20s linear infinite;
        }
        
        .scroll-up-delayed {
          animation: scrollUp 20s linear infinite;
          animation-delay: -5s;
        }
        
        .column-container {
          height: 600px;
          overflow: hidden;
          position: relative;
        }
        
        /* Adding fade masks for seamless infinite scroll effect */
        .column-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(to bottom, black, transparent);
          z-index: 10;
          pointer-events: none;
        }
        
        .column-container::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(to top, black, transparent);
          z-index: 10;
          pointer-events: none;
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="text-center mb-16">
          <div className="mb-8">
            <SectionBadge>Depoimentos</SectionBadge>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
            Conheça as
            <br />
            <span className="text-[#2ef108]">histórias de sucesso!</span>
            <div className="w-32 h-1 bg-[#2ef108] mx-auto mt-2"></div>
          </h2>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Esses são apenas alguns exemplos reais do que
            <br />
            acontece <span className="text-white font-semibold">quando você aplica o Shopify Payments!</span>
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="column-container">
              <div className="scroll-up space-y-6">
                {[0, 3, 6, 0, 3, 6].map((index, i) => (
                  <div key={`col1-${i}`} className="mb-6">
                    <TestimonialCard testimonial={testimonials[index]} cardIndex={i % 3} />
                  </div>
                ))}
              </div>
            </div>

            <div className="column-container md:transform md:translate-y-8">
              <div className="scroll-down space-y-4 md:space-y-6">
                {[1, 4, 7, 1, 4, 7].map((index, i) => (
                  <div key={`col2-${i}`} className="mb-4 md:mb-6">
                    <TestimonialCard testimonial={testimonials[index]} cardIndex={i % 3} />
                  </div>
                ))}
              </div>
            </div>

            <div className="column-container transform translate-y-4">
              <div className="scroll-up-delayed space-y-6">
                {[2, 5, 0, 2, 5, 0].map((index, i) => (
                  <div key={`col3-${i}`} className="mb-6">
                    <TestimonialCard testimonial={testimonials[index]} cardIndex={i % 3} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
