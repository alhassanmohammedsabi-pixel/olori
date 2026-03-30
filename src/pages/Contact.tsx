import { motion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif uppercase tracking-widest mb-4"
          >
            Contact
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm max-w-2xl mx-auto"
          >
            We are here to assist you with any inquiries regarding our collections, sizing, or bespoke services.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div className="bg-brand-stone/20 p-8 md:p-12">
            <h2 className="text-2xl font-serif uppercase tracking-widest mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-black transition-colors" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-black transition-colors" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-black transition-colors" />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Subject</label>
                <select id="subject" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-black transition-colors text-brand-black">
                  <option>General Inquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>Press & Media</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-black transition-colors resize-none"></textarea>
              </div>
              
              <button type="submit" className="w-full bg-brand-black text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-brand-terracotta transition-colors mt-8">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-12">
            <div>
              <h2 className="text-2xl font-serif uppercase tracking-widest mb-8">Get in Touch</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our client services team is available Monday through Friday, 9am to 6pm GMT. We aim to respond to all inquiries within 24 hours.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-brand-terracotta mt-1" size={24} />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">Flagship Boutique</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    124 Heritage Avenue<br/>
                    Victoria Island, Lagos<br/>
                    Nigeria
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="text-brand-terracotta mt-1" size={24} />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">Phone</h3>
                  <p className="text-gray-600 text-sm">+234 1 234 5678</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="text-brand-terracotta mt-1" size={24} />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">Email</h3>
                  <p className="text-gray-600 text-sm">concierge@olori-fashion.com</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
