import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { ArrowRight } from 'lucide-react';

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Explore Trending Categories</h2>
        <Link to="/shop" className="text-blue-600 font-medium hover:text-blue-800 flex items-center text-sm">
          View all <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Large Item - Electronics */}
        <div className="md:col-span-1 bg-gray-900 rounded-3xl p-8 relative overflow-hidden group h-96">
            <div className="absolute top-6 left-6 z-10">
                <div className="flex space-x-2 mb-4">
                    <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs">Electronic</span>
                    <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs">Gadget</span>
                </div>
                <h3 className="text-white text-2xl font-bold max-w-[10rem]">Future Tech & Gadgets</h3>
                <Link to="/shop?category=electronics" className="mt-6 inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
                    Explore product <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </div>
             <img 
                src={CATEGORIES[0].image} 
                alt="Electronics" 
                className="absolute bottom-0 right-0 w-64 h-64 object-cover transform translate-x-10 translate-y-10 group-hover:scale-105 transition-transform duration-500" 
            />
        </div>

        {/* Middle Column - Stacked */}
        <div className="md:col-span-1 flex flex-col gap-6">
             <div className="flex-1 bg-white border border-gray-100 rounded-3xl p-6 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow flex items-center">
                <div className="z-10 w-1/2">
                    <h3 className="text-gray-900 text-lg font-bold">Furniture and Home Essentials</h3>
                     <Link to="/shop?category=furniture" className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold">
                        Explore product &rarr;
                    </Link>
                </div>
                 <img src={CATEGORIES[2].image} className="absolute right-0 bottom-0 h-32 w-32 object-cover m-4 rounded-xl group-hover:scale-105 transition-transform" alt="Furniture" />
            </div>

             <div className="flex-1 bg-blue-50 border border-blue-100 rounded-3xl p-6 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow flex items-center">
                <div className="z-10 w-1/2">
                    <h3 className="text-gray-900 text-lg font-bold">Fashion and Accessories</h3>
                     <Link to="/shop?category=fashion" className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold">
                        Explore product &rarr;
                    </Link>
                </div>
                <img src={CATEGORIES[1].image} className="absolute right-0 bottom-0 h-32 w-32 object-cover m-4 rounded-xl group-hover:scale-105 transition-transform" alt="Fashion" />
            </div>
        </div>

        {/* Right - Grocery */}
        <div className="md:col-span-1 bg-yellow-400 rounded-3xl p-8 relative overflow-hidden group h-96">
            <div className="absolute top-6 right-6 z-10 flex flex-col items-end">
                 <span className="bg-white/80 backdrop-blur-sm text-yellow-900 px-3 py-1 rounded-full text-xs mb-2 font-bold">Grocery</span>
                 <span className="bg-white/80 backdrop-blur-sm text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">Food</span>
            </div>
             <div className="absolute bottom-6 left-6 z-10">
                <h3 className="text-yellow-900 text-2xl font-bold mb-4">Fresh Organic Grocery</h3>
                <Link to="/shop?category=grocery" className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
                    Explore product <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
             </div>
             <img 
                src={CATEGORIES[3].image} 
                alt="Grocery" 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 object-cover rounded-full shadow-xl group-hover:scale-110 transition-transform duration-500 border-4 border-white/30" 
            />
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;