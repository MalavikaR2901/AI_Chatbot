import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} mins`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function getCrowdStatusColor(status: string): string {
  switch (status) {
    case 'normal':
      return 'bg-green-500';
    case 'moderate':
      return 'bg-yellow-500';
    case 'high':
      return 'bg-orange-500';
    case 'critical':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
}

export function getCrowdStatusText(status: string): string {
  switch (status) {
    case 'normal':
      return 'Normal';
    case 'moderate':
      return 'Moderate';
    case 'high':
      return 'High';
    case 'critical':
      return 'Critical';
    default:
      return 'Unknown';
  }
}

export function calculateCrowdPercentage(current: number, capacity: number): number {
  return Math.round((current / capacity) * 100);
}

export function predictCrowdTrend(historicalData: number[]): 'increasing' | 'decreasing' | 'stable' {
  if (historicalData.length < 2) return 'stable';
  
  const recent = historicalData.slice(-3);
  const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const lastValue = recent[recent.length - 1];
  
  if (lastValue > avg * 1.1) return 'increasing';
  if (lastValue < avg * 0.9) return 'decreasing';
  return 'stable';
}

export function generateQueueNumber(): number {
  return Math.floor(Math.random() * 9000) + 1000;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
