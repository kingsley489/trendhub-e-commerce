import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Wishlist from './pages/Wishlist';
import { StoreProvider } from './context/StoreContext';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen bg-white flex flex-col font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/wishlist" element={<Wishlist />} />
              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          
          <AIChatBot />

          <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                 <span className="text-2xl font-bold tracking-tight">
                  trend<span className="text-blue-500">hub</span>.co
                </span>
                <p className="mt-4 text-gray-400 text-sm">
                  Your one-stop shop for everything you need. Fast shipping and great prices.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Shop</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Electronics</li>
                  <li>Fashion</li>
                  <li>Home & Furniture</li>
                  <li>Grocery</li>
                </ul>
              </div>
               <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Contact Us</li>
                  <li>FAQs</li>
                  <li>Shipping Policy</li>
                  <li>Returns</li>
                </ul>
              </div>
               <div>
                <h4 className="font-bold mb-4">Newsletter</h4>
                <div className="flex">
                  <input type="email" placeholder="Email address" className="bg-gray-800 text-white px-4 py-2 rounded-l-lg outline-none text-sm w-full" />
                  <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700">Sub</button>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </StoreProvider>
  );
};

export default App;