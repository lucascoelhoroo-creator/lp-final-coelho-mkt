"use client"

import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <footer className="text-white py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#1e1e1e" }}>
      <div
        ref={ref}
        className={`max-w-7xl mx-auto transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <Image
                src="https://i.ibb.co/Jjgv1wWH/shop-p.png"
                alt="Shopify Payments"
                width={200}
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              O método mais eficaz e elegante para aprovar sua conta e vender globalmente com sofisticação e resultados
              garantidos.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <div className="w-12 h-0.5 bg-[#0cdd00] mb-2"></div>
            <h3 className="text-[#0cdd00] font-semibold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-[#0cdd00]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zM6 4a1 1 0 011-1h6a1 1 0 011 1v12a1 1 0 01-1 1H7a1 1 0 01-1-1V4zm2 2a1 1 0 000 2h4a1 1 0 100-2H8z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-gray-300 text-sm">(11) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-[#0cdd00]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-gray-300 text-sm">contato@coelho.mkting</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-[#0cdd00]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                <span className="text-gray-300 text-sm">Discord Exclusivo</span>
              </div>
            </div>
          </div>

          <div>
            <div className="w-12 h-0.5 bg-[#0cdd00] mb-2"></div>
            <h3 className="text-[#0cdd00] font-semibold text-lg mb-4">Redes Sociais</h3>
            <div className="space-y-2">
              <a href="#" className="block text-gray-300 hover:text-[#0cdd00] transition-colors text-sm">
                Instagram
              </a>
              <a href="#" className="block text-gray-300 hover:text-[#0cdd00] transition-colors text-sm">
                Youtube
              </a>
            </div>
          </div>

          <div>
            <div className="w-12 h-0.5 bg-[#0cdd00] mb-2 mt-12 lg:mt-0"></div>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Política de Privacidade
              </a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Termos de Uso
              </a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Política de Reembolso
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 pb-16 mb-8">
          <p className="text-center text-gray-500 text-sm">
            Todos os direitos reservados © 2025 Shopify Payments. | Desenvolvido por{" "}
            <a
              href="https://wa.me/5514998526434?text=Ol%C3%A1%2C%20gostaria%20de%20realizar%20um%20or%C3%A7amento!"
              className="text-[#0cdd00] hover:text-[#0cdd00] transition-all"
              target="_blank"
            >
              Agência Ponto A
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
