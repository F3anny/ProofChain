import { AlertCircle, CheckCircle2, Plus, Clock, TrendingUp } from 'lucide-react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  // Sample data for activity feed
  const activities = [
    {
      id: 1,
      type: 'registered',
      item: 'Apple Watch Series 8',
      timestamp: '2 hours ago',
      status: 'verified'
    },
    {
      id: 2,
      type: 'verified',
      item: 'Diamond Engagement Ring',
      timestamp: '5 hours ago',
      status: 'verified'
    },
    {
      id: 3,
      type: 'registered',
      item: 'MacBook Pro 16"',
      timestamp: '1 day ago',
      status: 'pending'
    },
    {
      id: 4,
      type: 'updated',
      item: 'Leather Laptop Bag',
      timestamp: '3 days ago',
      status: 'verified'
    },
    {
      id: 5,
      type: 'registered',
      item: 'Canon EOS R5 Camera',
      timestamp: '5 days ago',
      status: 'verified'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isDashboard={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage and monitor your registered items</p>
          </div>
          <Link
            to="/register"
            className="mt-4 sm:mt-0 bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Plus className="w-5 h-5" />
            Register New Item
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Total Registered */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-semibold">Total Registered</h3>
              <div className="bg-blue-100 p-2 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">24</p>
            <p className="text-xs text-green-600 mt-2">↑ 3 this month</p>
          </div>

          {/* Lost Items */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-semibold">Lost Items</h3>
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">2</p>
            <p className="text-xs text-gray-600 mt-2">Awaiting recovery</p>
          </div>

          {/* Verified Items */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-semibold">Verified</h3>
              <div className="bg-green-100 p-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">22</p>
            <p className="text-xs text-gray-600 mt-2">100% ownership proof</p>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-semibold">Pending</h3>
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">2</p>
            <p className="text-xs text-gray-600 mt-2">Under review</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <p className="text-gray-600 text-sm mt-1">Latest item registrations and updates</p>
          </div>

          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {/* Status Icon */}
                <div className="flex-shrink-0">
                  {activity.status === 'verified' ? (
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>
                  )}
                </div>

                {/* Activity Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-semibold text-sm">
                    {activity.type === 'registered' && 'Item Registered: '}
                    {activity.type === 'verified' && 'Item Verified: '}
                    {activity.type === 'updated' && 'Item Updated: '}
                    <span className="text-gray-700">{activity.item}</span>
                  </p>
                  <p className="text-gray-600 text-xs mt-1">
                    {activity.type === 'registered' && 'Your item has been added to the blockchain'}
                    {activity.type === 'verified' && 'Your ownership has been verified on the blockchain'}
                    {activity.type === 'updated' && 'Your item information has been updated'}
                  </p>
                </div>

                {/* Timestamp and Status */}
                <div className="flex-shrink-0 text-right">
                  <p className="text-gray-600 text-xs">{activity.timestamp}</p>
                  <span className={`inline-block mt-1 px-2 py-1 rounded text-xs font-semibold ${
                    activity.status === 'verified'
                      ? 'bg-green-100 text-accent'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {activity.status === 'verified' ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* View All Link */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="text-primary hover:text-blue-700 font-semibold text-sm">
              View all activity →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
