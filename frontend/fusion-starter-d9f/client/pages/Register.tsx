import { Upload, CheckCircle2, Loader2, AlertCircle, X } from 'lucide-react';
import Header from '../components/Header';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type FormStep = 'form' | 'loading' | 'success';

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState<FormStep>('form');
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: '',
  });
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [successData, setSuccessData] = useState({
    itemId: '',
    txHash: '',
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Start loading
    setStep('loading');

    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate mock data
    const itemId = `PC-${Date.now().toString().slice(-8)}`;
    const txHash = '0x' + Math.random().toString(16).slice(2, 66);

    setSuccessData({ itemId, txHash });
    setStep('success');
  };

  const handleReset = () => {
    setFormData({ itemName: '', description: '', category: '' });
    setImage(null);
    setImagePreview('');
    setStep('form');
  };

  const handleDashboard = () => {
    navigate('/dashboard');
  };

  if (step === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header isDashboard={true} />
        
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <Loader2 className="w-16 h-16 text-primary mx-auto animate-spin" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Registering Your Item
            </h1>
            <p className="text-gray-600 mb-8">
              Your item is being registered on the blockchain. This may take a few moments...
            </p>

            {/* Progress Steps */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm text-gray-600">Item information uploaded</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-200 animate-pulse">
                <Loader2 className="w-5 h-5 text-primary flex-shrink-0 animate-spin" />
                <span className="text-sm text-gray-600">Creating blockchain transaction...</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
                <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                <span className="text-sm text-gray-600">Confirming on network</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-8">
              Do not refresh or close this page
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header isDashboard={true} />
        
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full">
            {/* Success Card */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
              <div className="text-center mb-8">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  Item Registered!
                </h1>
                <p className="text-gray-600">
                  Your item has been successfully registered on the blockchain.
                </p>
              </div>

              {/* Success Details */}
              <div className="space-y-4 mb-8">
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <p className="text-xs text-green-600 mb-1">Item ID</p>
                  <p className="font-mono font-semibold text-green-900 break-all">{successData.itemId}</p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <p className="text-xs text-blue-600 mb-1">Transaction Hash</p>
                  <p className="font-mono text-xs font-semibold text-blue-900 break-all">{successData.txHash}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-xs text-gray-600 mb-1">Status</p>
                  <p className="font-semibold text-gray-900">✓ Confirmed</p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={handleDashboard}
                  className="w-full bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={handleReset}
                  className="w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Register Another Item
                </button>
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-900">
                  <span className="font-semibold">Pro tip:</span> Save your Item ID to verify ownership later. You can also view it anytime in My Items.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isDashboard={true} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Register Item</h1>
          <p className="text-gray-600 mt-2">Add a new item to your blockchain registry</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Item Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Item Name *
              </label>
              <input
                type="text"
                required
                value={formData.itemName}
                onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                placeholder="e.g., Apple MacBook Pro 16"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-200 transition-all bg-white"
              >
                <option value="">Select a category</option>
                <option value="electronics">Electronics</option>
                <option value="jewelry">Jewelry</option>
                <option value="accessories">Accessories</option>
                <option value="documents">Documents</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your item in detail. Include color, brand, model, and any unique identifiers like serial numbers."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-200 transition-all resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                More detailed descriptions help verify ownership authenticity
              </p>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Item Photo
              </label>

              {imagePreview ? (
                <div className="relative mb-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImage(null);
                      setImagePreview('');
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-blue-50 transition-all">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-700">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                </label>
              )}
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">What happens next?</p>
                  <p>Your item will be registered on the blockchain with a unique ID. You'll be able to verify ownership and track it anytime.</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={!formData.itemName || !formData.description || !formData.category}
                className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Register on Blockchain
              </button>
              <button
                type="reset"
                onClick={() => {
                  setFormData({ itemName: '', description: '', category: '' });
                  setImage(null);
                  setImagePreview('');
                }}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Common Questions</h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-sm transition-shadow">
              <summary className="font-semibold text-gray-900 flex items-center justify-between">
                <span>What information should I include in the description?</span>
                <span className="text-primary">+</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Include as much detail as possible: brand, model, color, serial number, purchase date, and any unique characteristics. The more details, the better the proof of ownership.
              </p>
            </details>

            <details className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-sm transition-shadow">
              <summary className="font-semibold text-gray-900 flex items-center justify-between">
                <span>Can I update my item after registering?</span>
                <span className="text-primary">+</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Yes, you can update item information at any time. Updates are also recorded on the blockchain, maintaining a complete history of changes.
              </p>
            </details>

            <details className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-sm transition-shadow">
              <summary className="font-semibold text-gray-900 flex items-center justify-between">
                <span>How long does registration take?</span>
                <span className="text-primary">+</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Registration typically takes 1-5 minutes depending on network conditions. You'll receive your Item ID and transaction hash once confirmed.
              </p>
            </details>

            <details className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-sm transition-shadow">
              <summary className="font-semibold text-gray-900 flex items-center justify-between">
                <span>Is my data secure?</span>
                <span className="text-primary">+</span>
              </summary>
              <p className="text-gray-600 mt-4">
                Your data is secured using blockchain technology and cryptographic hashing. Only the information you choose to share is publicly visible.
              </p>
            </details>
          </div>
        </div>
      </main>
    </div>
  );
}
