'use client';

import { useState } from 'react';
import Card, { StatCard } from '@/components/Card';
import Button from '@/components/Button';
import { pilgrimageCenters } from '@/data/pilgrimageData';
import { generateQueueNumber } from '@/lib/utils';

export default function QueuePage() {
  const [selectedCenter, setSelectedCenter] = useState('');
  const [pilgrimName, setPilgrimName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [booking, setBooking] = useState<any>(null);
  const [showForm, setShowForm] = useState(true);

  const timeSlots = [
    '06:00 AM - 08:00 AM',
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 02:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const center = pilgrimageCenters.find(c => c.id === selectedCenter);
    const queueNumber = generateQueueNumber();
    
    const newBooking = {
      id: `BK${Date.now()}`,
      pilgrimName,
      phone,
      center: center?.name || '',
      centerLocation: center?.location || '',
      date: selectedDate,
      slotTime: selectedSlot,
      queueNumber,
      status: 'confirmed',
      bookingTime: new Date().toISOString()
    };
    
    setBooking(newBooking);
    setShowForm(false);
  };

  const handleNewBooking = () => {
    setBooking(null);
    setShowForm(true);
    setPilgrimName('');
    setPhone('');
    setSelectedCenter('');
    setSelectedDate('');
    setSelectedSlot('');
  };

  const totalBookings = 1247;
  const activeQueues = pilgrimageCenters.length;
  const avgWaitTime = 35;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Smart Queue Management</h1>
          <p className="text-gray-600">Book your darshan slot and skip the long queues</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Today's Bookings"
            value={totalBookings}
            subtitle="Across all centers"
            icon="📋"
          />
          <StatCard
            title="Active Queues"
            value={activeQueues}
            subtitle="All centers operational"
            icon="⏳"
          />
          <StatCard
            title="Avg Wait Time"
            value={`${avgWaitTime} min`}
            subtitle="With queue booking"
            icon="⏱️"
            trend="down"
          />
          <StatCard
            title="Success Rate"
            value="98%"
            subtitle="On-time darshan"
            icon="✅"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            {showForm ? (
              <Card title="Book Your Queue Slot" subtitle="Fill in your details to reserve your darshan time">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pilgrim Name *
                    </label>
                    <input
                      type="text"
                      value={pilgrimName}
                      onChange={(e) => setPilgrimName(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      pattern="[0-9]{10}"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                      placeholder="10-digit mobile number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Pilgrimage Center *
                    </label>
                    <select
                      value={selectedCenter}
                      onChange={(e) => setSelectedCenter(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    >
                      <option value="">Choose a center</option>
                      {pilgrimageCenters.map((center) => (
                        <option key={center.id} value={center.id}>
                          {center.name} - {center.location}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Date *
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Time Slot *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-4 py-3 rounded-lg border-2 transition-all ${
                            selectedSlot === slot
                              ? 'border-saffron-500 bg-saffron-50 text-saffron-700 font-semibold'
                              : 'border-gray-300 hover:border-saffron-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button type="submit" size="lg" className="flex-1">
                      Confirm Booking
                    </Button>
                    <Button type="button" variant="secondary" size="lg" onClick={handleNewBooking}>
                      Reset
                    </Button>
                  </div>
                </form>
              </Card>
            ) : (
              <Card title="Booking Confirmed!" subtitle="Your queue slot has been reserved">
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-green-600 mb-6">
                    Booking Successful!
                  </h3>
                  
                  <div className="bg-gradient-to-r from-saffron-500 to-orange-600 text-white rounded-lg p-8 mb-6">
                    <p className="text-sm mb-2">Your Queue Number</p>
                    <p className="text-5xl font-bold mb-4">{booking.queueNumber}</p>
                    <p className="text-sm">Booking ID: {booking.id}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 text-left space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-semibold">{booking.pilgrimName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mobile:</span>
                      <span className="font-semibold">{booking.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Center:</span>
                      <span className="font-semibold">{booking.center}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold">
                        {new Date(booking.date).toLocaleDateString('en-IN', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time Slot:</span>
                      <span className="font-semibold">{booking.slotTime}</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-left">
                    <p className="font-semibold text-blue-900 mb-2">📱 Important Instructions:</p>
                    <ul className="list-disc list-inside space-y-1 text-blue-800">
                      <li>Please arrive 15 minutes before your slot time</li>
                      <li>Carry a valid ID proof for verification</li>
                      <li>Show this queue number at the entry gate</li>
                      <li>SMS confirmation sent to {booking.phone}</li>
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={handleNewBooking} size="lg" className="flex-1">
                      Book Another Slot
                    </Button>
                    <Button variant="secondary" size="lg" onClick={() => window.print()}>
                      Print Receipt
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <Card title="How It Works" className="bg-gradient-to-br from-saffron-50 to-orange-50">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-saffron-500 text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Book Your Slot</h4>
                    <p className="text-sm text-gray-600">Choose your preferred date and time</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-saffron-500 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Get Queue Number</h4>
                    <p className="text-sm text-gray-600">Receive instant confirmation via SMS</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-saffron-500 text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Skip the Queue</h4>
                    <p className="text-sm text-gray-600">Fast-track entry at your slot time</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Benefits">
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span>Reduce wait time by up to 70%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span>Plan your visit in advance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span>Real-time SMS updates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span>Priority entry for elderly & differently-abled</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✓</span>
                  <span>Free service for all pilgrims</span>
                </li>
              </ul>
            </Card>

            <Card title="Need Help?" className="bg-blue-50">
              <p className="text-sm text-gray-700 mb-4">
                Contact our support team for assistance
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  <span className="font-semibold">1800-XXX-XXXX</span>
                </p>
                <p className="flex items-center gap-2">
                  <span>📧</span>
                  <span className="font-semibold">queue@smartpilgrimage.gov.in</span>
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
