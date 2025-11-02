export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Smart Pilgrimage</h3>
            <p className="text-gray-400 text-sm">
              AI-powered crowd management for safer and better pilgrimage experiences across Gujarat.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/dashboard" className="hover:text-white transition">Dashboard</a></li>
              <li><a href="/prediction" className="hover:text-white transition">AI Prediction</a></li>
              <li><a href="/queue" className="hover:text-white transition">Queue Booking</a></li>
              <li><a href="/emergency" className="hover:text-white transition">Emergency</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Pilgrimage Centers</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Somnath Temple</li>
              <li>Dwarkadhish Temple</li>
              <li>Ambaji Temple</li>
              <li>Pavagadh Temple</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Emergency Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📞 Emergency: 108</li>
              <li>🚨 Police: 100</li>
              <li>🏥 Ambulance: 102</li>
              <li>📧 support@smartpilgrimage.gov.in</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2025 Smart Pilgrimage Crowd Management System. Government of Gujarat Initiative.</p>
        </div>
      </div>
    </footer>
  );
}
