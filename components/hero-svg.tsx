"use client"

import { useState, useEffect } from "react"

export function HeroSvg() {
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updateScreenSize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateScreenSize()

    window.addEventListener("resize", updateScreenSize)
    return () => window.removeEventListener("resize", updateScreenSize)
  }, [])

  const is1360x768 = screenSize.width === 1360 && screenSize.height === 768

  const getSvgSize = () => {
    if (is1360x768) {
      return "w-[700px] h-[700px]"
    }
    return `
      w-[600px] h-[600px] 
      sm:w-[400px] sm:h-[400px] 
      md:w-[500px] md:h-[500px] 
      lg:w-[700px] lg:h-[700px] 
      xl:w-[900px] xl:h-[900px] 
      2xl:w-[1000px] 2xl:h-[1000px]
    `
  }

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20 md:z-20 max-md:z-30 overflow-hidden">
      <div
        className="
          mr-[-550px] md:mr-0 
          absolute right-1/3 top-1/2 -translate-y-1/2 translate-x-1/2 
          md:right-1/3 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 
          max-md:left-1/2 max-md:bottom-1/4 max-md:-translate-x-1/2 max-md:translate-y-1/2 
          max-md:top-[20%]   <!-- 👈 aqui você controla a altura só no mobile -->
        "
      >
        <div
          className={`
            ${getSvgSize()}
            flex items-center justify-center
          `}
        >
          <img src="/COELHO_GERAL.svg" alt="Coelho" className="w-full h-full object-contain" />
        </div>
      </div>
    </div>
  )
}
