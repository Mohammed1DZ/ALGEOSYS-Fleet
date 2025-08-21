import { useState } from "react"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Clock, Car } from "lucide-react"
import { mockVehicles } from "@/data/mockData"

export function GeolocationModule() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400'
      case 'maintenance': return 'bg-orange-500/20 text-orange-400'
      case 'inactive': return 'bg-gray-500/20 text-gray-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
            <MapPin className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Geolocation</h1>
            <p className="text-gray-400">Real-time fleet tracking and monitoring</p>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <CosmicCard glowColor="green" className="p-6">
        <div className="h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center border border-green-500/20">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Interactive Map</h3>
            <p className="text-gray-400 mb-4">Real-time vehicle tracking would appear here</p>
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
              <Navigation className="mr-2 h-4 w-4" />
              Enable Live Tracking
            </Button>
          </div>
        </div>
      </CosmicCard>

      {/* Vehicle List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockVehicles.map((vehicle) => (
          <CosmicCard 
            key={vehicle.id} 
            glowColor={selectedVehicle === vehicle.id ? "green" : "blue"} 
            className="p-6 cursor-pointer"
            onClick={() => setSelectedVehicle(selectedVehicle === vehicle.id ? null : vehicle.id)}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white">{vehicle.name}</h3>
                  <p className="text-sm text-gray-400">{vehicle.plateNumber}</p>
                </div>
                <Badge className={getStatusColor(vehicle.status)}>
                  {vehicle.status}
                </Badge>
              </div>

              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-400" />
                <span className="text-sm text-gray-300">{vehicle.location.address}</span>
              </div>

              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">
                  Last update: {new Date(vehicle.location.lastUpdated).toLocaleTimeString()}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">
                  Driver: {vehicle.driver || 'Unassigned'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Coordinates</p>
                  <p className="text-white text-xs">
                    {vehicle.location.lat.toFixed(4)}, {vehicle.location.lng.toFixed(4)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Mileage</p>
                  <p className="text-white">{vehicle.mileage.toLocaleString()} mi</p>
                </div>
              </div>

              {selectedVehicle === vehicle.id && (
                <div className="pt-4 border-t border-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Navigation className="mr-2 h-4 w-4" />
                      Track Route
                    </Button>
                    <Button size="sm" variant="outline">
                      View History
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CosmicCard>
        ))}
      </div>
    </div>
  )
}