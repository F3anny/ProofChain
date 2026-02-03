import { Shield, Lock, Eye, ArrowRight, CheckCircle2, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-gray-900">ProofChain</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900">How It Works</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
          </nav>

          <Link to="/connect" className="bg-primary text-white px-6 py-2 rounded-lg font-medium text-sm hover:bg-blue-600 transition-colors">
            Connect Wallet
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Prove Ownership.
              <br />
              <span className="text-primary">Recover What's Yours.</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Secure your valuable items on the blockchain and create an immutable proof of ownership. Our decentralized registry helps you recover what's yours.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/connect" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                Get Started Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#features" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center">
                Learn More
              </a>
            </div>
          </div>

          {/* Proof Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
            <div className="bg-green-50 rounded-xl p-4 mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 mb-1">VERIFICATION STATUS</p>
                <p className="text-xl font-bold text-gray-900">MacBook Pro 16"</p>
                <p className="text-xs text-gray-600">SERIAL: DZ4G5XK2QR</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 text-sm">Verified</span>
                <span className="text-gray-900 font-semibold">100%</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 text-sm">Chain ID</span>
                <span className="text-gray-900 font-mono text-xs">0x2d4...a9f</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-600 text-sm">Registered On</span>
                <span className="text-gray-900 font-semibold">Jan 15, 2024</span>
              </div>
            </div>

            <Link to="/verify" className="w-full mt-6 bg-accent text-white py-2 rounded-lg font-medium hover:opacity-90 transition-opacity block text-center">
              Request Verification
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose ProofChain */}
      <section id="features" className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose ProofChain?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Blockchain technology backed by smart contracts
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tamper-Proof Records</h3>
              <p className="text-gray-600">
                Once registered, ownership records cannot be altered or forged. Immutable proof stored on the blockchain.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Lock className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ownership Verification</h3>
              <p className="text-gray-600">
                Instantly verify your ownership with cryptographic signatures. Prove possession in seconds without third parties.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Full Transparency</h3>
              <p className="text-gray-600">
                All records are publicly verifiable. View the complete chain of ownership and all transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Three simple steps to prove your ownership
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Step 1 */}
          <div className="text-center">
            <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Connect Your Wallet</h3>
            <p className="text-gray-600">
              Link your Web3 wallet to get started. It takes less than one minute to set up.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Register Your Items</h3>
            <p className="text-gray-600">
              Upload proof of ownership and create immutable records. Add photos, serial numbers, and certificates.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Prove Ownership</h3>
            <p className="text-gray-600">
              Share your proof with insurers, authorities, or buyers. Verify ownership instantly and securely.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-gradient-to-r from-primary via-secondary to-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">12,847</p>
              <p className="text-blue-100 text-sm">Items Registered</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">3,421</p>
              <p className="text-blue-100 text-sm">Owners Verified</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">847</p>
              <p className="text-blue-100 text-sm">Items Recovered</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">99.9%</p>
              <p className="text-blue-100 text-sm">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Secure Your Assets?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Join thousands of users protecting their valuable items with blockchain technology
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/connect" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#features" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-white transition-colors flex items-center justify-center">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 pb-12 border-b border-gray-800">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-white p-2 rounded-lg">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="font-bold text-white">ProofChain</span>
              </div>
              <p className="text-sm text-gray-500">
                Securing asset ownership with blockchain technology.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-500">
              © 2024 ProofChain. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-6 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
