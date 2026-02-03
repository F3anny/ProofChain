import { Plus, Filter, LayoutGrid, List, AlertCircle, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { useState } from 'react';

interface Item {
  id: string;
  name: string;
  category: string;
  image: string;
  status: 'verified' | 'lost' | 'pending';
  registeredDate: string;
  color?: string;
}

export default function MyItems() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample items data
  const items: Item[] = [
    {
      id: 'PC-2024-001',
      name: 'Apple Watch Series 8',
      category: 'Electronics',
      image: '⌚',
      status: 'verified',
      registeredDate: 'Jan 15, 2024',
      color: 'bg-blue-100'
    },
    {
      id: 'PC-2024-002',
      name: 'Diamond Engagement Ring',
      category: 'Jewelry',
      image: '💎',
      status: 'verified',
      registeredDate: 'Jan 10, 2024',
      color: 'bg-pink-100'
    },
    {
      id: 'PC-2024-003',
      name: 'MacBook Pro 16"',
      category: 'Electronics',
      image: '💻',
      status: 'lost',
      registeredDate: 'Jan 5, 2024',
      color: 'bg-gray-100'
    },
    {
      id: 'PC-2024-004',
      name: 'Leather Laptop Bag',
      category: 'Accessories',
      image: '👜',
      status: 'verified',
      registeredDate: 'Dec 28, 2023',
      color: 'bg-amber-100'
    },
    {
      id: 'PC-2024-005',
      name: 'Canon EOS R5 Camera',
      category: 'Electronics',
      image: '📷',
      status: 'verified',
      registeredDate: 'Dec 20, 2023',
      color: 'bg-red-100'
    },
    {
      id: 'PC-2024-006',
      name: 'Passport & Travel Docs',
      category: 'Documents',
      image: '📕',
      status: 'lost',
      registeredDate: 'Dec 15, 2023',
      color: 'bg-blue-100'
    },
    {
      id: 'PC-2024-007',
      name: 'Ray-Ban Sunglasses',
      category: 'Accessories',
      image: '😎',
      status: 'verified',
      registeredDate: 'Dec 10, 2023',
      color: 'bg-yellow-100'
    },
    {
      id: 'PC-2024-008',
      name: 'AirPods Pro',
      category: 'Electronics',
      image: '🎧',
      status: 'verified',
      registeredDate: 'Dec 5, 2023',
      color: 'bg-purple-100'
    },
    {
      id: 'PC-2024-009',
      name: 'Silver Pendant Necklace',
      category: 'Jewelry',
      image: '⛓️',
      status: 'verified',
      registeredDate: 'Nov 28, 2023',
      color: 'bg-slate-100'
    }
  ];

  const filteredItems = filterStatus === 'all' 
    ? items 
    : items.filter(item => item.status === filterStatus);

  const totalItems = items.length;
  const verifiedItems = items.filter(i => i.status === 'verified').length;
  const lostItems = items.filter(i => i.status === 'lost').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isDashboard={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Registered Items</h1>
            <p className="text-gray-600 mt-2">Manage and view your registered items</p>
          </div>
          <Link
            to="/register"
            className="mt-4 sm:mt-0 bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Plus className="w-5 h-5" />
            Register New Item
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-xs mb-1">Total Items</p>
            <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-xs mb-1">Verified</p>
            <p className="text-2xl font-bold text-accent">{verifiedItems}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-xs mb-1">Lost Items</p>
            <p className="text-2xl font-bold text-red-600">{lostItems}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-xs mb-1">Last Registered</p>
            <p className="text-sm font-bold text-gray-900">2 days ago</p>
          </div>
        </div>

        {/* Filters and View Controls */}
        <div className="bg-white rounded-lg p-4 border border-gray-200 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600 font-semibold">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:border-primary"
              >
                <option value="all">All Items</option>
                <option value="verified">Verified</option>
                <option value="lost">Lost</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Items Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Item Image */}
                <div className={`${item.color} h-40 flex items-center justify-center text-6xl`}>
                  {item.image}
                </div>

                {/* Item Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{item.name}</h3>
                      <p className="text-xs text-gray-600">{item.category}</p>
                    </div>
                    {item.status === 'verified' ? (
                      <span className="bg-green-100 text-accent px-2 py-1 rounded text-xs font-semibold">
                        ✓ Verified
                      </span>
                    ) : item.status === 'lost' ? (
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-semibold">
                        🔴 Lost
                      </span>
                    ) : (
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">
                        ⏳ Pending
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-600 mb-4">Registered: {item.registeredDate}</p>

                  <div className="flex gap-2">
                    {item.status === 'lost' ? (
                      <button className="flex-1 bg-accent text-white px-3 py-2 rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity">
                        ✓ Mark as Found
                      </button>
                    ) : (
                      <button className="flex-1 bg-red-100 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors">
                        Mark as Lost
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3 mb-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`${item.color} w-16 h-16 flex items-center justify-center text-3xl rounded-lg flex-shrink-0`}>
                    {item.image}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-xs text-gray-600">{item.category} • Registered: {item.registeredDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  {item.status === 'verified' ? (
                    <span className="bg-green-100 text-accent px-3 py-1 rounded-lg text-xs font-semibold">
                      ✓ Verified
                    </span>
                  ) : item.status === 'lost' ? (
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-xs font-semibold">
                      🔴 Lost
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-xs font-semibold">
                      ⏳ Pending
                    </span>
                  )}
                  {item.status === 'lost' ? (
                    <button className="bg-accent text-white px-4 py-2 rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity">
                      Mark Found
                    </button>
                  ) : (
                    <button className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors">
                      Mark Lost
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">←</button>
          <button className="px-3 py-2 bg-primary text-white rounded-lg">1</button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">→</button>
        </div>
      </main>
    </div>
  );
}
