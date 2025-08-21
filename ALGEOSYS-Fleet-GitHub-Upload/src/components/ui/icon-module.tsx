import { cn } from "@/lib/utils"
import { CosmicCard } from "./cosmic-card"
import { ReactNode } from "react"

interface IconModuleProps {
  icon: ReactNode
  title: string
  subtitle?: string
  glowColor?: string
  onClick?: () => void
  className?: string
}

export function IconModule({ icon, title, subtitle, glowColor = "blue", onClick, className }: IconModuleProps) {
  return (
    <CosmicCard
      glowColor={glowColor}
      onClick={onClick}
      className={cn("p-6 text-center group", className)}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center",
            "bg-gradient-to-br from-slate-800 to-slate-900",
            "border-2 transition-all duration-300",
            "group-hover:scale-110 group-hover:rotate-3",
            glowColor === "orange" && "border-orange-500/50 shadow-orange-500/30",
            glowColor === "blue" && "border-blue-500/50 shadow-blue-500/30",
            glowColor === "green" && "border-green-500/50 shadow-green-500/30",
            glowColor === "red" && "border-red-500/50 shadow-red-500/30",
            glowColor === "purple" && "border-purple-500/50 shadow-purple-500/30",
            glowColor === "cyan" && "border-cyan-500/50 shadow-cyan-500/30",
          )}>
            <div className="text-3xl text-white">
              {icon}
            </div>
          </div>
          <div className={cn(
            "absolute inset-0 rounded-full blur-xl opacity-0",
            "group-hover:opacity-30 transition-opacity duration-300",
            glowColor === "orange" && "bg-orange-500",
            glowColor === "blue" && "bg-blue-500",
            glowColor === "green" && "bg-green-500",
            glowColor === "red" && "bg-red-500",
            glowColor === "purple" && "bg-purple-500",
            glowColor === "cyan" && "bg-cyan-500",
          )} />
        </div>
        
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-white tracking-wide">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-gray-400">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </CosmicCard>
  )
}