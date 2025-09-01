"use client"

import { useStaggeredAnimation } from "@/hooks/use-scroll-animation"

export function HeroContent() {
  const { ref, getChildClassName, isTriggered, visibleChildren } = useStaggeredAnimation(3, 100, 200, "fadeUp")

  return (
    <div ref={ref} className="space-y-3 sm:space-y-5 md:space-y-6 max-w-lg">
      <h1
        className={`text-2xl sm:text-4xl md:text-5xl font-extralight text-white leading-tight sm:leading-tight font-sans ${getChildClassName(0)}`}
      >
        Transforme seu <span className="italic">ROI</span> negativo e{" "}
        <span className="font-extrabold italic" style={{ color: "#21e100" }}>
          lucre
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          em dólar
        </span>{" "}
        agora!
      </h1>

      <div
        className={`w-12 sm:w-20 md:w-24 h-1 rounded-full mx-auto md:mx-0 ${getChildClassName(1)}`}
        style={{ backgroundColor: "#21e100" }}
      ></div>

      <p
        className={`text-gray-300 text-sm sm:text-lg leading-relaxed sm:leading-relaxed font-sans max-w-xs sm:max-w-md md:max-w-lg mx-auto md:mx-0 ${getChildClassName(2)}`}
      >
        Chega de depender do Brasil.
        <br className="hidden sm:block" />
        <span className="sm:hidden"> </span>
        Comece a gerar ganhos globais,
        <br className="hidden sm:block" />
        <span className="sm:hidden"> </span>
        sem riscos econômicos, mesmo
        <br className="hidden sm:block" />
        <span className="sm:hidden"> </span>
        sem experiência.
      </p>
    </div>
  )
}
