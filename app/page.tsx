import Link from 'next/link';
import Card, { StatCard } from '@/components/Card';
import Button from '@/components/Button';
import { pilgrimageCenters } from '@/data/pilgrimageData';
import { calculateCrowdPercentage, getCrowdStatusColor, getCrowdStatusText } from '@/lib/utils';

export default function Home() {
  const totalCapacity = pilgrimageCenters.reduce((sum, center) => sum + center.capacity, 0);
  const totalCurrent = pilgrimageCenters.reduce((sum, center) => sum + center.currentCrowd, 0);
  const avgWaitTime = Math.round(
    pilgrimageCenters.reduce((sum, center) => sum + center.waitTime, 0) / pilgrimageCenters.length
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-saffron-500 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Smart Pilgrimage Crowd Management
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Ensuring safe, smooth, and spiritual experiences at Gujarat's sacred pilgrimage centers 
            through AI-powered crowd management and real-time monitoring
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/dashboard">
              <Button size="lg" variant="primary" className="bg-white text-saffron-600 hover:bg-gray-100">
                View Dashboard
              </Button>
            </Link>
            <Link href="/pilgrim">
              <Button size="lg" variant="secondary" className="bg-orange-700 hover:bg-orange-800 text-white">
                Pilgrim Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 -mt-20">
          <StatCard
            title="Total Pilgrims Today"
            value={totalCurrent.toLocaleString()}
            subtitle={`Capacity: ${totalCapacity.toLocaleString()}`}
            icon="👥"
            trend="stable"
          />
          <StatCard
            title="Active Centers"
            value={pilgrimageCenters.length}
            subtitle="Across Gujarat"
            icon="🕉️"
          />
          <StatCard
            title="Avg Wait Time"
            value={`${avgWaitTime} min`}
            subtitle="Real-time updates"
            icon="⏱️"
            trend="down"
          />
          <StatCard
            title="Emergency Alerts"
            value="2"
            subtitle="1 Active, 1 Resolved"
            icon="🚨"
          />
        </div>
      </section>

      {/* Live Status of Pilgrimage Centers */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Live Pilgrimage Center Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pilgrimageCenters.map((center) => {
            const percentage = calculateCrowdPercentage(center.currentCrowd, center.capacity);
            return (
              <Card key={center.id} className="hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{center.name}</h3>
                    <p className="text-sm text-gray-600">{center.location}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-white text-sm ${getCrowdStatusColor(center.status)}`}>
                    {getCrowdStatusText(center.status)}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Crowd Level</span>
                      <span className="font-semibold">{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${getCrowdStatusColor(center.status)}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>{center.currentCrowd.toLocaleString()} pilgrims</span>
                      <span>Capacity: {center.capacity.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">⏱️</span>
                      <div>
                        <p className="text-xs text-gray-600">Wait Time</p>
                        <p className="font-semibold">{center.waitTime} mins</p>
                      </div>
                    </div>
                    <Link href={`/pilgrim?center=${center.id}`}>
                      <Button size="sm">Book Queue</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Comprehensive Crowd Management Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3">AI Crowd Prediction</h3>
              <p className="text-gray-600 mb-4">
                Machine learning models forecast visitor surges based on festivals, weather, and historical patterns
              </p>
              <Link href="/prediction">
                <Button variant="secondary" size="sm">Learn More</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3">Smart Queue System</h3>
              <p className="text-gray-600 mb-4">
                Virtual queue management with digital darshan passes and real-time wait time updates
              </p>
              <Link href="/queue">
                <Button variant="secondary" size="sm">Book Now</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">📹</div>
              <h3 className="text-xl font-bold mb-3">IoT Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Real-time sensors, CCTV with AI analytics, and automated alerts for crowd density
              </p>
              <Link href="/dashboard">
                <Button variant="secondary" size="sm">View Dashboard</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🚨</div>
              <h3 className="text-xl font-bold mb-3">Emergency Response</h3>
              <p className="text-gray-600 mb-4">
                Panic detection, smart alerts, and coordinated medical assistance for pilgrim safety
              </p>
              <Link href="/emergency">
                <Button variant="secondary" size="sm">View Alerts</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-xl font-bold mb-3">Traffic Management</h3>
              <p className="text-gray-600 mb-4">
                Intelligent parking guidance, shuttle coordination, and dynamic traffic flow systems
              </p>
              <Link href="/dashboard">
                <Button variant="secondary" size="sm">View Routes</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">♿</div>
              <h3 className="text-xl font-bold mb-3">Accessibility Services</h3>
              <p className="text-gray-600 mb-4">
                Priority services and navigation assistance for elderly and differently-abled pilgrims
              </p>
              <Link href="/pilgrim">
                <Button variant="secondary" size="sm">Access Portal</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-saffron-500 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for a Safer Pilgrimage Experience?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of pilgrims using our smart system for a seamless darshan experience
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/queue">
              <Button size="lg" className="bg-white text-saffron-600 hover:bg-gray-100">
                Book Your Queue Slot
              </Button>
            </Link>
            <Link href="/pilgrim">
              <Button size="lg" variant="secondary" className="bg-orange-700 hover:bg-orange-800 text-white">
                Download Pilgrim App
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
