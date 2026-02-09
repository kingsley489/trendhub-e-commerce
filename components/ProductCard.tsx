import React from 'react';
import { Product } from '../types';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-square mb-4">
        {product.rating > 4.7 && (
            <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full z-10">
            Popular
            </span>
        )}
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors z-10 ${
            isWishlisted 
            ? 'bg-red-50 text-red-500 hover:bg-red-100' 
            : 'bg-white/50 backdrop-blur-md text-gray-700 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        <Link to={`/product/${product.id}`}>
            <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
        </Link>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-blue-600 font-bold text-lg">${product.price.toFixed(2)}</h3>
            <div className="flex items-center text-xs text-gray-500">
               ⭐ {product.rating}
            </div>
        </div>
        
        <Link to={`/product/${product.id}`} className="block">
             <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2 hover:text-blue-600 transition-colors h-10">
            {product.name}
            </h4>
        </Link>
        
        <p className="text-gray-500 text-xs mb-4 line-clamp-1">
          {product.category}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full bg-blue-100 text-blue-600 font-semibold py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;