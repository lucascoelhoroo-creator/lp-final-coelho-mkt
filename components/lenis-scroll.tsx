"use client"

import { useEffect } from "react"

declare const Lenis: any

declare global {
  interface Window {
    lenis?: any
  }
}

export default function LenisScroll() {
  useEffect(() => {
    // Carregar Lenis via CDN
    const script = document.createElement("script")
    script.src = "https://cdn.jsdelivr.net/gh/studio-freight/lenis@1/bundled/lenis.min.js"
    script.async = true

    script.onload = () => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        mouseMultiplier: 0.8,
        smoothTouch: true,
        touchMultiplier: 0.6,
        infinite: false,
        lerp: 0.1,
        wheelMultiplier: 0.8,
        normalizeWheel: true,
        syncTouch: true,
        touchInertiaMultiplier: 12,
        autoResize: true,
        prevent: (node: any) => node.tagName === "INPUT" || node.tagName === "TEXTAREA",
      })

      window.lenis = lenis

      let rafId: number

      function raf(time: number) {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }

      rafId = requestAnimationFrame(raf)

      const scrollToTopOnLoad = () => {
        setTimeout(() => {
          lenis.scrollTo(0, { immediate: true })
        }, 100)
      }

      scrollToTopOnLoad()

      const handleVisibilityChange = () => {
        if (!document.hidden) {
          setTimeout(() => {
            lenis.scrollTo(0, { immediate: true })
          }, 100)
        }
      }

      document.addEventListener("visibilitychange", handleVisibilityChange)

      return () => {
        if (rafId) {
          cancelAnimationFrame(rafId)
        }
        document.removeEventListener("visibilitychange", handleVisibilityChange)
        window.lenis = undefined
        lenis.destroy()
      }
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return null
}
