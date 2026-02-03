import { Shield, Lock, ArrowRight, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Connect() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary text-white p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-gray-900">ProofChain</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md">
          {/* Logo Card */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-white text-center mb-12">
            <div className="bg-white text-purple-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold mb-2">ProofChain</h1>
            <p className="text-purple-100">Blockchain Lost & Found Registry</p>
          </div>

          {/* Connect Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-3">
              Connect Your Wallet
            </h2>
            <p className="text-gray-600 text-center text-sm mb-8">
              Securely connect your MetaMask wallet to access ProofChain services
            </p>

            {/* Wallet Options */}
            <div className="space-y-3 mb-8">
              {/* MetaMask */}
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white px-6 py-4 rounded-2xl font-semibold flex items-center justify-between transition-all shadow-md hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-orange-500 font-bold">🦊</span>
                  </div>
                  <span>Connect MetaMask</span>
                </div>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* WalletConnect */}
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-900 px-6 py-4 rounded-2xl font-semibold flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                    <span className="text-white text-sm font-bold">W</span>
                  </div>
                  <span>WalletConnect</span>
                </div>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">New to wallets?</p>
                  <p>MetaMask is a secure wallet that lets you interact with blockchain applications. <a href="#" className="text-blue-600 hover:underline font-semibold">Learn more</a></p>
                </div>
              </div>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
              <Lock className="w-4 h-4" />
              <span>Secured by blockchain technology</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
            <p>© 2024 ProofChain. All rights reserved.</p>
            <div className="flex items-center gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Help Center</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
