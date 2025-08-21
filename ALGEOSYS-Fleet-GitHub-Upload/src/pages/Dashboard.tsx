import { useState, useRef } from "react"
import { Header } from "@/components/layout/Header"
import { IconModule } from "@/components/ui/icon-module"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { 
  Wrench, 
  MapPin, 
  BarChart3, 
  Calendar, 
  FileText, 
  Bell,
  X,
  Car,
  Fuel,
  Battery,
  AlertTriangle
} from "lucide-react"
import { MaintenanceModule } from "@/components/modules/MaintenanceModule"
import { GeolocationModule } from "@/components/modules/GeolocationModule"
import { DiagnosticsModule } from "@/components/modules/DiagnosticsModule"
import { SchedulingModule } from "@/components/modules/SchedulingModule"
import { LegalDocsModule } from "@/components/modules/LegalDocsModule"
import { AlertsModule } from "@/components/modules/AlertsModule"
import { mockVehicles, mockAlerts } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type ModuleType = null | "maintenance" | "geolocation" | "diagnostics" | "scheduling" | "legal" | "alerts"

export function Dashboard() {
  const [activeModule, setActiveModule] = useState<ModuleType>(null)
  const [isCardVisible, setIsCardVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const modules = [
    {
      key: "maintenance" as const,
      icon: <Wrench />,
      title: "MAINTENANCE",
      subtitle: "Service & Repairs",
      glowColor: "orange",
      component: MaintenanceModule
    },
    {
      key: "geolocation" as const,
      icon: <MapPin />,
      title: "GEOLOCATION",
      subtitle: "Live Tracking",
      glowColor: "green",
      component: GeolocationModule
    },
    {
      key: "diagnostics" as const,
      icon: <BarChart3 />,
      title: "DIAGNOSTICS",
      subtitle: "Health Monitoring",
      glowColor: "cyan",
      component: DiagnosticsModule
    },
    {
      key: "scheduling" as const,
      icon: <Calendar />,
      title: "SCHEDULING",
      subtitle: "Routes & Shifts",
      glowColor: "purple",
      component: SchedulingModule
    },
    {
      key: "legal" as const,
      icon: <FileText />,
      title: "LEGAL DOCS",
      subtitle: "Documents & Reports",
      glowColor: "blue",
      component: LegalDocsModule
    },
    {
      key: "alerts" as const,
      icon: <Bell />,
      title: "ALERTS",
      subtitle: "Notifications",
      glowColor: "red",
      component: AlertsModule
    }
  ]

  const ActiveComponent = activeModule ? modules.find(m => m.key === activeModule)?.component : null
  const activeModuleData = activeModule ? modules.find(m => m.key === activeModule) : null

  const handleModuleClick = (moduleKey: ModuleType) => {
    setActiveModule(moduleKey)
    setIsCardVisible(true)
  }

  const handleCloseCard = () => {
    setIsCardVisible(false)
    setTimeout(() => setActiveModule(null), 300) // Wait for animation to complete
  }

  const activeVehicles = mockVehicles.filter(v => v.status === 'active').length
  const maintenanceVehicles = mockVehicles.filter(v => v.status === 'maintenance').length
  const criticalAlerts = mockAlerts.filter(a => a.severity === 'critical' || a.severity === 'high').length
  const avgFuelLevel = Math.round(mockVehicles.reduce((acc, v) => acc + v.fuelLevel, 0) / mockVehicles.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 relative overflow-hidden">
      {/* Cosmic Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/5 to-blue-900/5 opacity-30" />
      
      {/* Additional cosmic elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Central Layout matching the design */}
        <div className="relative min-h-[80vh] flex items-center justify-center">
          {/* Central Title */}
          <div className="text-center z-10">
            <p className="text-gray-400 text-sm mb-2 tracking-wider">LAUNCHING CREATIVE</p>
            <h1 className="text-6xl md:text-8xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                FLEET
              </span>
              <br />
              <span className="text-white">MANAGEMENT</span>
            </h1>
            
            {/* Launch Button */}
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-12 py-4 text-lg font-medium rounded-full border-2 border-blue-500/30"
              onClick={() => {
                toast.success("Fleet Management System is running!")
              }}
            >
              LAUNCH FLEET MANAGEMENT
            </Button>
          </div>

          {/* Circular Module Icons positioned around center */}
          
          {/* Top Row - Left: Maintenance */}
          <div className="absolute top-8 left-8 md:top-20 md:left-24 lg:left-32">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/30 border-2 border-orange-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-orange-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('maintenance')}
            >
              <Wrench className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-orange-400 mb-2 group-hover:text-orange-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-orange-100 transition-colors">MAINTENANCE</span>
            </div>
          </div>

          {/* Top Row - Right: Diagnostics */}
          <div className="absolute top-8 right-8 md:top-20 md:right-24 lg:right-32">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/30 border-2 border-yellow-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-yellow-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('diagnostics')}
            >
              <BarChart3 className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-yellow-100 transition-colors">DIAGNOSTICS</span>
            </div>
          </div>

          {/* Middle Row - Left: Fleet Overview (Geolocation) */}
          <div className="absolute left-8 top-1/2 transform -translate-y-1/2 md:left-16 lg:left-20">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/30 border-2 border-cyan-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-cyan-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('geolocation')}
            >
              <Car className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-cyan-100 transition-colors">FLEET OVERVIEW</span>
            </div>
          </div>

          {/* Middle Row - Right: Alerts */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 md:right-16 lg:right-20">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/30 border-2 border-orange-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-orange-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('alerts')}
            >
              <Bell className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-orange-400 mb-2 group-hover:text-orange-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-orange-100 transition-colors">ALERTS</span>
            </div>
          </div>

          {/* Bottom Row - Left: Legal Docs */}
          <div className="absolute bottom-8 left-8 md:bottom-20 md:left-24 lg:left-32">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-gray-500/20 to-gray-600/30 border-2 border-gray-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-gray-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('legal')}
            >
              <FileText className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-gray-400 mb-2 group-hover:text-gray-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-gray-100 transition-colors">LEGAL DOCS</span>
            </div>
          </div>

          {/* Bottom Row - Right: Scheduling */}
          <div className="absolute bottom-8 right-8 md:bottom-20 md:right-24 lg:right-32">
            <div 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-gray-500/20 to-gray-600/30 border-2 border-gray-500/50 flex flex-col items-center justify-center cursor-pointer hover:scale-110 hover:border-gray-400/80 transition-all duration-300 cosmic-glow group"
              onClick={() => handleModuleClick('scheduling')}
            >
              <Calendar className="h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 text-gray-400 mb-2 group-hover:text-gray-300 transition-colors" />
              <span className="text-white text-xs md:text-sm lg:text-base font-semibold group-hover:text-gray-100 transition-colors">SCHEDULING</span>
            </div>
          </div>
        </div>

        {/* Card Reveal Overlay */}
        {activeModule && (
          <>
            {/* Dimmed Background Overlay */}
            <div 
              className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
                isCardVisible ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={handleCloseCard}
            />

            {/* Expanding Card */}
            <div
              ref={cardRef}
              className={`fixed inset-4 md:inset-8 z-50 transition-all duration-500 ease-out ${
                isCardVisible 
                  ? 'scale-100 opacity-100' 
                  : 'scale-95 opacity-0'
              }`}
            >
              <CosmicCard 
                glowColor={activeModuleData?.glowColor || "blue"}
                className="h-full bg-slate-900/95 backdrop-blur-xl border-2"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full bg-gradient-to-br ${
                      activeModuleData?.glowColor === 'orange' ? 'from-orange-500/20 to-orange-600/30 border border-orange-500/50' :
                      activeModuleData?.glowColor === 'yellow' ? 'from-yellow-500/20 to-yellow-600/30 border border-yellow-500/50' :
                      activeModuleData?.glowColor === 'cyan' ? 'from-cyan-500/20 to-cyan-600/30 border border-cyan-500/50' :
                      activeModuleData?.glowColor === 'red' ? 'from-red-500/20 to-red-600/30 border border-red-500/50' :
                      activeModuleData?.glowColor === 'gray' ? 'from-gray-500/20 to-gray-600/30 border border-gray-500/50' :
                      activeModuleData?.glowColor === 'purple' ? 'from-purple-500/20 to-purple-600/30 border border-purple-500/50' :
                      'from-blue-500/20 to-blue-600/30 border border-blue-500/50'
                    }`}>
                      {activeModuleData?.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{activeModuleData?.title}</h2>
                      <p className="text-gray-400">{activeModuleData?.subtitle}</p>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCloseCard}
                    className="text-gray-400 hover:text-white hover:bg-slate-800/50 rounded-full"
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>

                {/* Card Content */}
                <div className="flex-1 overflow-auto p-6">
                  {ActiveComponent && <ActiveComponent />}
                </div>
              </CosmicCard>
            </div>
          </>
        )}
      </div>
    </div>
  )
}