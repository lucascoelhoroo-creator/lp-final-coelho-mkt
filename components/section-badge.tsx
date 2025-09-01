import type React from "react"
export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center px-6 py-3 rounded-full relative bg-transparent shadow-[0_0_20px_rgba(51,225,67,0.3)]">
      {/* Complex gradient border */}
      <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-[#33e143] via-white via-[#33e143] via-white to-[#33e143]">
        <div className="w-full h-full rounded-full bg-black"></div>
      </div>
      <span className="relative z-10 text-white font-medium text-sm">{children}</span>
    </div>
  )
}
