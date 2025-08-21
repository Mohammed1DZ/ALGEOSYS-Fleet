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
import { Wrench, Plus, Calendar, DollarSign, User, Trash2, Edit } from "lucide-react"
import { mockMaintenanceRecords, mockVehicles } from "@/data/mockData"
import { MaintenanceRecord } from "@/types"
import { toast } from "sonner"

export function MaintenanceModule() {
  const [records, setRecords] = useState(mockMaintenanceRecords)
  const [isAddingRecord, setIsAddingRecord] = useState(false)
  const [editingRecord, setEditingRecord] = useState<MaintenanceRecord | null>(null)

  const [formData, setFormData] = useState({
    vehicleId: '',
    type: 'routine' as const,
    description: '',
    cost: '',
    date: '',
    mechanic: '',
    status: 'scheduled' as const,
    parts: '',
    notes: ''
  })

  const handleAddRecord = () => {
    if (!formData.vehicleId || !formData.description || !formData.date || !formData.mechanic) {
      toast.error("Please fill in all required fields")
      return
    }

    const newRecord: MaintenanceRecord = {
      id: Date.now().toString(),
      vehicleId: formData.vehicleId,
      type: formData.type,
      description: formData.description,
      cost: parseFloat(formData.cost) || 0,
      date: formData.date,
      mechanic: formData.mechanic,
      status: formData.status,
      parts: formData.parts ? formData.parts.split(',').map(p => p.trim()) : [],
      notes: formData.notes
    }

    setRecords([...records, newRecord])
    setFormData({
      vehicleId: '',
      type: 'routine',
      description: '',
      cost: '',
      date: '',
      mechanic: '',
      status: 'scheduled',
      parts: '',
      notes: ''
    })
    setIsAddingRecord(false)
    toast.success("Maintenance record added successfully")
  }

  const handleEditRecord = () => {
    if (!editingRecord) return

    const updatedRecords = records.map(record => 
      record.id === editingRecord.id 
        ? {
            ...editingRecord,
            cost: parseFloat(formData.cost) || editingRecord.cost,
            parts: formData.parts ? formData.parts.split(',').map(p => p.trim()) : editingRecord.parts || []
          }
        : record
    )

    setRecords(updatedRecords)
    setEditingRecord(null)
    setFormData({
      vehicleId: '',
      type: 'routine',
      description: '',
      cost: '',
      date: '',
      mechanic: '',
      status: 'scheduled',
      parts: '',
      notes: ''
    })
    toast.success("Maintenance record updated successfully")
  }

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter(record => record.id !== id))
    toast.success("Maintenance record deleted")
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
      case 'routine': return 'bg-blue-500/20 text-blue-400'
      case 'repair': return 'bg-red-500/20 text-red-400'
      case 'inspection': return 'bg-green-500/20 text-green-400'
      case 'emergency': return 'bg-orange-500/20 text-orange-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getVehicleName = (vehicleId: string) => {
    const vehicle = mockVehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.name} (${vehicle.plateNumber})` : 'Unknown Vehicle'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
            <Wrench className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Maintenance</h1>
            <p className="text-gray-400">Manage vehicle service and repairs</p>
          </div>
        </div>

        <Dialog open={isAddingRecord} onOpenChange={setIsAddingRecord}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Record
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Maintenance Record</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehicle</Label>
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
                <Label>Type</Label>
                <Select value={formData.type} onValueChange={(value: 'routine' | 'repair' | 'inspection' | 'emergency') => setFormData({...formData, type: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="routine">Routine</SelectItem>
                    <SelectItem value="repair">Repair</SelectItem>
                    <SelectItem value="inspection">Inspection</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2 space-y-2">
                <Label>Description</Label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter maintenance description"
                />
              </div>

              <div className="space-y-2">
                <Label>Cost ($)</Label>
                <Input
                  type="number"
                  value={formData.cost}
                  onChange={(e) => setFormData({...formData, cost: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                />
              </div>

              <div className="space-y-2">
                <Label>Mechanic</Label>
                <Input
                  value={formData.mechanic}
                  onChange={(e) => setFormData({...formData, mechanic: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter mechanic name"
                />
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
                <Label>Parts (comma separated)</Label>
                <Input
                  value={formData.parts}
                  onChange={(e) => setFormData({...formData, parts: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Oil filter, Engine oil, Brake pads"
                />
              </div>

              <div className="col-span-2 space-y-2">
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Additional notes..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setIsAddingRecord(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRecord} className="bg-gradient-to-r from-orange-600 to-red-600">
                Add Record
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {records.map((record) => (
          <CosmicCard key={record.id} glowColor="orange" className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white">{record.description}</h3>
                  <p className="text-sm text-gray-400">{getVehicleName(record.vehicleId)}</p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setEditingRecord(record)
                      setFormData({
                        vehicleId: record.vehicleId,
                        type: record.type,
                        description: record.description,
                        cost: record.cost.toString(),
                        date: record.date,
                        mechanic: record.mechanic,
                        status: record.status,
                        parts: record.parts?.join(', ') || '',
                        notes: record.notes || ''
                      })
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteRecord(record.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(record.type)}>
                  {record.type}
                </Badge>
                <Badge className={getStatusColor(record.status)}>
                  {record.status.replace('_', ' ')}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">{record.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">${record.cost.toFixed(2)}</span>
                </div>
                <div className="flex items-center space-x-2 col-span-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">{record.mechanic}</span>
                </div>
              </div>

              {record.parts && record.parts.length > 0 && (
                <div>
                  <p className="text-xs text-gray-400 mb-2">Parts:</p>
                  <div className="flex flex-wrap gap-1">
                    {record.parts.map((part, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {part}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {record.notes && (
                <div>
                  <p className="text-xs text-gray-400 mb-1">Notes:</p>
                  <p className="text-xs text-gray-300">{record.notes}</p>
                </div>
              )}
            </div>
          </CosmicCard>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingRecord} onOpenChange={() => setEditingRecord(null)}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Maintenance Record</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Cost ($)</Label>
              <Input
                type="number"
                value={formData.cost}
                onChange={(e) => setFormData({...formData, cost: e.target.value})}
                className="bg-slate-700 border-slate-600"
                placeholder="0.00"
              />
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
              <Label>Parts (comma separated)</Label>
              <Input
                value={formData.parts}
                onChange={(e) => setFormData({...formData, parts: e.target.value})}
                className="bg-slate-700 border-slate-600"
                placeholder="Oil filter, Engine oil, Brake pads"
              />
            </div>

            <div className="col-span-2 space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="bg-slate-700 border-slate-600"
                placeholder="Additional notes..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={() => setEditingRecord(null)}>
              Cancel
            </Button>
            <Button onClick={handleEditRecord} className="bg-gradient-to-r from-orange-600 to-red-600">
              Update Record
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}