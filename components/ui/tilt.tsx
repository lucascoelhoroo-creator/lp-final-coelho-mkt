"use client"

import type React from "react"
import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

interface TiltProps {
  children: React.ReactNode
  rotationFactor?: number
  isRevese?: boolean
  springOptions?: {
    stiffness: number
    damping: number
    mass: number
  }
  style?: React.CSSProperties
  className?: string
}

export function Tilt({
  children,
  rotationFactor = 10,
  isRevese = false,
  springOptions = { stiffness: 300, damping: 30, mass: 1 },
  style,
  className,
}: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, springOptions)
  const mouseYSpring = useSpring(y, springOptions)

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    isRevese ? [`${rotationFactor}deg`, `-${rotationFactor}deg`] : [`-${rotationFactor}deg`, `${rotationFactor}deg`],
  )
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    isRevese ? [`-${rotationFactor}deg`, `${rotationFactor}deg`] : [`${rotationFactor}deg`, `-${rotationFactor}deg`],
  )

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY: rotateY,
        rotateX: rotateX,
        transformStyle: "preserve-3d",
        ...style,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
