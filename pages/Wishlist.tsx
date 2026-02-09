import React from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const handleMoveToCart = (product: any) => {
      addToCart(product);
      toggleWishlist(product);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-10 h-10 text-red-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8">Save items you want to see later.</p>
        <Link to="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlist.length})</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
             <div key={product.id} className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col">
                <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
                    <button 
                        onClick={() => toggleWishlist(product)}
                        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 hover:bg-red-50 transition-colors z-10"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <Link to={`/product/${product.id}`}>
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </Link>
                </div>
                
                <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-blue-600 font-bold">${product.price.toFixed(2)}</span>
                    </div>
                    <Link to={`/product/${product.id}`} className="font-medium text-gray-900 text-sm mb-4 line-clamp-2 hover:text-blue-600 h-10">
                        {product.name}
                    </Link>

                    <button 
                        onClick={() => handleMoveToCart(product)}
                        className="mt-auto w-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium py-2.5 rounded-xl transition-all flex items-center justify-center text-sm"
                    >
                        <ShoppingCart className="w-4 h-4 mr-2" /> Move to Cart
                    </button>
                </div>
             </div>
          ))}
      </div>
    </div>
  );
};

export default Wishlist;