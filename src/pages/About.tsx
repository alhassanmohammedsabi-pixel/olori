import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif uppercase tracking-widest mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Bridging the gap between traditional African artistry and contemporary global luxury.
          </motion.p>
        </div>

        {/* Image & Text Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="aspect-[4/5] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=1000&auto=format&fit=crop" 
              alt="Designer at work" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-serif uppercase tracking-widest mb-6 text-brand-terracotta">The Vision</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2020, Olori emerged from a deep reverence for the rich textile traditions of the African continent. The name "Olori," meaning "Queen" in Yoruba, reflects our commitment to creating garments that empower the wearer.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe that luxury is not just about aesthetics, but about the story behind the garment. Every piece in our collection is a dialogue between the past and the present, utilizing ancestral techniques like Adire dyeing and Kente weaving in modern, minimalist silhouettes.
            </p>
          </div>
        </div>

        {/* Image & Text Section 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-serif uppercase tracking-widest mb-6 text-brand-gold">Sustainability & Craft</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our commitment to sustainability is woven into the fabric of our brand. We partner directly with artisan collectives across West Africa, ensuring fair wages and preserving traditional craftsmanship that might otherwise be lost.
            </p>
            <p className="text-gray-600 leading-relaxed">
              By producing in small, intentional batches, we minimize waste and ensure that every garment receives the meticulous attention it deserves. Olori is slow fashion, designed to be cherished for generations.
            </p>
          </div>
          <div className="order-1 lg:order-2 aspect-[4/5] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1605223321590-798836473461?q=80&w=1000&auto=format&fit=crop" 
              alt="Artisan fabric" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* The Designer */}
        <div className="bg-brand-stone/30 p-12 md:p-24 text-center">
          <h2 className="text-3xl font-serif uppercase tracking-widest mb-8">Meet the Designer</h2>
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-8">
            <img 
              src="https://images.unsplash.com/photo-1531123897727-8f129e1bfa8ea?q=80&w=500&auto=format&fit=crop" 
              alt="Designer Portrait" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto italic">
            "I wanted to create a brand that speaks to the modern, global citizen while remaining deeply rooted in the soil of my ancestors. Olori is my love letter to African elegance."
          </p>
          <p className="mt-6 font-medium uppercase tracking-widest text-sm">— Amina Bello, Founder & Creative Director</p>
        </div>

      </div>
    </div>
  );
}
