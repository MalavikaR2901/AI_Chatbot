'use client';

import { useState, useEffect } from 'react';
import Card, { StatCard } from '@/components/Card';
import Button from '@/components/Button';
import { mockEmergencyAlerts } from '@/data/pilgrimageData';
import { formatDateTime } from '@/lib/utils';

export default function EmergencyPage() {
  const [alerts, setAlerts] = useState(mockEmergencyAlerts);
  const [showReportForm, setShowReportForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    type: 'medical',
    location: '',
    description: ''
  });

  const activeAlerts = alerts.filter(a => a.status === 'active').length;
  const resolvedToday = alerts.filter(a => a.status === 'resolved').length;
  const avgResponseTime = 8;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'medical': return '🏥';
      case 'stampede': return '⚠️';
      case 'fire': return '🔥';
      case 'security': return '🚨';
      default: return '⚡';
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const alert = {
      id: `E${Date.now()}`,
      type: newAlert.type as any,
      severity: 'high' as any,
      location: newAlert.location,
      description: newAlert.description,
      timestamp: new Date().toISOString(),
      status: 'active' as any
    };
    
    setAlerts([alert, ...alerts]);
    setShowReportForm(false);
    setNewAlert({ type: 'medical', location: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Emergency Response Center</h1>
            <p className="text-gray-600">Real-time emergency monitoring and alert management</p>
          </div>
          <Button 
            variant="danger" 
            size="lg"
            onClick={() => setShowReportForm(!showReportForm)}
          >
            🚨 Report Emergency
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Active Alerts"
            value={activeAlerts}
            subtitle="Requires attention"
            icon="🚨"
            trend="stable"
          />
          <StatCard
            title="Resolved Today"
            value={resolvedToday}
            subtitle="Successfully handled"
            icon="✅"
          />
          <StatCard
            title="Avg Response Time"
            value={`${avgResponseTime} min`}
            subtitle="Emergency response"
            icon="⏱️"
            trend="down"
          />
          <StatCard
            title="Medical Teams"
            value="12"
            subtitle="On standby"
            icon="🏥"
          />
        </div>

        {/* Report Form */}
        {showReportForm && (
          <Card title="Report Emergency" subtitle="Provide details about the emergency situation" className="mb-6 border-2 border-red-500">
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Emergency Type *
                </label>
                <select
                  value={newAlert.type}
                  onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="medical">Medical Emergency</option>
                  <option value="stampede">Stampede Risk</option>
                  <option value="fire">Fire Incident</option>
                  <option value="security">Security Threat</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={newAlert.location}
                  onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="e.g., Somnath Temple - Main Hall"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={newAlert.description}
                  onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Provide detailed information about the emergency"
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" variant="danger" size="lg" className="flex-1">
                  Submit Emergency Report
                </Button>
                <Button 
                  type="button" 
                  variant="secondary" 
                  size="lg"
                  onClick={() => setShowReportForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Emergency Contacts */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-red-50 border-2 border-red-200 text-center">
            <div className="text-4xl mb-2">🚨</div>
            <h3 className="font-bold text-gray-900 mb-1">Emergency</h3>
            <p className="text-3xl font-bold text-red-600">108</p>
          </Card>
          <Card className="bg-blue-50 border-2 border-blue-200 text-center">
            <div className="text-4xl mb-2">👮</div>
            <h3 className="font-bold text-gray-900 mb-1">Police</h3>
            <p className="text-3xl font-bold text-blue-600">100</p>
          </Card>
          <Card className="bg-green-50 border-2 border-green-200 text-center">
            <div className="text-4xl mb-2">🏥</div>
            <h3 className="font-bold text-gray-900 mb-1">Ambulance</h3>
            <p className="text-3xl font-bold text-green-600">102</p>
          </Card>
          <Card className="bg-orange-50 border-2 border-orange-200 text-center">
            <div className="text-4xl mb-2">🔥</div>
            <h3 className="font-bold text-gray-900 mb-1">Fire</h3>
            <p className="text-3xl font-bold text-orange-600">101</p>
          </Card>
        </div>

        {/* Active Alerts */}
        <Card title="Active Emergency Alerts" subtitle="Real-time emergency situations" className="mb-6">
          <div className="space-y-4">
            {alerts.filter(a => a.status === 'active').length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <div className="text-5xl mb-4">✅</div>
                <p className="text-lg font-semibold">No Active Emergencies</p>
                <p className="text-sm">All systems operational</p>
              </div>
            ) : (
              alerts.filter(a => a.status === 'active').map((alert) => (
                <div 
                  key={alert.id}
                  className="border-l-4 border-red-500 bg-red-50 p-4 rounded-r-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{getTypeIcon(alert.type)}</span>
                        <div>
                          <h4 className="font-bold text-gray-900 capitalize">
                            {alert.type} Emergency
                          </h4>
                          <p className="text-sm text-gray-600">{alert.location}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-white text-xs uppercase ${getSeverityColor(alert.severity)}`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
                      <p className="text-xs text-gray-500">
                        Reported: {formatDateTime(alert.timestamp)}
                      </p>
                    </div>
                    <div className="ml-4 flex flex-col gap-2">
                      <Button 
                        size="sm" 
                        variant="success"
                        onClick={() => {
                          setAlerts(alerts.map(a => 
                            a.id === alert.id ? { ...a, status: 'resolved' as any } : a
                          ));
                        }}
                      >
                        Mark Resolved
                      </Button>
                      <Button size="sm" variant="secondary">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Resolved Alerts */}
        <Card title="Recently Resolved" subtitle="Successfully handled emergencies">
          <div className="space-y-3">
            {alerts.filter(a => a.status === 'resolved').map((alert) => (
              <div 
                key={alert.id}
                className="border-l-4 border-green-500 bg-green-50 p-4 rounded-r-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xl">{getTypeIcon(alert.type)}</span>
                      <div>
                        <h4 className="font-semibold text-gray-900 capitalize">
                          {alert.type} Emergency - Resolved
                        </h4>
                        <p className="text-sm text-gray-600">{alert.location}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
                    <p className="text-xs text-gray-500">
                      Reported: {formatDateTime(alert.timestamp)}
                    </p>
                  </div>
                  <span className="ml-4 text-green-600 text-2xl">✓</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Emergency Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <Card title="Medical Facilities">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-green-500">●</span>
                <span>4 Medical Posts Active</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">●</span>
                <span>12 Ambulances on Standby</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">●</span>
                <span>24/7 Emergency Doctors</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">●</span>
                <span>First Aid Kits at All Centers</span>
              </li>
            </ul>
          </Card>

          <Card title="Security Personnel">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-blue-500">●</span>
                <span>150+ Security Staff Deployed</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">●</span>
                <span>Police Control Rooms Active</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">●</span>
                <span>CCTV Monitoring 24/7</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">●</span>
                <span>Rapid Response Teams Ready</span>
              </li>
            </ul>
          </Card>

          <Card title="Safety Measures">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-orange-500">●</span>
                <span>Fire Extinguishers at Key Points</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">●</span>
                <span>Emergency Exit Routes Marked</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">●</span>
                <span>Public Announcement Systems</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-500">●</span>
                <span>Crowd Control Barriers</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
