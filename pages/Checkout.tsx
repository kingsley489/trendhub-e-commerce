import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      clearCart();
      alert("Order placed successfully! (This is a demo)");
      navigate('/');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
      
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section 1: Contact */}
            <div>
                <h3 className="text-lg font-bold mb-4 border-b pb-2">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input required type="email" placeholder="Email Address" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input required type="text" placeholder="Phone Number" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
            </div>

            {/* Section 2: Shipping */}
            <div>
                <h3 className="text-lg font-bold mb-4 border-b pb-2">Shipping Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input required type="text" placeholder="First Name" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input required type="text" placeholder="Last Name" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <input required type="text" placeholder="Street Address" className="w-full mb-4 p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input required type="text" placeholder="City" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input required type="text" placeholder="State/Province" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input required type="text" placeholder="Zip Code" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
            </div>

             {/* Section 3: Payment (Dummy) */}
            <div>
                <h3 className="text-lg font-bold mb-4 border-b pb-2">Payment Details (Secure)</h3>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <input required type="text" placeholder="Card Number" className="w-full mb-4 p-3 border border-gray-200 rounded-lg bg-white outline-none" />
                    <div className="grid grid-cols-2 gap-4">
                        <input required type="text" placeholder="MM/YY" className="w-full p-3 border border-gray-200 rounded-lg bg-white outline-none" />
                        <input required type="text" placeholder="CVC" className="w-full p-3 border border-gray-200 rounded-lg bg-white outline-none" />
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col items-center">
                 <div className="flex justify-between w-full text-lg font-bold mb-6">
                    <span>Total to Pay</span>
                    <span>${(cartTotal * 1.08).toFixed(2)}</span>
                </div>
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full max-w-md bg-blue-600 text-white py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50"
                >
                    {loading ? 'Processing...' : 'Pay Now'}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;