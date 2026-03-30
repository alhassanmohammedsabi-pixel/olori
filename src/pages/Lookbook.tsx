import { motion } from 'motion/react';

export default function Lookbook() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop', alt: 'Look 1', span: 'col-span-1 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1000&auto=format&fit=crop', alt: 'Look 2', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1000&auto=format&fit=crop', alt: 'Look 3', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop', alt: 'Look 4', span: 'col-span-2 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop', alt: 'Look 5', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1591553820240-55249d279ce4?q=80&w=1000&auto=format&fit=crop', alt: 'Look 6', span: 'col-span-1 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1583391733958-d25e07fac04f?q=80&w=1000&auto=format&fit=crop', alt: 'Look 7', span: 'col-span-1 row-span-1' },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif uppercase tracking-widest mb-4"
          >
            Campaigns
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm max-w-2xl mx-auto"
          >
            Explore the visual narrative of our latest collections. A celebration of form, culture, and modern elegance.
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-sm uppercase tracking-widest border border-white px-6 py-2">Shop The Look</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
