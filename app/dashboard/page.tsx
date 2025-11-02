'use client';

import { useState, useEffect } from 'react';
import Card, { StatCard } from '@/components/Card';
import { pilgrimageCenters, generateCrowdData, mockSensorData } from '@/data/pilgrimageData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getCrowdStatusColor, getCrowdStatusText } from '@/lib/utils';

export default function Dashboard() {
  const [crowdData, setCrowdData] = useState(generateCrowdData(24));
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setCrowdData(generateCrowdData(24));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const totalCurrent = pilgrimageCenters.reduce((sum, center) => sum + center.currentCrowd, 0);
  const totalCapacity = pilgrimageCenters.reduce((sum, center) => sum + center.capacity, 0);
  const utilizationRate = Math.round((totalCurrent / totalCapacity) * 100);

  const centerDistribution = pilgrimageCenters.map(center => ({
    name: center.name.split(' ')[0],
    value: center.currentCrowd,
    percentage: Math.round((center.currentCrowd / center.capacity) * 100)
  }));

  const COLORS = ['#FF9933', '#FF8800', '#FF6600', '#FF5500'];

  const hourlyData = crowdData.slice(-12).map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    count: item.count,
    density: item.density
  }));

  const activeSensors = mockSensorData.filter(s => s.status === 'active').length;
  const totalSensors = mockSensorData.length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Real-time crowd monitoring and analytics</p>
          <p className="text-sm text-gray-500 mt-2">Last updated: {currentTime.toLocaleString('en-IN')}</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Pilgrims"
            value={totalCurrent.toLocaleString()}
            subtitle={`${utilizationRate}% capacity`}
            icon="👥"
            trend="stable"
          />
          <StatCard
            title="Active Centers"
            value={pilgrimageCenters.length}
            subtitle="All operational"
            icon="🕉️"
          />
          <StatCard
            title="IoT Sensors"
            value={`${activeSensors}/${totalSensors}`}
            subtitle="Active monitoring"
            icon="📡"
          />
          <StatCard
            title="System Status"
            value="Optimal"
            subtitle="All systems operational"
            icon="✅"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card title="Crowd Trend (Last 12 Hours)" subtitle="Real-time pilgrim count">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#FF9933" strokeWidth={2} name="Pilgrim Count" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Center-wise Distribution" subtitle="Current crowd distribution">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={centerDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {centerDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card title="Capacity Utilization" subtitle="Current vs maximum capacity">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pilgrimageCenters.map(c => ({
                name: c.name.split(' ')[0],
                current: c.currentCrowd,
                capacity: c.capacity
              }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" fill="#FF9933" name="Current" />
                <Bar dataKey="capacity" fill="#E0E0E0" name="Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Wait Time Analysis" subtitle="Average wait times by center">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pilgrimageCenters.map(c => ({
                name: c.name.split(' ')[0],
                waitTime: c.waitTime
              }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="waitTime" fill="#FF6600" name="Wait Time (mins)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Live Center Status */}
        <Card title="Live Center Status" subtitle="Real-time monitoring of all pilgrimage centers" className="mb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Center</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Current Crowd</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Capacity</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Wait Time</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pilgrimageCenters.map((center) => (
                  <tr key={center.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{center.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{center.location}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{center.currentCrowd.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{center.capacity.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{center.waitTime} mins</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-white text-xs ${getCrowdStatusColor(center.status)}`}>
                        {getCrowdStatusText(center.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* IoT Sensor Status */}
        <Card title="IoT Sensor Network" subtitle="Real-time sensor monitoring">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockSensorData.map((sensor) => (
              <div key={sensor.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">{sensor.id}</span>
                  <span className={`w-3 h-3 rounded-full ${sensor.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>
                <p className="text-xs text-gray-600 mb-2">{sensor.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 uppercase">{sensor.type}</span>
                  <span className="text-lg font-bold text-gray-900">{sensor.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
