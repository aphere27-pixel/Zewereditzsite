import React, { useState, useEffect } from 'react';
import { LogOut, Eye, EyeOff, RefreshCw, Copy, DollarSign, Users, TrendingUp, AlertCircle } from 'lucide-react';

export default function ZewerEditzAdminDashboard() {
  const [adminPassword, setAdminPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Configuration
  const CONFIG = {
    ADMIN_PASSWORD: 'zewer@123', // Change this!
    BACKEND_URL: 'http://localhost:5000',
    BRAND: 'ZewerEditz'
  };

  // Login
  const handleLogin = () => {
    if (adminPassword === CONFIG.ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setAdminPassword('');
      fetchOrders();
      fetchStats();
    } else {
      alert('❌ Wrong password!');
      setAdminPassword('');
    }
  };

  // Fetch orders
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${CONFIG.BACKEND_URL}/api/admin/orders?password=${CONFIG.ADMIN_PASSWORD}`
      );
      const data = await response.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Could not fetch orders. Backend running?');
    }
    setLoading(false);
  };

  // Fetch stats
  const fetchStats = async () => {
    try {
      const response = await fetch(
        `${CONFIG.BACKEND_URL}/api/admin/stats?password=${CONFIG.ADMIN_PASSWORD}`
      );
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Mark as paid
  const markAsPaid = async (orderId) => {
    try {
      const response = await fetch(`${CONFIG.BACKEND_URL}/api/admin/mark-paid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          password: CONFIG.ADMIN_PASSWORD
        })
      });

      if (response.ok) {
        alert('✅ Order marked as paid! Email sent.');
        fetchOrders();
        fetchStats();
      }
    } catch (error) {
      alert('❌ Error: ' + error.message);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('✅ Copied!');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOrders([]);
    setStats(null);
  };

  // Filter orders
  const filteredOrders = orders.filter(order => {
    if (filter !== 'all' && order.status !== filter) return false;
    if (searchTerm && !order.email.includes(searchTerm) && !order.name.includes(searchTerm)) return false;
    return true;
  });

  // ==================== LOGIN PAGE ====================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-red-950 to-black text-white flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border-2 border-red-600 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-red-500 mb-2">🔐</h1>
            <h2 className="text-3xl font-bold">Admin Login</h2>
            <p className="text-gray-400 mt-2">ZewerEditz Control Panel</p>
          </div>

          <div className="relative mb-6">
            <input
              type={showPassword ? 'text' : 'password'}
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Enter Admin Password"
              className="w-full bg-gray-800 border-2 border-red-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 pr-12"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition mb-4"
          >
            Login to Dashboard
          </button>

          <div className="bg-gray-800 rounded-lg p-4 text-sm text-gray-300">
            <p className="font-bold text-red-400 mb-2">🔑 Default Password:</p>
            <code className="bg-black bg-opacity-50 p-2 rounded block text-center">zewer@123</code>
            <p className="text-xs text-gray-500 mt-3">⚠️ Change this in .env file!</p>
          </div>
        </div>
      </div>
    );
  }

  // ==================== DASHBOARD ====================
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-red-950 to-black text-white">
      {/* Header */}
      <nav className="bg-black bg-opacity-80 backdrop-blur-md border-b-2 border-red-600 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-red-500">📊 ZewerEditz Admin</div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition flex items-center gap-2"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        {stats && (
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 text-sm mb-2">Total Orders</p>
              <p className="text-4xl font-bold text-red-400">{stats.totalOrders}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 text-sm mb-2">Completed</p>
              <p className="text-4xl font-bold text-red-400">{stats.completedOrders}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 text-sm mb-2">Pending</p>
              <p className="text-4xl font-bold text-yellow-400">{stats.pendingOrders}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-red-400" />
                <p className="text-gray-300 text-sm">Revenue</p>
              </div>
              <p className="text-4xl font-bold text-red-400">₹{stats.totalRevenue}</p>
            </div>
          </div>
        )}

        {/* Stats Info */}
        {stats && (
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-red-600 p-6 mb-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-4">📈 Pricing Status</h3>
                <div className="space-y-2 text-gray-300">
                  <p>
                    Current Price: <span className="text-red-400 font-bold">₹{stats.currentPrice}</span>
                  </p>
                  <p>
                    Subscribers: <span className="text-red-400 font-bold">{stats.subscribers}</span> / {stats.earlyLimit}
                  </p>
                  <p>
                    Status: {stats.isEarlyBird ? (
                      <span className="text-green-400 font-bold">🟢 EARLY BIRD</span>
                    ) : (
                      <span className="text-red-400 font-bold">🔴 REGULAR PRICING</span>
                    )}
                  </p>
                  <p>
                    Remaining: <span className="text-red-400 font-bold">{Math.max(0, stats.earlyLimit - stats.subscribers)}</span> slots
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-4">💰 Financial Summary</h3>
                <div className="space-y-2 text-gray-300">
                  <p>
                    Total Earned: <span className="text-green-400 font-bold">₹{stats.totalRevenue}</span>
                  </p>
                  <p>
                    Avg Order Value: <span className="text-red-400 font-bold">₹{Math.round(stats.totalRevenue / (stats.completedOrders || 1))}</span>
                  </p>
                  <p>
                    Conversion Rate: <span className="text-red-400 font-bold">{Math.round((stats.completedOrders / stats.totalOrders) * 100)}%</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex gap-4 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-gray-800 border border-red-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={() => { fetchOrders(); fetchStats(); }}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
          </div>

          <div className="flex gap-2">
            {['all', 'pending', 'completed'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-bold transition ${
                  filter === status
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {status === 'all' ? 'All' : status === 'pending' ? '⏳ Pending' : '✅ Completed'}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-red-600 overflow-hidden">
          <div className="p-6 border-b border-red-600">
            <h2 className="text-2xl font-bold text-red-400">📋 Orders ({filteredOrders.length})</h2>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-12 text-center">
                <p className="text-gray-400">Loading orders...</p>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-gray-400">No orders found</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-black bg-opacity-50 border-b border-red-600">
                    <th className="px-4 py-3 text-left">Order ID</th>
                    <th className="px-4 py-3 text-left">Customer</th>
                    <th className="px-4 py-3 text-left">Email</th>
                    <th className="px-4 py-3 text-left">Phone</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                    <th className="px-4 py-3 text-left">Method</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-700 hover:bg-black hover:bg-opacity-50 transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <code className="text-xs text-red-400 bg-black bg-opacity-30 px-2 py-1 rounded">
                            {order.id.substring(0, 10)}...
                          </code>
                          <button
                            onClick={() => copyToClipboard(order.id)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-bold text-white">{order.name}</td>
                      <td className="px-4 py-3">
                        <a href={`mailto:${order.email}`} className="text-red-400 hover:underline text-xs">
                          {order.email}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-sm">{order.phone}</td>
                      <td className="px-4 py-3 font-bold text-red-400">₹{order.amount}</td>
                      <td className="px-4 py-3 text-sm">{order.paymentMethod || 'UPI'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          order.status === 'completed'
                            ? 'bg-green-900 bg-opacity-50 text-green-400'
                            : 'bg-yellow-900 bg-opacity-50 text-yellow-400'
                        }`}>
                          {order.status === 'completed' ? '✅ Paid' : '⏳ Pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        {order.status === 'pending' ? (
                          <button
                            onClick={() => markAsPaid(order.id)}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-xs font-bold transition"
                          >
                            Mark Paid
                          </button>
                        ) : (
                          <span className="text-green-400 text-xs font-bold">✓ Done</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Configuration */}
        <div className="mt-12 bg-gradient-to-br from-gray-900 to-black rounded-lg border border-yellow-600 p-6">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
            <h3 className="text-xl font-bold text-yellow-400">⚙️ Configuration Info</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-300">
            <div>
              <p className="mb-2"><strong>Backend URL:</strong> {CONFIG.BACKEND_URL}</p>
              <p className="mb-2"><strong>Admin Password:</strong> ••••••••</p>
              <p className="mb-2"><strong>Brand:</strong> {CONFIG.BRAND}</p>
            </div>
            <div className="bg-gray-800 rounded p-4">
              <p className="font-bold text-yellow-400 mb-2">📝 To change settings:</p>
              <ol className="list-decimal list-inside text-xs space-y-1">
                <li>Edit CONFIG object in code</li>
                <li>Change ADMIN_PASSWORD</li>
                <li>Change BACKEND_URL if deployed</li>
                <li>Save & redeploy</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}