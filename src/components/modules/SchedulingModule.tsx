import { useState } from "react"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Plus, Clock, MapPin, User, Trash2, Edit } from "lucide-react"
import { mockSchedules, mockVehicles } from "@/data/mockData"
import { Schedule } from "@/types"
import { toast } from "sonner"

export function SchedulingModule() {
  const [schedules, setSchedules] = useState(mockSchedules)
  const [isAddingSchedule, setIsAddingSchedule] = useState(false)
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null)

  const [formData, setFormData] = useState({
    type: 'driver_shift' as const,
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    vehicleId: '',
    driverId: '',
    status: 'scheduled' as const,
    location: ''
  })

  const handleAddSchedule = () => {
    if (!formData.title || !formData.startTime || !formData.endTime) {
      toast.error("Please fill in all required fields")
      return
    }

    const newSchedule: Schedule = {
      id: Date.now().toString(),
      type: formData.type,
      title: formData.title,
      description: formData.description,
      startTime: formData.startTime,
      endTime: formData.endTime,
      vehicleId: formData.vehicleId || undefined,
      driverId: formData.driverId || undefined,
      status: formData.status,
      location: formData.location || undefined
    }

    setSchedules([...schedules, newSchedule])
    setFormData({
      type: 'driver_shift',
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      vehicleId: '',
      driverId: '',
      status: 'scheduled',
      location: ''
    })
    setIsAddingSchedule(false)
    toast.success("Schedule added successfully")
  }

  const handleDeleteSchedule = (id: string) => {
    setSchedules(schedules.filter(schedule => schedule.id !== id))
    toast.success("Schedule deleted")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400'
      case 'in_progress': return 'bg-orange-500/20 text-orange-400'
      case 'scheduled': return 'bg-blue-500/20 text-blue-400'
      case 'cancelled': return 'bg-red-500/20 text-red-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'driver_shift': return 'bg-blue-500/20 text-blue-400'
      case 'maintenance': return 'bg-orange-500/20 text-orange-400'
      case 'delivery': return 'bg-green-500/20 text-green-400'
      case 'inspection': return 'bg-purple-500/20 text-purple-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getVehicleName = (vehicleId?: string) => {
    if (!vehicleId) return 'No vehicle assigned'
    const vehicle = mockVehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.name} (${vehicle.plateNumber})` : 'Unknown Vehicle'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Scheduling</h1>
            <p className="text-gray-400">Manage shifts, routes, and appointments</p>
          </div>
        </div>

        <Dialog open={isAddingSchedule} onOpenChange={setIsAddingSchedule}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Schedule
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Schedule</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={formData.type} onValueChange={(value: 'driver_shift' | 'maintenance' | 'delivery' | 'inspection') => setFormData({...formData, type: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="driver_shift">Driver Shift</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="delivery">Delivery</SelectItem>
                    <SelectItem value="inspection">Inspection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value: 'scheduled' | 'in_progress' | 'completed' | 'cancelled') => setFormData({...formData, status: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2 space-y-2">
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter schedule title"
                />
              </div>

              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                />
              </div>

              <div className="space-y-2">
                <Label>End Time</Label>
                <Input
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                />
              </div>

              <div className="space-y-2">
                <Label>Vehicle (Optional)</Label>
                <Select value={formData.vehicleId} onValueChange={(value) => setFormData({...formData, vehicleId: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {mockVehicles.map(vehicle => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.name} ({vehicle.plateNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Driver ID (Optional)</Label>
                <Input
                  value={formData.driverId}
                  onChange={(e) => setFormData({...formData, driverId: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter driver ID"
                />
              </div>

              <div className="col-span-2 space-y-2">
                <Label>Location (Optional)</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter location"
                />
              </div>

              <div className="col-span-2 space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Additional details..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setIsAddingSchedule(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddSchedule} className="bg-gradient-to-r from-purple-600 to-indigo-600">
                Add Schedule
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Schedules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {schedules.map((schedule) => (
          <CosmicCard key={schedule.id} glowColor="purple" className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white">{schedule.title}</h3>
                  {schedule.description && (
                    <p className="text-sm text-gray-400">{schedule.description}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      // Edit functionality would go here
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteSchedule(schedule.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(schedule.type)}>
                  {schedule.type.replace('_', ' ')}
                </Badge>
                <Badge className={getStatusColor(schedule.status)}>
                  {schedule.status.replace('_', ' ')}
                </Badge>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-400" />
                  <span className="text-gray-300">
                    {new Date(schedule.startTime).toLocaleString()} - {new Date(schedule.endTime).toLocaleTimeString()}
                  </span>
                </div>

                {schedule.location && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-green-400" />
                    <span className="text-gray-300">{schedule.location}</span>
                  </div>
                )}

                {schedule.driverId && (
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-purple-400" />
                    <span className="text-gray-300">Driver: {schedule.driverId}</span>
                  </div>
                )}

                <div className="text-xs text-gray-400">
                  Vehicle: {getVehicleName(schedule.vehicleId)}
                </div>
              </div>
            </div>
          </CosmicCard>
        ))}
      </div>
    </div>
  )
}