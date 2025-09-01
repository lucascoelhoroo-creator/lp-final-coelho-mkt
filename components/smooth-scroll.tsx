"use client"

import { useEffect } from "react"

export default function SmoothScroll() {
  useEffect(() => {
    let isScrolling = false
    let scrollEndTimer: NodeJS.Timeout
    let currentY = 0
    let targetY = 0
    const speed = 0.08 // Velocidade da animação (menor = mais suave)
    let rafId: number

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor
    }

    const updateScroll = () => {
      if (Math.abs(targetY - currentY) < 0.1) {
        currentY = targetY
        isScrolling = false
        return
      }

      currentY = lerp(currentY, targetY, speed)
      window.scrollTo(0, currentY)

      if (isScrolling) {
        rafId = requestAnimationFrame(updateScroll)
      }
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()

      // Calcular nova posição target
      const delta = e.deltaY * 1.5 // Multiplicador para sensibilidade
      targetY = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, targetY + delta))

      // Iniciar animação se não estiver rolando
      if (!isScrolling) {
        isScrolling = true
        currentY = window.scrollY
        updateScroll()
      }

      // Reset timer para parar a animação
      clearTimeout(scrollEndTimer)
      scrollEndTimer = setTimeout(() => {
        isScrolling = false
        cancelAnimationFrame(rafId)
      }, 100)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        e.preventDefault()

        let delta = 0
        switch (e.key) {
          case "ArrowUp":
            delta = -100
            break
          case "ArrowDown":
            delta = 100
            break
          case "PageUp":
            delta = -window.innerHeight * 0.8
            break
          case "PageDown":
          case " ":
            delta = window.innerHeight * 0.8
            break
          case "Home":
            targetY = 0
            break
          case "End":
            targetY = document.documentElement.scrollHeight - window.innerHeight
            break
        }

        if (e.key !== "Home" && e.key !== "End") {
          targetY = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, targetY + delta))
        }

        if (!isScrolling) {
          isScrolling = true
          currentY = window.scrollY
          updateScroll()
        }
      }
    }

    // Inicializar posições
    currentY = window.scrollY
    targetY = currentY

    // Adicionar event listeners
    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("keydown", handleKeyDown, { passive: false })

    // Cleanup
    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("keydown", handleKeyDown)
      cancelAnimationFrame(rafId)
      clearTimeout(scrollEndTimer)
    }
  }, [])

  return null
}
