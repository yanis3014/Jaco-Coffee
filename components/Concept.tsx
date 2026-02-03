'use client';

import { motion } from 'framer-motion';
import { Coffee, UtensilsCrossed, Wine } from 'lucide-react';

const Concept = () => {
  const moments = [
    {
      icon: <Coffee size={48} />,
      title: 'Café le matin',
      description: 'Commencez votre journée avec nos cafés d\'exception et pâtisseries artisanales dans une ambiance chaleureuse.',
      time: '8h - 12h',
    },
    {
      icon: <UtensilsCrossed size={48} />,
      title: 'Bistro le midi',
      description: 'Découvrez notre cuisine méditerranéenne raffinée, préparée avec des produits frais et locaux.',
      time: '12h - 15h',
    },
    {
      icon: <Wine size={48} />,
      title: 'Mixologie le soir',
      description: 'Laissez-vous séduire par nos cocktails signature et notre sélection de vins dans une atmosphère intimiste.',
      time: '18h - 23h',
    },
  ];

  return (
    <section id="concept" className="py-24 px-6 bg-jaco-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-jaco-green mb-4">
            L&apos;Esprit JACO
          </h2>
          <p className="text-lg font-sans text-jaco-green/80 max-w-2xl mx-auto">
            Un lieu unique qui s&apos;adapte à chaque moment de votre journée
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {moments.map((moment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-jaco-green border border-jaco-gold/20 rounded-sm p-8 hover:border-jaco-gold/50 transition-all duration-300 group"
            >
              <div className="text-jaco-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                {moment.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-jaco-gold mb-3">
                {moment.title}
              </h3>
              <p className="font-sans text-jaco-cream/70 mb-4 leading-relaxed">
                {moment.description}
              </p>
              <div className="font-sans text-jaco-gold-light font-semibold text-sm">
                {moment.time}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Concept;
