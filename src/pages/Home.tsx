import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-brand-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=2000&auto=format&fit=crop" 
            alt="African inspired fashion" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-brand-white px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold uppercase tracking-widest mb-6"
          >
            Heritage <br/> <span className="italic font-light">Reimagined</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-xl font-light tracking-wide mb-10 max-w-2xl mx-auto"
          >
            Modern luxury rooted in African craftsmanship. Discover the new Fall/Winter collection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <Link 
              to="/shop" 
              className="inline-block bg-brand-white text-brand-black px-10 py-4 uppercase tracking-widest text-sm font-medium hover:bg-brand-terracotta hover:text-white transition-colors duration-300"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/shop?category=dresses" className="group relative h-[60vh] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=1000&auto=format&fit=crop" 
              alt="Dresses" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h2 className="text-4xl font-serif uppercase tracking-widest mb-4">Dresses</h2>
              <span className="text-sm uppercase tracking-widest border-b border-white pb-1 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Shop Now <ArrowRight size={16} className="ml-2" />
              </span>
            </div>
          </Link>
          <Link to="/shop?category=outerwear" className="group relative h-[60vh] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1550614000-4b95d415d111?q=80&w=1000&auto=format&fit=crop" 
              alt="Outerwear" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h2 className="text-4xl font-serif uppercase tracking-widest mb-4">Outerwear</h2>
              <span className="text-sm uppercase tracking-widest border-b border-white pb-1 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Shop Now <ArrowRight size={16} className="ml-2" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-brand-stone/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif uppercase tracking-widest mb-2">New Arrivals</h2>
              <p className="text-gray-500 text-sm">Curated pieces for the modern wardrobe.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-sm uppercase tracking-widest hover:text-brand-terracotta transition-colors">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center text-sm uppercase tracking-widest border-b border-brand-black pb-1">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story Snippet */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-widest mb-8 leading-tight">
              Crafted with <br/> <span className="italic text-brand-terracotta">Intention</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
              Olori was born from a desire to celebrate African artistry in the context of global luxury. Every piece tells a story of heritage, woven into modern silhouettes designed for the confident, contemporary individual.
            </p>
            <Link to="/about" className="inline-flex items-center text-sm uppercase tracking-widest border-b border-brand-black pb-1 hover:text-brand-terracotta hover:border-brand-terracotta transition-colors">
              Discover Our Story <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1605223321590-798836473461?q=80&w=1000&auto=format&fit=crop" 
                alt="Brand Story" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-64 hidden md:block border-4 border-brand-white">
              <img 
                src="https://images.unsplash.com/photo-1611042553365-9b101441c135?q=80&w=800&auto=format&fit=crop" 
                alt="Detail" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
