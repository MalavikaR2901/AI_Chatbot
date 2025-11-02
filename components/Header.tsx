import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-saffron-500 to-orange-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl">🕉️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Smart Pilgrimage</h1>
              <p className="text-xs text-orange-100">Crowd Management System</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-orange-200 transition">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-orange-200 transition">
              Dashboard
            </Link>
            <Link href="/prediction" className="hover:text-orange-200 transition">
              AI Prediction
            </Link>
            <Link href="/queue" className="hover:text-orange-200 transition">
              Queue System
            </Link>
            <Link href="/emergency" className="hover:text-orange-200 transition">
              Emergency
            </Link>
            <Link href="/pilgrim" className="hover:text-orange-200 transition">
              Pilgrim App
            </Link>
          </nav>
          
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
