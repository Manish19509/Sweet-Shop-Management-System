import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';

function Dashboard() {
  const { user, logout } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [purchasing, setPurchasing] = useState({});
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await api.get('/sweets');
      setSweets(response.data.data);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append('name', searchTerm);
      if (categoryFilter) params.append('category', categoryFilter);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const response = await api.get(`/sweets/search?${params.toString()}`);
      setSweets(response.data.data);
      setError('');
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (sweetId, quantity = 1) => {
    try {
      setPurchasing({ ...purchasing, [sweetId]: true });
      setError('');
      setSuccess('');
      const sweet = sweets.find((s) => s._id === sweetId);
      await api.post(`/sweets/${sweetId}/purchase`, { quantity });
      await fetchSweets(); // Refresh the list
      setSuccess(`Successfully purchased ${quantity} ${sweet?.name || 'item'}!`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Purchase failed');
    } finally {
      setPurchasing({ ...purchasing, [sweetId]: false });
    }
  };

  const categories = [...new Set(sweets.map((sweet) => sweet.category))];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-2 border-pink-200">
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                <span className="text-xl">🍬</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Sweet Shop
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <span className="text-sm sm:text-base text-gray-600">
                Welcome, <span className="font-semibold text-purple-600">{user?.email}</span>
              </span>
              {user?.role === 'admin' && (
                <>
                  <span className="px-2 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 text-xs font-semibold rounded-full border border-purple-200">
                    Admin
                  </span>
                  <Link
                    to="/admin"
                    className="btn-secondary text-sm px-3 py-1.5"
                  >
                    Admin Panel
                  </Link>
                </>
              )}
              <button
                onClick={logout}
                className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 sm:py-8">
        <ErrorMessage message={error} onClose={() => setError('')} />
        <SuccessMessage message={success} onClose={() => setSuccess('')} />

        {/* Search and Filter Section */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <span>🔍</span> Search & Filter
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              disabled={loading}
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="input-field"
              disabled={loading}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="input-field"
              disabled={loading}
            />
            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="input-field"
              disabled={loading}
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              {loading ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <span>🔎</span>
                  <span>Search</span>
                </>
              )}
            </button>
            <button
              onClick={fetchSweets}
              disabled={loading}
              className="btn-secondary"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Sweets Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner size="lg" text="Loading sweets..." />
          </div>
        ) : sweets.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍭</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
              No sweets found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {sweets.map((sweet) => (
              <div key={sweet._id} className="sweet-card">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800 flex-1">
                    {sweet.name}
                  </h3>
                  <span className="text-2xl ml-2">🍬</span>
                </div>
                <p className="text-sm text-purple-600 font-medium mb-2">
                  {sweet.category}
                </p>
                <div className="flex items-baseline justify-between mb-4">
                  <p className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    ${sweet.price}
                  </p>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      sweet.quantity > 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {sweet.quantity > 0 ? `In Stock (${sweet.quantity})` : 'Out of Stock'}
                  </span>
                </div>
                <button
                  onClick={() => handlePurchase(sweet._id, 1)}
                  disabled={sweet.quantity === 0 || purchasing[sweet._id]}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {purchasing[sweet._id] ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Processing...</span>
                    </>
                  ) : sweet.quantity === 0 ? (
                    <>
                      <span>❌</span>
                      <span>Out of Stock</span>
                    </>
                  ) : (
                    <>
                      <span>🛒</span>
                      <span>Purchase</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

