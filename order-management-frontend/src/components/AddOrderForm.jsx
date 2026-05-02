import { useState } from 'react';

export default function AddOrderForm({ onOrderAdded, apiUrl }) {
  const [formData, setFormData] = useState({
    orderId: '',
    customerName: '',
    orderDate: new Date().toISOString().split('T')[0],
    amount: '',
    status: 'Pending'
  });
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.orderId.trim()) {
      setAlert({ type: 'error', msg: 'Order ID is mandatory' });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        orderId: formData.orderId,
        name: formData.customerName,
        date: formData.orderDate,
        amount: formData.amount ? parseFloat(formData.amount) : 0,
        status: formData.status
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to save order');
      }

      setAlert({ type: 'success', msg: `Order ${formData.orderId} created!` });
      setFormData({ ...formData, orderId: '', customerName: '', amount: '' });
      onOrderAdded(); // Refresh list

      setTimeout(() => setAlert(null), 5000);
    } catch (err) {
      setAlert({ type: 'error', msg: 'Failed to create order. Check backend.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 shadow-xl border border-white/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-bl-full -z-10"></div>
      
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Add New Order
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Order ID <span className="text-red-500">*</span></label>
          <input type="text" name="orderId" value={formData.orderId} onChange={handleChange} required
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white/50 focus:bg-white"
            placeholder="ORD-001" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name <span className="text-red-500">*</span></label>
          <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} required
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white/50 focus:bg-white"
            placeholder="John Doe" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Order Date <span className="text-red-500">*</span></label>
          <input type="date" name="orderDate" value={formData.orderDate} onChange={handleChange} required
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white/50 focus:bg-white" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
            <input type="number" step="0.01" name="amount" value={formData.amount} onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white/50 focus:bg-white"
              placeholder="0.00" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select name="status" value={formData.status} onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all bg-white/50 focus:bg-white cursor-pointer">
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={submitting} 
          className="w-full mt-4 bg-gray-900 hover:bg-gray-800 text-white font-medium py-2.5 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed">
          {submitting ? 'Processing...' : 'Create Order'}
        </button>
      </form>

      {alert && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-medium animate-fade-in text-center ${alert.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {alert.msg}
        </div>
      )}
    </div>
  );
}
