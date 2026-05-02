import { useState, useEffect } from 'react';
import AddOrderForm from './components/AddOrderForm';
import OrdersTable from './components/OrdersTable';
import './index.css';

const API_BASE_URL = 'http://localhost:8080/orders';

function App() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL);
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="glass-navbar sticky top-0 z-50 w-full px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-brand-600 to-blue-400 text-white p-2 rounded-xl shadow-lg shadow-blue-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">OmniOMS React</h1>
        </div>
        <div className="h-8 w-8 rounded-full bg-brand-100 flex items-center justify-center border border-brand-200 cursor-pointer hover:ring-2 hover:ring-brand-500 transition-all">
          <span className="text-brand-600 font-semibold text-sm">A</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">Manage and track your orders efficiently.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <AddOrderForm onOrderAdded={fetchOrders} apiUrl={API_BASE_URL} />
          </div>
          <div className="lg:col-span-2">
            <OrdersTable orders={orders} loading={loading} onRefresh={fetchOrders} />
          </div>
        </div>
      </main>

      <footer className="mt-auto py-6 text-center text-gray-500 text-sm">
        <p>&copy; 2026 OmniOMS React. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
