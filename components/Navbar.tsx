'use client';

import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "L'ESPRIT", href: '#concept' },
    { label: 'LA CARTE', href: '#menu' },
    { label: 'CONTACT', href: '#footer' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 left-0 right-0 z-50 bg-jaco-green/90 backdrop-blur-md border-b border-jaco-gold/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            className="text-3xl lg:text-4xl font-serif font-bold text-jaco-gold tracking-[0.4em]"
          >
            JACO
          </motion.a>

          {/* Desktop Menu - Centered */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-12">
            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                whileHover={{ scale: 1.05 }}
                className="text-xs font-sans tracking-widest text-jaco-cream/80 hover:text-jaco-gold transition-colors duration-300 font-medium uppercase"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* CTA Button - Right */}
          <motion.a
            href="#reservation"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden lg:inline-block px-8 py-3 border border-jaco-gold text-jaco-gold font-sans text-xs tracking-widest font-semibold uppercase rounded-sm hover:bg-jaco-gold hover:text-jaco-green transition-all duration-300"
          >
            RÉSERVER
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-jaco-cream hover:text-jaco-gold transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden pb-6 space-y-6 border-t border-jaco-gold/10 pt-6"
          >
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-sans tracking-widest text-jaco-cream/80 hover:text-jaco-gold transition-colors duration-300 font-medium uppercase"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-8 py-3 border border-jaco-gold text-jaco-gold font-sans text-xs tracking-widest font-semibold uppercase rounded-sm hover:bg-jaco-gold hover:text-jaco-green transition-all duration-300"
            >
              RÉSERVER
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
