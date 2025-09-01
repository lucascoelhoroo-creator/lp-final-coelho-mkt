"use client"

import { useEffect, useRef, useState } from "react"

export type AnimationType =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scaleUp"
  | "rotateIn"
  | "slideUp"
  | "slideDown"
  | "bounceIn"
  | "flipIn"

export function useScrollAnimation(animationType: AnimationType = "fadeUp", delay = 0, duration = 800) {
  const [isVisible, setIsVisible] = useState(false)
  const [animationPhase, setAnimationPhase] = useState<"hidden" | "entering" | "visible" | "exiting">("hidden")
  const [mobileOptimized, setMobileOptimized] = useState(false) // Initialize as false for SSR consistency
  const ref = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const hasTriggeredRef = useRef(false)

  useEffect(() => {
    const checkMobile = () => {
      return (
        window.innerWidth < 768 ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      )
    }
    setMobileOptimized(checkMobile())
  }, [])

  const optimizedDelay = mobileOptimized ? Math.max(0, delay - 50) : delay
  const optimizedDuration = mobileOptimized ? Math.max(300, duration - 200) : duration

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const triggerThreshold = mobileOptimized ? 0.1 : 0.3

        if (entry.isIntersecting && entry.intersectionRatio > triggerThreshold && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
          }

          setAnimationPhase("entering")

          timeoutRef.current = setTimeout(() => {
            setIsVisible(true)
            setAnimationPhase("visible")
          }, optimizedDelay)
        } else if (!entry.isIntersecting && hasTriggeredRef.current && entry.intersectionRatio < 0.1) {
          setAnimationPhase("exiting")
          setIsVisible(false)

          setTimeout(() => {
            hasTriggeredRef.current = false
            setAnimationPhase("hidden")
          }, optimizedDuration)
        }
      },
      {
        threshold: [0.05, 0.1, 0.3, 0.5],
        rootMargin: mobileOptimized ? "0px 0px 0px 0px" : "0px 0px -10% 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [optimizedDelay, optimizedDuration, mobileOptimized])

  const getAnimationClasses = () => {
    const baseClasses = `transition-all duration-${optimizedDuration} ease-out`

    if (animationPhase === "hidden" || animationPhase === "entering") {
      switch (animationType) {
        case "fadeUp":
          return `${baseClasses} opacity-0 translate-y-8 scale-95`
        case "fadeDown":
          return `${baseClasses} opacity-0 -translate-y-8 scale-95`
        case "fadeLeft":
          return `${baseClasses} opacity-0 translate-x-8 scale-95`
        case "fadeRight":
          return `${baseClasses} opacity-0 -translate-x-8 scale-95`
        case "scaleUp":
          return `${baseClasses} opacity-0 scale-75`
        case "rotateIn":
          return `${baseClasses} opacity-0 rotate-12 scale-90`
        case "slideUp":
          return `${baseClasses} opacity-0 translate-y-12`
        case "slideDown":
          return `${baseClasses} opacity-0 -translate-y-12`
        case "bounceIn":
          return `${baseClasses} opacity-0 scale-50 -translate-y-4`
        case "flipIn":
          return `${baseClasses} opacity-0 rotateX-90 scale-95`
        default:
          return `${baseClasses} opacity-0 translate-y-8`
      }
    }

    if (animationPhase === "exiting") {
      switch (animationType) {
        case "fadeUp":
          return `${baseClasses} opacity-0 -translate-y-4 scale-98`
        case "fadeDown":
          return `${baseClasses} opacity-0 translate-y-4 scale-98`
        case "fadeLeft":
          return `${baseClasses} opacity-0 -translate-x-4 scale-98`
        case "fadeRight":
          return `${baseClasses} opacity-0 translate-x-4 scale-98`
        case "scaleUp":
          return `${baseClasses} opacity-0 scale-95`
        case "rotateIn":
          return `${baseClasses} opacity-0 -rotate-3 scale-98`
        default:
          return `${baseClasses} opacity-0 -translate-y-4 scale-98`
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-0`
  }

  return {
    ref,
    isVisible,
    animationPhase,
    className: getAnimationClasses(),
  }
}

export function useStaggeredAnimation(
  childrenCount: number,
  baseDelay = 100,
  staggerDelay = 150,
  animationType: AnimationType = "fadeUp",
) {
  const [visibleChildren, setVisibleChildren] = useState<boolean[]>(new Array(childrenCount).fill(false))
  const [isTriggered, setIsTriggered] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [mobileOptimized, setMobileOptimized] = useState(false) // Initialize as false for SSR consistency
  const ref = useRef<HTMLDivElement>(null)
  const timeoutsRef = useRef<NodeJS.Timeout[]>([])
  const hasTriggeredRef = useRef(false)

  useEffect(() => {
    const checkMobile = () => {
      return (
        window.innerWidth < 768 ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      )
    }
    setMobileOptimized(checkMobile())
  }, [])

  const optimizedBaseDelay = mobileOptimized ? Math.max(20, baseDelay - 50) : baseDelay
  const optimizedStaggerDelay = mobileOptimized ? Math.max(50, staggerDelay - 75) : staggerDelay

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const triggerThreshold = mobileOptimized ? 0.1 : 0.3

        if (entry.isIntersecting && entry.intersectionRatio > triggerThreshold && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true
          setIsTriggered(true)
          setIsExiting(false)

          timeoutsRef.current.forEach((timeout) => clearTimeout(timeout))
          timeoutsRef.current = []

          for (let i = 0; i < childrenCount; i++) {
            const timeout = setTimeout(
              () => {
                setVisibleChildren((prev) => {
                  const newState = [...prev]
                  newState[i] = true
                  return newState
                })
              },
              optimizedBaseDelay + i * optimizedStaggerDelay,
            )

            timeoutsRef.current.push(timeout)
          }
        } else if (!entry.isIntersecting && hasTriggeredRef.current && entry.intersectionRatio < 0.1) {
          setIsExiting(true)

          timeoutsRef.current.forEach((timeout) => clearTimeout(timeout))
          timeoutsRef.current = []

          const exitDelay = mobileOptimized ? 50 : 100

          for (let i = childrenCount - 1; i >= 0; i--) {
            const timeout = setTimeout(
              () => {
                setVisibleChildren((prev) => {
                  const newState = [...prev]
                  newState[i] = false
                  return newState
                })
              },
              (childrenCount - 1 - i) * exitDelay,
            )

            timeoutsRef.current.push(timeout)
          }

          setTimeout(
            () => {
              hasTriggeredRef.current = false
              setIsTriggered(false)
              setIsExiting(false)
            },
            childrenCount * exitDelay + (mobileOptimized ? 200 : 500),
          )
        }
      },
      {
        threshold: [0.05, 0.1, 0.3, 0.5],
        rootMargin: mobileOptimized ? "0px 0px 0px 0px" : "0px 0px -10% 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      timeoutsRef.current.forEach((timeout) => clearTimeout(timeout))
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [childrenCount, optimizedBaseDelay, optimizedStaggerDelay, mobileOptimized])

  const getChildClassName = (index: number) => {
    const isVisible = visibleChildren[index]
    const duration = mobileOptimized ? 500 : 700
    const baseClasses = `transition-all duration-${duration} ease-out`

    if (!isVisible) {
      if (isExiting) {
        switch (animationType) {
          case "fadeUp":
            return `${baseClasses} opacity-0 -translate-y-3 scale-98`
          case "fadeLeft":
            return `${baseClasses} opacity-0 -translate-x-3 scale-98`
          case "fadeRight":
            return `${baseClasses} opacity-0 translate-x-3 scale-98`
          case "scaleUp":
            return `${baseClasses} opacity-0 scale-95`
          case "rotateIn":
            return `${baseClasses} opacity-0 -rotate-2 scale-98`
          default:
            return `${baseClasses} opacity-0 -translate-y-3 scale-98`
        }
      } else {
        switch (animationType) {
          case "fadeUp":
            return `${baseClasses} opacity-0 translate-y-6 scale-95`
          case "fadeLeft":
            return `${baseClasses} opacity-0 translate-x-6 scale-95`
          case "fadeRight":
            return `${baseClasses} opacity-0 -translate-x-6 scale-95`
          case "scaleUp":
            return `${baseClasses} opacity-0 scale-75`
          case "rotateIn":
            return `${baseClasses} opacity-0 rotate-6 scale-90`
          default:
            return `${baseClasses} opacity-0 translate-y-6`
        }
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-0`
  }

  return {
    ref,
    visibleChildren,
    isTriggered,
    isExiting,
    getChildClassName,
  }
}
