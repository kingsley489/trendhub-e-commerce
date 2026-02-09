import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { Filter, Search } from 'lucide-react';
import { Product } from '../types';

const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const initialSearch = searchParams.get('search');

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [searchQuery, setSearchQuery] = useState(initialSearch || '');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    let result = MOCK_PRODUCTS;

    // Filter by Category
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Price
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Filter by Search
    if (searchQuery) {
      const lowerQ = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(lowerQ) || 
        p.tags.some(t => t.toLowerCase().includes(lowerQ))
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, priceRange, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className={`md:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="font-bold text-lg mb-6 flex items-center">
              <Filter className="w-5 h-5 mr-2" /> Filters
            </h3>

            {/* Categories */}
            <div className="mb-8">
              <h4 className="font-semibold text-sm text-gray-900 mb-4">Categories</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`text-sm w-full text-left py-1 ${!selectedCategory ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-600'}`}
                  >
                    All Categories
                  </button>
                </li>
                {CATEGORIES.map(cat => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`text-sm w-full text-left py-1 capitalize ${selectedCategory === cat.slug ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-600'}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
               <h4 className="font-semibold text-sm text-gray-900 mb-4">Price Range</h4>
               <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
               />
               <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>$0</span>
                  <span>${priceRange[1]}</span>
               </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header & Mobile Search */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
             <div className="w-full sm:w-auto">
               <h1 className="text-2xl font-bold text-gray-900">
                 {selectedCategory ? CATEGORIES.find(c => c.slug === selectedCategory)?.name : 'All Products'}
               </h1>
               <p className="text-gray-500 text-sm">{filteredProducts.length} items found</p>
             </div>
             
             <div className="flex items-center gap-2 w-full sm:w-auto">
               <button 
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="md:hidden p-2 border rounded-lg hover:bg-gray-50"
               >
                 <Filter className="w-5 h-5" />
               </button>
               <div className="relative w-full sm:w-64">
                 <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                 />
                 <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
               </div>
             </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-2xl">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <button onClick={() => {setSearchQuery(''); setSelectedCategory(null); setPriceRange([0, 2000]);}} className="mt-4 text-blue-600 font-medium">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;