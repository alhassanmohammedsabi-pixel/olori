import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Lookbook', path: '/lookbook' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled ? 'bg-brand-white/90 backdrop-blur-md py-4 shadow-sm text-brand-black' : 
    isHome ? 'bg-transparent py-6 text-brand-white' : 'bg-brand-white py-6 text-brand-black shadow-sm'
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
            <Menu size={24} />
          </button>
        </div>

        {/* Desktop Links (Left) */}
        <div className="hidden md:flex space-x-8 items-center flex-1">
          {navLinks.slice(0, 2).map((link) => (
            <Link key={link.name} to={link.path} className="text-sm uppercase tracking-widest hover:opacity-70 transition-opacity">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo (Center) */}
        <Link to="/" className="text-2xl md:text-3xl font-serif font-bold tracking-widest uppercase flex-1 text-center">
          Olori
        </Link>

        {/* Desktop Links (Right) & Icons */}
        <div className="hidden md:flex space-x-8 items-center justify-end flex-1">
          {navLinks.slice(2, 4).map((link) => (
            <Link key={link.name} to={link.path} className="text-sm uppercase tracking-widest hover:opacity-70 transition-opacity">
              {link.name}
            </Link>
          ))}
          <div className="flex items-center space-x-5 ml-6">
            <button className="hover:opacity-70 transition-opacity"><Search size={20} strokeWidth={1.5} /></button>
            <button className="hover:opacity-70 transition-opacity"><User size={20} strokeWidth={1.5} /></button>
            <button className="hover:opacity-70 transition-opacity"><Heart size={20} strokeWidth={1.5} /></button>
            <button className="hover:opacity-70 transition-opacity relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-2 bg-brand-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>

        {/* Mobile Icons (Right) */}
        <div className="md:hidden flex items-center space-x-4">
          <button><Search size={20} strokeWidth={1.5} /></button>
          <button className="relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-2 bg-brand-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-brand-white z-50 flex flex-col text-brand-black"
          >
            <div className="p-6 flex justify-between items-center border-b border-gray-100">
              <span className="text-2xl font-serif font-bold tracking-widest uppercase">Olori</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col p-6 space-y-6 flex-1 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-serif uppercase tracking-wider border-b border-gray-100 pb-4"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 flex space-x-6">
                <button className="flex items-center space-x-2"><User size={20} /> <span>Account</span></button>
                <button className="flex items-center space-x-2"><Heart size={20} /> <span>Wishlist</span></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
