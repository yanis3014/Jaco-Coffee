'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FeatherIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
    <line x1="16" y1="8" x2="2" y2="22" />
    <line x1="17.5" y1="15" x2="9" y2="15" />
  </svg>
);

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center bg-jaco-green px-6 overflow-hidden">
      {/* Plumage Texture Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30 C 40 10, 50 10, 60 30 M0 30 C 10 10, 20 10, 30 30 M30 30 C 40 50, 50 50, 60 30 M0 30 C 10 50, 20 50, 30 30' stroke='%23C5A059' stroke-width='1' fill='none' /%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Radial Gradient Overlay for depth */}
      <div className="absolute inset-0 z-0 pointer-events-none" 
           style={{ background: 'radial-gradient(circle at center, transparent 0%, #1B2F23 90%)' }} 
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center pt-10">
        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-jaco-gold tracking-[0.15em] leading-tight mb-10"
        >
          JACO
        </motion.h1>

        {/* Categories with Signature Feather Dividers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center justify-center gap-4 md:gap-8 mb-16"
        >
          <span className="text-xs md:text-sm font-sans tracking-[0.3em] text-jaco-cream uppercase font-light opacity-90">
            Café
          </span>
          <FeatherIcon className="w-4 h-4 text-jaco-gold rotate-45 opacity-80" />
          <span className="text-xs md:text-sm font-sans tracking-[0.3em] text-jaco-cream uppercase font-light opacity-90">
            Bistro
          </span>
          <FeatherIcon className="w-4 h-4 text-jaco-gold rotate-45 opacity-80" />
          <span className="text-xs md:text-sm font-sans tracking-[0.3em] text-jaco-cream uppercase font-light opacity-90">
            Bar
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm md:text-base font-sans italic mb-16 text-jaco-cream/70 max-w-xl mx-auto tracking-wide font-light"
        >
          L&apos;élégance sauvage au cœur du Vieux-Nice
        </motion.p>

        {/* CTA Button with Arrow */}
        <motion.a
          href="#concept"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group inline-flex items-center gap-4 px-12 py-4 border border-jaco-gold text-jaco-gold font-sans text-xs tracking-[0.2em] font-bold uppercase rounded-sm hover:bg-jaco-gold hover:text-jaco-green transition-all duration-300 relative overflow-hidden"
        >
          <span className="relative z-10">Découvrir l'esprit</span>
          <ChevronDown size={16} className="relative z-10 group-hover:translate-y-1 transition-transform duration-300" />
        </motion.a>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] font-sans tracking-[0.2em] text-jaco-gold/60 uppercase">
            Scroll
          </span>
          <div className="w-px h-16 bg-gradient-to-b from-jaco-gold/60 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
