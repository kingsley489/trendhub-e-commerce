import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="bg-gray-100 rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="md:w-1/2 z-10 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            Your <span className="text-blue-600">One-Stop Shop</span> for Everything You Need!
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto md:mx-0">
            Fast shipping, friendly customer service, and secure transactions guaranteed!
          </p>
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
             {/* CTA Cards within Hero - mimicking the image */}
            <div className="bg-yellow-400 p-6 rounded-2xl shadow-lg transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300 w-full sm:w-64 text-left">
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full uppercase">Back to School</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 leading-tight">Grab your school supplies at unbeatable prices!</h3>
              <Link to="/shop" className="mt-4 inline-block bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-50">
                Claim discount
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg transform rotate-[2deg] hover:rotate-0 transition-transform duration-300 w-full sm:w-64 text-left border border-gray-100 hidden lg:block">
               <span className="bg-yellow-300 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full uppercase">20% OFF</span>
              <h3 className="text-xl font-bold text-blue-900 mt-2 leading-tight">For All Cosmetic Product</h3>
              <Link to="/shop" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700">
                Claim discount
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="md:w-1/2 relative h-96 w-full">
           <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
            alt="Happy shopper"
            className="w-full h-full object-cover object-center rounded-2xl shadow-2xl"
           />
           {/* Floating elements decoration */}
           <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg animate-bounce hidden sm:block">
              🛍️ Fast Delivery
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;