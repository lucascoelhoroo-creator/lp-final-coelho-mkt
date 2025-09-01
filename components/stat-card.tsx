import type React from "react"
interface StatCardProps {
  icon: React.ReactNode
  title: string
  subtitle: string
}

export function StatCard({ icon, title, subtitle }: StatCardProps) {
  return (
    <div className="text-center p-6">
      <div className="mb-4 text-[#33e143] flex justify-center">{icon}</div>
      <h4 className="text-lg font-bold text-[#33e143] mb-2">{title}</h4>
      <p className="text-gray-400 text-sm">{subtitle}</p>
    </div>
  )
}
