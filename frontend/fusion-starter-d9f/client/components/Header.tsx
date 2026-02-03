import { Shield, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  isDashboard?: boolean;
}

export default function Header({ isDashboard = false }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="bg-primary text-white p-2 rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-gray-900">ProofChain</span>
        </Link>

        {isDashboard ? (
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">Dashboard</Link>
            <Link to="/register" className="text-sm text-gray-600 hover:text-gray-900">Register Item</Link>
            <Link to="/my-items" className="text-sm text-gray-600 hover:text-gray-900">My Items</Link>
            <Link to="/verify" className="text-sm text-gray-600 hover:text-gray-900">Verify Ownership</Link>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900">How It Works</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
          </nav>
        )}

        {isDashboard ? (
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full"></div>
          </div>
        ) : (
          <Link to="/connect" className="bg-primary text-white px-6 py-2 rounded-lg font-medium text-sm hover:bg-blue-600 transition-colors">
            Connect Wallet
          </Link>
        )}
      </div>
    </header>
  );
}
