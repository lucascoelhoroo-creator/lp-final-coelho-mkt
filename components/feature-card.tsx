import type React from "react"

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  titleColor?: string
}

export function FeatureCard({ icon, title, description, titleColor = "#33e143" }: FeatureCardProps) {
  return (
    <div
      className="relative p-8 h-full backdrop-blur-sm"
      style={{
        clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
        boxShadow:
          "0 0 20px rgba(51, 225, 67, 0.3), -10px 0 30px rgba(51, 225, 67, 0.2), 10px 0 30px rgba(51, 225, 67, 0.2)",
      }}
    >
      <div
        className="absolute inset-0 p-[2px] bg-gradient-to-r from-[#33e143] via-white via-[#33e143] via-white to-[#33e143]"
        style={{
          clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
        }}
      >
        <div
          className="w-full h-full bg-black relative overflow-hidden"
          style={{
            clipPath: "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)",
          }}
        >
          {/* Subtle bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#33e143]/10 to-transparent"></div>
        </div>
      </div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-6 text-[#33e143]">{icon}</div>
        <h3 className="text-xl font-bold mb-4" style={{ color: titleColor }}>
          {title}
        </h3>
        <p className="text-gray-300 leading-relaxed flex-1">{description}</p>
      </div>
    </div>
  )
}
