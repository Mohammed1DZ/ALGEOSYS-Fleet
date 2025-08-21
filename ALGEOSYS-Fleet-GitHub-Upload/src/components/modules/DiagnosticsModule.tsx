import { CosmicCard } from "@/components/ui/cosmic-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Battery, Fuel, Thermometer, Droplets, AlertTriangle } from "lucide-react"
import { mockDiagnostics, mockVehicles } from "@/data/mockData"

export function DiagnosticsModule() {
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'bg-green-500/20 text-green-400'
      case 'good': return 'bg-blue-500/20 text-blue-400'
      case 'fair': return 'bg-yellow-500/20 text-yellow-400'
      case 'poor': return 'bg-orange-500/20 text-orange-400'
      case 'critical': return 'bg-red-500/20 text-red-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getVehicleName = (vehicleId: string) => {
    const vehicle = mockVehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.name} (${vehicle.plateNumber})` : 'Unknown Vehicle'
  }

  const getTirePressureStatus = (pressure: number) => {
    if (pressure >= 32) return { color: 'text-green-400', status: 'Good' }
    if (pressure >= 28) return { color: 'text-yellow-400', status: 'Low' }
    return { color: 'text-red-400', status: 'Critical' }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Diagnostics</h1>
            <p className="text-gray-400">Vehicle health monitoring and analysis</p>
          </div>
        </div>
      </div>

      {/* Diagnostics Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {mockDiagnostics.map((diagnostic) => (
          <CosmicCard key={diagnostic.id} glowColor="cyan" className="p-6">
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white">{getVehicleName(diagnostic.vehicleId)}</h3>
                  <p className="text-sm text-gray-400">
                    Last scan: {new Date(diagnostic.timestamp).toLocaleString()}
                  </p>
                </div>
                <Badge className={getHealthColor(diagnostic.overallHealth)}>
                  {diagnostic.overallHealth}
                </Badge>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Battery className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-gray-300">Battery</span>
                  </div>
                  <Progress value={diagnostic.batteryLevel} className="h-2" />
                  <p className="text-xs text-gray-400">{diagnostic.batteryLevel}%</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Fuel className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-300">Fuel</span>
                  </div>
                  <Progress value={diagnostic.fuelLevel} className="h-2" />
                  <p className="text-xs text-gray-400">{diagnostic.fuelLevel}%</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="h-4 w-4 text-orange-400" />
                    <span className="text-sm text-gray-300">Engine Temp</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={(diagnostic.engineTemp / 250) * 100} className="h-2 flex-1" />
                    <span className="text-xs text-gray-400">{diagnostic.engineTemp}°F</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Droplets className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-gray-300">Oil Level</span>
                  </div>
                  <Progress value={diagnostic.oilLevel} className="h-2" />
                  <p className="text-xs text-gray-400">{diagnostic.oilLevel}%</p>
                </div>
              </div>

              {/* Tire Pressure */}
              <div>
                <h4 className="text-sm font-medium text-white mb-3">Tire Pressure (PSI)</h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(diagnostic.tirePressure).map(([position, pressure]) => {
                    const status = getTirePressureStatus(pressure)
                    return (
                      <div key={position} className="bg-slate-800/50 rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-400 capitalize">
                            {position.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <span className={`text-sm font-medium ${status.color}`}>
                            {pressure} PSI
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{status.status}</div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Fault Codes */}
              {diagnostic.faultCodes.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                    <h4 className="text-sm font-medium text-white">Fault Codes</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {diagnostic.faultCodes.map((code, index) => (
                      <Badge key={index} className="bg-red-500/20 text-red-400">
                        {code}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {diagnostic.faultCodes.length === 0 && (
                <div className="flex items-center space-x-2 text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">No fault codes detected</span>
                </div>
              )}
            </div>
          </CosmicCard>
        ))}
      </div>
    </div>
  )
}