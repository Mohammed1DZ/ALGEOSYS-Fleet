import { useState } from "react"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Plus, Download, Eye, Calendar, Upload, Trash2 } from "lucide-react"
import { mockDocuments, mockVehicles } from "@/data/mockData"
import { Document } from "@/types"
import { toast } from "sonner"

export function LegalDocsModule() {
  const [documents, setDocuments] = useState(mockDocuments)
  const [isAddingDocument, setIsAddingDocument] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)

  const [formData, setFormData] = useState({
    vehicleId: '',
    type: 'insurance' as const,
    name: '',
    expiryDate: '',
    file: null as File | null
  })

  const handleAddDocument = () => {
    if (!formData.name || !formData.type) {
      toast.error("Please fill in all required fields")
      return
    }

    const newDocument: Document = {
      id: Date.now().toString(),
      vehicleId: formData.vehicleId || undefined,
      type: formData.type,
      name: formData.name,
      url: `/docs/${formData.name.toLowerCase().replace(/\s+/g, '_')}.pdf`,
      uploadDate: new Date().toISOString().split('T')[0],
      expiryDate: formData.expiryDate || undefined,
      size: formData.file?.size || 2048576,
      format: 'PDF'
    }

    setDocuments([...documents, newDocument])
    setFormData({
      vehicleId: '',
      type: 'insurance',
      name: '',
      expiryDate: '',
      file: null
    })
    setIsAddingDocument(false)
    toast.success("Document added successfully")
  }

  const handleDeleteDocument = (id: string) => {
    setDocuments(documents.filter(doc => doc.id !== id))
    toast.success("Document deleted")
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'insurance': return 'bg-blue-500/20 text-blue-400'
      case 'registration': return 'bg-green-500/20 text-green-400'
      case 'inspection': return 'bg-yellow-500/20 text-yellow-400'
      case 'declaration': return 'bg-purple-500/20 text-purple-400'
      case 'report': return 'bg-orange-500/20 text-orange-400'
      case 'other': return 'bg-gray-500/20 text-gray-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getVehicleName = (vehicleId?: string) => {
    if (!vehicleId) return 'General Document'
    const vehicle = mockVehicles.find(v => v.id === vehicleId)
    return vehicle ? `${vehicle.name} (${vehicle.plateNumber})` : 'Unknown Vehicle'
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const isExpiringSoon = (expiryDate?: string) => {
    if (!expiryDate) return false
    const expiry = new Date(expiryDate)
    const today = new Date()
    const thirtyDaysFromNow = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000))
    return expiry <= thirtyDaysFromNow
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Legal Documents</h1>
            <p className="text-gray-400">Manage fleet documentation and compliance</p>
          </div>
        </div>

        <Dialog open={isAddingDocument} onOpenChange={setIsAddingDocument}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Document
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Document</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Document Type</Label>
                <Select value={formData.type} onValueChange={(value: 'insurance' | 'registration' | 'inspection' | 'declaration' | 'report' | 'other') => setFormData({...formData, type: value})}>
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="registration">Registration</SelectItem>
                    <SelectItem value="inspection">Inspection</SelectItem>
                    <SelectItem value="declaration">Declaration</SelectItem>
                    <SelectItem value="report">Report</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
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

              <div className="col-span-2 space-y-2">
                <Label>Document Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                  placeholder="Enter document name"
                />
              </div>

              <div className="space-y-2">
                <Label>Expiry Date (Optional)</Label>
                <Input
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                  className="bg-slate-700 border-slate-600"
                />
              </div>

              <div className="space-y-2">
                <Label>Upload File</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="file"
                    accept="/images/FileUpload.jpg"
                    onChange={(e) => setFormData({...formData, file: e.target.files?.[0] || null})}
                    className="bg-slate-700 border-slate-600"
                  />
                  <Upload className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setIsAddingDocument(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddDocument} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                Add Document
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {documents.map((document) => (
          <CosmicCard key={document.id} glowColor="blue" className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white">{document.name}</h3>
                  <p className="text-sm text-gray-400">{getVehicleName(document.vehicleId)}</p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedDocument(document)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteDocument(document.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(document.type)}>
                  {document.type}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {document.format}
                </Badge>
                {document.expiryDate && isExpiringSoon(document.expiryDate) && (
                  <Badge className="bg-red-500/20 text-red-400">
                    Expiring Soon
                  </Badge>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <span className="text-gray-300">Uploaded: {document.uploadDate}</span>
                </div>

                {document.expiryDate && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-orange-400" />
                    <span className="text-gray-300">Expires: {document.expiryDate}</span>
                  </div>
                )}

                <div className="text-xs text-gray-400">
                  Size: {formatFileSize(document.size)}
                </div>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Button>
              </div>
            </div>
          </CosmicCard>
        ))}
      </div>

      {/* Document Viewer Dialog */}
      <Dialog open={!!selectedDocument} onOpenChange={() => setSelectedDocument(null)}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>{selectedDocument?.name}</DialogTitle>
          </DialogHeader>
          <div className="h-96 bg-slate-700 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <FileText className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-300">PDF Viewer would be integrated here</p>
              <p className="text-sm text-gray-400 mt-2">Document: {selectedDocument?.name}</p>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                <Download className="mr-2 h-4 w-4" />
                Download Document
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}