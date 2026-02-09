import React from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  // Simulating "Product of the Month" with first 4 items
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="bg-white">
      <Hero />
      
      <CategoryGrid />

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 rounded-t-[3rem] mt-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Product of The Month</h2>
            <p className="text-gray-500 mt-2">Handpicked essentials just for you</p>
          </div>
          <Link to="/shop" className="text-blue-600 font-medium hover:text-blue-800 flex items-center text-sm">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-16 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="flex flex-col items-center">
                  <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4 text-2xl">🚛</div>
                  <h4 className="font-bold">Free Shipping</h4>
                  <p className="text-xs text-gray-500">On all orders over $50</p>
              </div>
              <div className="flex flex-col items-center">
                   <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-2xl">🛡️</div>
                  <h4 className="font-bold">Secure Payment</h4>
                  <p className="text-xs text-gray-500">100% secure payment</p>
              </div>
              <div className="flex flex-col items-center">
                   <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4 text-2xl">↩️</div>
                  <h4 className="font-bold">30 Day Returns</h4>
                  <p className="text-xs text-gray-500">If goods have problems</p>
              </div>
               <div className="flex flex-col items-center">
                   <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center mb-4 text-2xl">🎧</div>
                  <h4 className="font-bold">24/7 Support</h4>
                  <p className="text-xs text-gray-500">Dedicated support</p>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;