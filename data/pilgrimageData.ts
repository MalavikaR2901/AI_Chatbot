import { PilgrimageCenter, CrowdData, EmergencyAlert, SensorData } from '@/types';

export const pilgrimageCenters: PilgrimageCenter[] = [
  {
    id: '1',
    name: 'Somnath Temple',
    location: 'Somnath, Gir Somnath District',
    coordinates: [20.8880, 70.4013],
    capacity: 50000,
    currentCrowd: 32000,
    status: 'moderate',
    waitTime: 45,
    facilities: ['Parking', 'Medical', 'Prasad Counter', 'Cloakroom', 'Wheelchair Access']
  },
  {
    id: '2',
    name: 'Dwarkadhish Temple',
    location: 'Dwarka, Devbhoomi Dwarka District',
    coordinates: [22.2394, 68.9678],
    capacity: 40000,
    currentCrowd: 38000,
    status: 'high',
    waitTime: 90,
    facilities: ['Parking', 'Medical', 'Prasad Counter', 'Cloakroom', 'Drinking Water']
  },
  {
    id: '3',
    name: 'Ambaji Temple',
    location: 'Ambaji, Banaskantha District',
    coordinates: [24.3333, 72.8500],
    capacity: 35000,
    currentCrowd: 15000,
    status: 'normal',
    waitTime: 20,
    facilities: ['Parking', 'Medical', 'Prasad Counter', 'Rest House', 'Wheelchair Access']
  },
  {
    id: '4',
    name: 'Pavagadh Temple',
    location: 'Pavagadh, Panchmahal District',
    coordinates: [22.4833, 73.5333],
    capacity: 30000,
    currentCrowd: 28000,
    status: 'high',
    waitTime: 75,
    facilities: ['Ropeway', 'Medical', 'Prasad Counter', 'Cloakroom', 'Drinking Water']
  }
];

export const generateCrowdData = (hours: number = 24): CrowdData[] => {
  const data: CrowdData[] = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const baseCount = 15000;
    const variation = Math.sin((24 - i) * Math.PI / 12) * 10000;
    const random = Math.random() * 5000;
    
    data.push({
      timestamp: timestamp.toISOString(),
      count: Math.floor(baseCount + variation + random),
      density: Math.random() * 100,
      zone: 'Main Entry'
    });
  }
  
  return data;
};

export const mockEmergencyAlerts: EmergencyAlert[] = [
  {
    id: '1',
    type: 'medical',
    severity: 'medium',
    location: 'Somnath Temple - Main Hall',
    description: 'Elderly pilgrim requires medical assistance',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    status: 'active'
  },
  {
    id: '2',
    type: 'security',
    severity: 'low',
    location: 'Dwarka Temple - Parking Area',
    description: 'Lost child reported',
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    status: 'resolved'
  }
];

export const mockSensorData: SensorData[] = [
  {
    id: 'S001',
    location: 'Somnath - Main Gate',
    type: 'camera',
    value: 85,
    status: 'active',
    lastUpdate: new Date().toISOString()
  },
  {
    id: 'S002',
    location: 'Somnath - Inner Sanctum',
    type: 'counter',
    value: 320,
    status: 'active',
    lastUpdate: new Date().toISOString()
  },
  {
    id: 'S003',
    location: 'Dwarka - Entry Point',
    type: 'camera',
    value: 92,
    status: 'active',
    lastUpdate: new Date().toISOString()
  },
  {
    id: 'S004',
    location: 'Ambaji - Main Hall',
    type: 'thermal',
    value: 45,
    status: 'active',
    lastUpdate: new Date().toISOString()
  }
];

export const festivalCalendar = [
  { date: '2025-11-05', name: 'Diwali', expectedCrowd: 45000 },
  { date: '2025-11-15', name: 'Kartik Purnima', expectedCrowd: 38000 },
  { date: '2025-12-25', name: 'Christmas', expectedCrowd: 25000 },
  { date: '2026-01-14', name: 'Makar Sankranti', expectedCrowd: 42000 },
  { date: '2026-02-26', name: 'Maha Shivaratri', expectedCrowd: 50000 }
];
