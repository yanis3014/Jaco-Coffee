'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const MenuSection = () => {
  const signatureItems = [
    {
      name: 'Matcha Latte',
      description: 'Thé vert japonais cerémonial, lait mousseux',
      price: '6€',
    },
    {
      name: 'Cappuccino',
      description: 'Espresso double, lait chaud et mousse onctueuse',
      price: '5€',
    },
    {
      name: 'Blue Coast IPA Bio',
      description: 'Bière locale artisanale, notes agrumes (50cl)',
      price: '10€',
    },
    {
      name: 'Aperol Spritz',
      description: 'Prosecco, Aperol, eau pétillante, tranche d\'orange',
      price: '11€',
    },
    {
      name: 'Baileys Colada',
      description: 'Crème de whiskey, coco, banane, ananas',
      price: '12€',
    },
    {
      name: 'Prestige des Chevaliers',
      description: 'AOP Côtes de Provence, fraîcheur et fruité (15cl)',
      price: '7€',
    },
  ];

  return (
    <section id="menu" className="py-24 px-6 bg-jaco-green">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-jaco-gold mb-6">
            Nos Incontournables
          </h2>

          <p className="text-lg font-sans text-jaco-cream/80 max-w-2xl mx-auto italic">
            Une sélection exclusive de nos créations favorites, du matin au soir.
          </p>
        </motion.div>

        {/* Grid Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 mb-16 px-4 md:px-12">
          {signatureItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex justify-between items-end mb-2 relative">
                <h3 className="text-2xl font-serif font-bold text-jaco-cream group-hover:text-jaco-gold transition-colors duration-300 z-10 bg-jaco-green pr-4">
                  {item.name}
                </h3>
                {/* Dotted Line Spacer */}
                <div className="flex-grow border-b-2 border-dotted border-jaco-gold/30 mb-2 mx-2"></div>
                <span className="text-xl font-sans font-bold text-jaco-gold z-10 bg-jaco-green pl-2">
                  {item.price}
                </span>
              </div>
              <p className="font-sans text-gray-400 italic text-sm md:text-base opacity-80 pl-1">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/menu"
            className="inline-block px-10 py-4 border border-jaco-gold text-jaco-gold font-sans font-semibold text-sm tracking-widest uppercase rounded-sm hover:bg-jaco-gold hover:text-jaco-green transition-all duration-300 transform hover:-translate-y-1"
          >
            Voir toute la carte
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
