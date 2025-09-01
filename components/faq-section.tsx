"use client"

import { useState } from "react"
import { SectionBadge } from "./section-badge"

const faqData = [
  {
    question: "Funciona para iniciantes completos?",
    answer:
      "Absolutamente! O curso foi desenvolvido pensando em quem está começando do zero. Explicamos cada passo detalhadamente, desde a configuração básica até estratégias avançadas.",
  },
  {
    question: "Quanto tempo para ver os primeiros resultados?",
    answer:
      "A maioria dos nossos alunos consegue aprovar a conta do Shopify Payments em até 30 dias seguindo rigorosamente nosso método. Os primeiros resultados em vendas aparecem logo após a aprovação.",
  },
  {
    question: "Preciso de muito capital inicial para começar?",
    answer:
      "Não necessariamente. Você pode começar com pouco capital e ir escalando conforme os resultados aparecem. Ensinamos estratégias para começar com investimento mínimo.",
  },
  {
    question: "O suporte realmente funciona 24 horas?",
    answer:
      "Sim! Temos uma equipe dedicada no Discord que responde dúvidas a qualquer horário. Além disso, as calls semanais garantem suporte personalizado e networking com outros alunos.",
  },
  {
    question: "A garantia vitalícia é real?",
    answer:
      "Totalmente real e incondicional. Se você não conseguir aprovar sua conta seguindo nosso método, devolvemos 100% do investimento, sem perguntas e sem burocracia.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(4) // Last item open by default

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 md:py-24 bg-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex justify-center mb-6">
            <SectionBadge>Dúvidas Frequentes</SectionBadge>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[#16f902]">Tudo o que você precisa saber</span>{" "}
            <span className="text-white">para começar com segurança</span>
          </h2>

          {/* Decorative line */}
          <div className="w-24 h-1 bg-[#16f902] mx-auto"></div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index} className="relative">
              <div
                className={`w-full bg-black border border-transparent relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(22,249,2,0.3)] overflow-hidden ${
                  openIndex === index ? "pb-6" : ""
                }`}
                style={{
                  clipPath:
                    "polygon(0% 0%, calc(100% - 20px) 0%, 100% 20px, 100% 100%, 20px 100%, 0% calc(100% - 20px))",
                  background: "linear-gradient(to right, #0ea800, #16f902) border-box",
                  backgroundClip: "border-box",
                }}
              >
                <div
                  className="absolute inset-[1px] bg-black"
                  style={{
                    clipPath:
                      "polygon(0% 0%, calc(100% - 20px) 0%, 100% 20px, 100% 100%, 20px 100%, 0% calc(100% - 20px))",
                  }}
                />

                {/* Question Button */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="relative z-10 w-full text-left p-6 flex items-center justify-between cursor-pointer"
                >
                  <span className="text-white text-lg font-medium pr-4">{faq.question}</span>

                  {/* Arrow */}
                  <div className={`transition-transform duration-300 ${openIndex === index ? "rotate-90" : ""}`}>
                    <div className="w-0 h-0 border-l-[8px] border-l-[#16f902] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent" />
                  </div>
                </button>

                {/* Answer - expands within the same container */}
                <div
                  className={`relative z-10 px-6 transition-all duration-300 ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-gray-700 pt-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
