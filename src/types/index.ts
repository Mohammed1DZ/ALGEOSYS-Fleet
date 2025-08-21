export interface User {
  id: string;
  email: string;
  name: string;
  role: 'service_provider' | 'admin' | 'staff';
  permissions: string[];
  company?: string;
  avatar?: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'truck' | 'car' | 'van' | 'motorcycle' | 'bus';
  plateNumber: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  color: string;
  status: 'active' | 'maintenance' | 'inactive';
  location: {
    lat: number;
    lng: number;
    address: string;
    lastUpdated: string;
  };
  driver?: string;
  fuelLevel: number;
  batteryLevel: number;
  mileage: number;
  nextMaintenance: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  type: 'routine' | 'repair' | 'inspection' | 'emergency';
  description: string;
  cost: number;
  date: string;
  mechanic: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  parts?: string[];
  notes?: string;
}

export interface Alert {
  id: string;
  vehicleId: string;
  type: 'theft' | 'breakdown' | 'zone_exit' | 'maintenance' | 'fuel_low' | 'speed_violation';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  acknowledged: boolean;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
}

export interface Document {
  id: string;
  vehicleId?: string;
  type: 'insurance' | 'registration' | 'inspection' | 'declaration' | 'report' | 'other';
  name: string;
  url: string;
  uploadDate: string;
  expiryDate?: string;
  size: number;
  format: string;
}

export interface Schedule {
  id: string;
  type: 'driver_shift' | 'maintenance' | 'delivery' | 'inspection';
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  vehicleId?: string;
  driverId?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  location?: string;
}

export interface Diagnostic {
  id: string;
  vehicleId: string;
  timestamp: string;
  batteryLevel: number;
  fuelLevel: number;
  tirePressure: {
    frontLeft: number;
    frontRight: number;
    rearLeft: number;
    rearRight: number;
  };
  engineTemp: number;
  oilLevel: number;
  faultCodes: string[];
  overallHealth: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
}