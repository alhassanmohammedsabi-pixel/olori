import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data/products';
import { Heart, Share2, ChevronRight, Star } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  return (
    <div className="pt-32 pb-24 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8 uppercase tracking-widest">
          <Link to="/" className="hover:text-brand-black">Home</Link>
          <ChevronRight size={16} className="mx-2" />
          <Link to="/shop" className="hover:text-brand-black">Shop</Link>
          <ChevronRight size={16} className="mx-2" />
          <span className="text-brand-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-gray-100 overflow-hidden relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-brand-black text-white text-[10px] uppercase tracking-widest px-3 py-1 z-10">
                  New
                </span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-[3/4] bg-gray-100 cursor-pointer overflow-hidden opacity-60 hover:opacity-100 transition-opacity">
                  <img src={product.image} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-serif uppercase tracking-widest mb-4">{product.name}</h1>
            <p className="text-xl text-gray-600 mb-6">${product.price.toFixed(2)}</p>
            
            <div className="flex items-center space-x-1 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} className="fill-brand-gold text-brand-gold" />
              ))}
              <span className="text-sm text-gray-500 ml-2">(12 Reviews)</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              A masterpiece of modern tailoring infused with traditional African artistry. The {product.name} is crafted from sustainably sourced materials, featuring intricate detailing that speaks to our heritage. Perfect for evening events or elevated daytime wear.
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm uppercase tracking-widest font-medium">Size</span>
                <button className="text-sm text-gray-500 underline hover:text-brand-black">Size Guide</button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm border transition-colors ${
                      selectedSize === size 
                        ? 'border-brand-black bg-brand-black text-white' 
                        : 'border-gray-300 hover:border-brand-black text-brand-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4 mb-12">
              <button className="flex-1 bg-brand-black text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-brand-terracotta transition-colors">
                Add to Cart
              </button>
              <button className="p-4 border border-gray-300 hover:border-brand-black transition-colors flex items-center justify-center">
                <Heart size={20} className="text-brand-black" />
              </button>
              <button className="p-4 border border-gray-300 hover:border-brand-black transition-colors flex items-center justify-center">
                <Share2 size={20} className="text-brand-black" />
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-gray-200 divide-y divide-gray-200">
              {['Description', 'Details & Care', 'Shipping & Returns'].map((title) => (
                <details key={title} className="group py-4">
                  <summary className="flex justify-between items-center cursor-pointer list-none text-sm uppercase tracking-widest font-medium">
                    {title}
                    <span className="transition group-open:rotate-180">
                      <ChevronDownIcon />
                    </span>
                  </summary>
                  <div className="text-gray-600 text-sm mt-4 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
