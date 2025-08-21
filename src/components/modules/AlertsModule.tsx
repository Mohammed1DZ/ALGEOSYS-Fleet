import { useState } from "react"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, AlertTriangle, CheckCircle, X, MapPin, Clock } from "lucide-react"
import { mockAlerts, mockVehicles } from "@/data/mockData"
import { Alert } from "@/types"
import { toast } from "sonner"

export function AlertsModule() {
  const [alerts, setAlerts] = useState(mockAlerts)

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ))
    toast.success("Alert acknowledged")
  }

  const handleDismissAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
    toast.success("Alert dismissed")
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'theft': return <AlertTriangle className="h-5 w-5 text-red-400" />
      case 'breakdown': return <AlertTriangle className="h-5 w-5 text-orange-400" />
      case 'zone_exit': return <MapPin className="h-5 w-5 text-yellow-400" />
      case 'maintenance': return <AlertTriangle className="h-5 w-5 text-blue-400" />
      case 'fuel_low': return <AlertTriangle className="h-5 w-5 text-orange-400" />
      case 'speed_violation': return <AlertTriangle className="h-5 w-5 text-yellow-400" />
      default: return <Bell className="h-5 w-5 text-gray-400" />
    }
  }

  const getVehicleName = (vehicleId: string) => {
    const vehicle = mockVehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.name} (${vehicle.plateNumber})` : 'Unknown Vehicle'
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now.getTime() - alertTime.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const unacknowledgedAlerts = alerts.filter(alert => !alert.acknowledged)
  const acknowledgedAlerts = alerts.filter(alert => alert.acknowledged)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
            <Bell className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Alerts</h1>
            <p className="text-gray-400">Fleet notifications and warnings</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Badge className="bg-red-500/20 text-red-400">
            {unacknowledgedAlerts.length} Active
          </Badge>
          <Badge className="bg-green-500/20 text-green-400">
            {acknowledgedAlerts.length} Resolved
          </Badge>
        </div>
      </div>

      {/* Active Alerts */}
      {unacknowledgedAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Active Alerts</h2>
          <div className="space-y-4">
            {unacknowledgedAlerts.map((alert) => (
              <CosmicCard 
                key={alert.id} 
                glowColor={alert.severity === 'critical' ? 'red' : alert.severity === 'high' ? 'orange' : 'yellow'} 
                className="p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      {getTypeIcon(alert.type)}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {alert.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white">{alert.message}</h3>
                      
                      <div className="space-y-1 text-sm text-gray-300">
                        <p>Vehicle: {getVehicleName(alert.vehicleId)}</p>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span>{formatTimeAgo(alert.timestamp)}</span>
                          </div>
                          
                          {alert.location && (
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span>{alert.location.address}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button 
                      size="sm" 
                      onClick={() => handleAcknowledgeAlert(alert.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Acknowledge
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDismissAlert(alert.id)}
                      className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CosmicCard>
            ))}
          </div>
        </div>
      )}

      {/* Acknowledged Alerts */}
      {acknowledgedAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Recently Resolved</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {acknowledgedAlerts.map((alert) => (
              <CosmicCard key={alert.id} glowColor="green" className="p-4 opacity-75">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-500/20 text-green-400 text-xs">
                        RESOLVED
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {alert.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    
                    <h4 className="text-sm font-medium text-white">{alert.message}</h4>
                    
                    <div className="text-xs text-gray-400">
                      <p>Vehicle: {getVehicleName(alert.vehicleId)}</p>
                      <p>{formatTimeAgo(alert.timestamp)}</p>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => handleDismissAlert(alert.id)}
                    className="text-gray-400 hover:text-red-400"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CosmicCard>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {alerts.length === 0 && (
        <CosmicCard glowColor="green" className="p-12">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">All Clear!</h3>
            <p className="text-gray-400">No active alerts for your fleet.</p>
          </div>
        </CosmicCard>
      )}
    </div>
  )
}