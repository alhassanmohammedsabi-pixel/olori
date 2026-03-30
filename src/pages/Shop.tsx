import { useState } from 'react';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Filter, ChevronDown } from 'lucide-react';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Dresses', 'Outerwear', 'Sets', 'Bottoms', 'Tops'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif uppercase tracking-widest mb-4">Collection</h1>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            Explore our latest pieces, designed with meticulous attention to detail and a deep respect for cultural heritage.
          </p>
        </div>

        {/* Filters & Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-gray-200 pb-6">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Filter size={18} className="text-gray-500" />
            <span className="text-sm uppercase tracking-widest font-medium">Filter</span>
          </div>
          
          <div className="flex overflow-x-auto hide-scrollbar space-x-8 w-full md:w-auto justify-center md:justify-start">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-sm uppercase tracking-widest whitespace-nowrap transition-colors ${
                  activeCategory === category 
                    ? 'text-brand-black border-b border-brand-black pb-1' 
                    : 'text-gray-400 hover:text-brand-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-2 cursor-pointer">
            <span className="text-sm uppercase tracking-widest font-medium">Sort By</span>
            <ChevronDown size={18} className="text-gray-500" />
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16"
        >
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={product.id}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
