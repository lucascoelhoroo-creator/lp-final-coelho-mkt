import { Play } from "lucide-react"
import type { ReactNode } from "react"

export interface TargetAudienceCardProps {
  title: string | ReactNode // Updated to accept ReactNode for gradient text
  titleColor: string
  items: string[]
  borderColor: string
  backgroundColor?: string
  clipPathType?: "ideal" | "not-for"
}

export function TargetAudienceCard({
  title,
  titleColor,
  items,
  borderColor,
  backgroundColor = "bg-black/40",
  clipPathType = "ideal",
}: TargetAudienceCardProps) {
  const clipPaths = {
    ideal: "polygon(0% 0%, calc(100% - 35px) 0%, 100% 35px, 100% 100%, 35px 100%, 0% calc(100% - 35px))", // cuts top-right and bottom-left
    "not-for": "polygon(35px 0%, 100% 0%, 100% calc(100% - 35px), calc(100% - 35px) 100%, 0% 100%, 0% 35px)", // cuts top-left and bottom-right
  }

  const borderGradients = {
    green: "linear-gradient(45deg, #33e143, white, #33e143, white, #33e143)",
    red: "linear-gradient(45deg, #ef4444, #7f1d1d, #ef4444, #7f1d1d, #ef4444)", // Updated red gradient to use darker red tones
  }

  const isRedCard = borderColor.includes("red") || borderColor.includes("#ef4444")
  const borderGradient = isRedCard ? borderGradients.red : borderGradients.green

  return (
    <div
      className="relative p-8 h-full backdrop-blur-sm"
      style={{
        clipPath: clipPaths[clipPathType],
        boxShadow: isRedCard ? "0 0 20px rgba(239, 68, 68, 0.3)" : "0 0 20px rgba(51, 225, 67, 0.3)",
      }}
    >
      <div
        className="absolute inset-0 p-[2px]"
        style={{
          background: borderGradient,
          clipPath: clipPaths[clipPathType],
        }}
      >
        <div
          className="w-full h-full bg-black relative overflow-hidden"
          style={{
            clipPath: clipPaths[clipPathType],
          }}
        >
          <div
            className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t to-transparent"
            style={{
              background: `linear-gradient(to top, ${isRedCard ? "#ef444410" : "#33e14310"}, transparent)`,
            }}
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full">
        <h3 className="text-2xl font-bold mb-6 font-sans" style={{ color: titleColor }}>
          {title}
        </h3>
        <ul className="space-y-4">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <Play className="w-4 h-4 flex-shrink-0 mt-0.5 fill-current" style={{ color: titleColor }} />
              <span className="text-gray-300 leading-relaxed font-sans">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
