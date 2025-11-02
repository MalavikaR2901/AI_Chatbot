export interface PilgrimageCenter {
  id: string;
  name: string;
  location: string;
  coordinates: [number, number];
  capacity: number;
  currentCrowd: number;
  status: 'normal' | 'moderate' | 'high' | 'critical';
  waitTime: number;
  facilities: string[];
}

export interface CrowdData {
  timestamp: string;
  count: number;
  density: number;
  zone: string;
}

export interface QueueBooking {
  id: string;
  pilgrimName: string;
  phone: string;
  center: string;
  slotTime: string;
  queueNumber: number;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
}

export interface EmergencyAlert {
  id: string;
  type: 'medical' | 'stampede' | 'fire' | 'security';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  description: string;
  timestamp: string;
  status: 'active' | 'resolved';
}

export interface TrafficData {
  route: string;
  congestionLevel: number;
  estimatedTime: number;
  parkingAvailable: number;
}

export interface PredictionData {
  date: string;
  predictedCrowd: number;
  confidence: number;
  factors: string[];
}

export interface SensorData {
  id: string;
  location: string;
  type: 'camera' | 'counter' | 'thermal';
  value: number;
  status: 'active' | 'inactive';
  lastUpdate: string;
}
