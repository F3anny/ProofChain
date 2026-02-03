import { Search, Zap, Lock, Globe } from 'lucide-react';
import Header from '../components/Header';
import { useState } from 'react';

export default function Verify() {
  const [itemId, setItemId] = useState('');
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemId.trim()) {
      setSearchSubmitted(true);
      // In a real app, this would call an API to verify the item
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header isDashboard={true} />

      <main className="flex-1">
        {/* Verification Search Section */}
        <section className="bg-gradient-to-b from-purple-50 to-white py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-secondary" />
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-3">
              Verify Item Ownership
            </h1>
            <p className="text-gray-600 text-center text-lg mb-8 max-w-2xl mx-auto">
              Enter an Item ID to verify ownership and authenticity on the blockchain
            </p>

            {/* Search Form */}
            <form onSubmit={handleVerify} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  placeholder="Enter Item ID (e.g., PC-2024-001234)"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-200"
                />
                <button
                  type="submit"
                  className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  Verify
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-3 flex items-center gap-2">
                <span>✓</span> Verification is instant and secure through blockchain technology
              </p>
            </form>

            {/* Search Result Message */}
            {searchSubmitted && (
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                <p className="text-blue-900 font-semibold">
                  Searching for Item ID: <span className="font-mono">{itemId}</span>
                </p>
                <p className="text-blue-700 text-sm mt-1">
                  This would display verification results from the blockchain
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {/* Instant Verification */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Instant Verification</h3>
                <p className="text-gray-600 text-sm">
                  Verify ownership in seconds using blockchain technology. Get instant results without delays.
                </p>
              </div>

              {/* 100% Secure */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">100% Secure</h3>
                <p className="text-gray-600 text-sm">
                  Cryptographic proof ensures authenticity and ownership. Your data is protected on the blockchain.
                </p>
              </div>

              {/* Global Registry */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Global Registry</h3>
                <p className="text-gray-600 text-sm">
                  Access verification data from anywhere in the world. Decentralized and always available.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              How It Works
            </h2>
            
            <div className="space-y-4">
              <details className="border border-gray-200 rounded-lg p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                <summary className="font-semibold text-gray-900 flex items-center justify-between">
                  <span>How do I find my Item ID?</span>
                  <span className="text-primary">+</span>
                </summary>
                <p className="text-gray-600 mt-4">
                  Your Item ID was provided when you registered the item. You can also find it in your "My Items" section of the dashboard.
                </p>
              </details>

              <details className="border border-gray-200 rounded-lg p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                <summary className="font-semibold text-gray-900 flex items-center justify-between">
                  <span>Is the verification really instant?</span>
                  <span className="text-primary">+</span>
                </summary>
                <p className="text-gray-600 mt-4">
                  Yes! Our blockchain verification is instant and happens in real-time. Results are displayed immediately after searching.
                </p>
              </details>

              <details className="border border-gray-200 rounded-lg p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                <summary className="font-semibold text-gray-900 flex items-center justify-between">
                  <span>Can anyone verify my item?</span>
                  <span className="text-primary">+</span>
                </summary>
                <p className="text-gray-600 mt-4">
                  Yes, anyone with the Item ID can verify ownership. This is intentional - it allows insurers, authorities, and buyers to verify authenticity without revealing sensitive information.
                </p>
              </details>

              <details className="border border-gray-200 rounded-lg p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                <summary className="font-semibold text-gray-900 flex items-center justify-between">
                  <span>What information is displayed in verification?</span>
                  <span className="text-primary">+</span>
                </summary>
                <p className="text-gray-600 mt-4">
                  Verification displays the item's registration status, authenticity score, ownership confirmation, and blockchain transaction details.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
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
