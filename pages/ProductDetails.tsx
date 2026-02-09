import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Star, ShoppingCart, Truck, ShieldCheck, RefreshCcw, Heart, User as UserIcon } from 'lucide-react';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = MOCK_PRODUCTS.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist, reviews, addReview, user } = useStore();
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/shop" className="text-blue-600 hover:underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const productReviews = reviews[product.id] || [];
  
  // Calculate aggregate rating (combining mock static data with new reviews for demonstration)
  const totalReviewCount = product.reviews + productReviews.length;
  const averageRating = productReviews.length > 0 
    ? (product.rating * product.reviews + productReviews.reduce((acc, r) => acc + r.rating, 0)) / totalReviewCount
    : product.rating;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network delay
    setTimeout(() => {
        addReview(product.id, rating, comment);
        setComment('');
        setRating(5);
        setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 relative group">
             <button 
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 p-3 rounded-full transition-all shadow-md z-10 ${
                    isWishlisted 
                    ? 'bg-white text-red-500 hover:bg-red-50' 
                    : 'bg-white/80 backdrop-blur text-gray-500 hover:text-red-500 hover:bg-white'
                }`}
            >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-200 cursor-pointer hover:border-blue-500 transition-colors">
                 <img src={product.image} className="w-full h-full object-cover opacity-80 hover:opacity-100" alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div>
          <span className="text-blue-600 font-semibold tracking-wide text-sm uppercase">{product.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center text-yellow-400">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} className={`w-5 h-5 ${i < Math.round(averageRating) ? 'fill-current' : 'text-gray-300'}`} />
               ))}
               <span className="ml-2 text-gray-600 font-medium">({totalReviewCount} reviews)</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className="text-green-600 font-medium">In Stock</span>
          </div>

          <div className="text-4xl font-bold text-gray-900 mb-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8 border-b border-gray-100 pb-8">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center shadow-lg shadow-blue-200"
            >
              <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
            </button>
            <button 
                onClick={() => toggleWishlist(product)}
                className={`flex-1 border-2 px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center ${
                    isWishlisted ? 'border-red-200 bg-red-50 text-red-600' : 'border-gray-200 text-gray-700 hover:border-gray-900'
                }`}
            >
              <Heart className={`w-5 h-5 mr-2 ${isWishlisted ? 'fill-current' : ''}`} /> {isWishlisted ? 'Saved' : 'Save for Later'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-full text-yellow-700">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <span className="block font-bold">Free Shipping</span>
                <span className="text-gray-500">2-3 business days</span>
              </div>
            </div>
             <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-full text-green-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <span className="block font-bold">Original</span>
                <span className="text-gray-500">100% Authentic</span>
              </div>
            </div>
             <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-full text-blue-700">
                <RefreshCcw className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <span className="block font-bold">Returns</span>
                <span className="text-gray-500">30 days return</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="border-t border-gray-200 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Review Form */}
            <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="font-bold text-lg mb-4">Write a Review</h3>
                    {user ? (
                        <form onSubmit={handleSubmitReview}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                                <div className="flex space-x-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className="focus:outline-none"
                                        >
                                            <Star className={`w-6 h-6 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                                <textarea
                                    rows={4}
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="Tell us what you liked or didn't like..."
                                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    required
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    ) : (
                        <div className="text-center py-6">
                            <p className="text-gray-600 mb-4">Please log in to write a review.</p>
                            <Link to="/auth" className="inline-block bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-50">
                                Login Now
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Review List */}
            <div className="lg:col-span-2 space-y-6">
                {productReviews.length === 0 ? (
                    <div className="text-center py-10 bg-white border border-gray-100 rounded-2xl">
                        <p className="text-gray-500 italic">No user reviews yet. Be the first to review this product!</p>
                    </div>
                ) : (
                    productReviews.map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                                        <UserIcon className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{review.userName}</h4>
                                        <span className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;