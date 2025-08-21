import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { ReactNode } from "react"

interface CosmicCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
  onClick?: () => void
}

export function CosmicCard({ children, className, glowColor = "blue", onClick }: CosmicCardProps) {
  const glowColors = {
    blue: "shadow-blue-500/20 hover:shadow-blue-500/40 border-blue-500/30",
    orange: "shadow-orange-500/20 hover:shadow-orange-500/40 border-orange-500/30",
    green: "shadow-green-500/20 hover:shadow-green-500/40 border-green-500/30",
    red: "shadow-red-500/20 hover:shadow-red-500/40 border-red-500/30",
    purple: "shadow-purple-500/20 hover:shadow-purple-500/40 border-purple-500/30",
    cyan: "shadow-cyan-500/20 hover:shadow-cyan-500/40 border-cyan-500/30",
  }

  return (
    <Card
      className={cn(
        "relative overflow-hidden backdrop-blur-md bg-slate-900/80",
        "border shadow-lg transition-all duration-500 ease-out",
        "hover:scale-105 hover:shadow-2xl transform-gpu",
        "before:absolute before:inset-0 before:bg-gradient-to-br",
        "before:from-transparent before:via-white/5 before:to-transparent",
        "before:opacity-0 hover:before:opacity-100 before:transition-opacity",
        glowColors[glowColor as keyof typeof glowColors],
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="relative z-10">
        {children}
      </div>
    </Card>
  )
}