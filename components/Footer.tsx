'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-jaco-green-dark py-16 px-6 border-t border-jaco-gold/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-serif font-bold text-jaco-gold mb-4">JACO</h3>
            <p className="font-sans text-jaco-cream/70 leading-relaxed">
              L&apos;élégance sauvage au cœur du Vieux-Nice. Un lieu unique pour savourer chaque instant.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-serif font-semibold text-jaco-gold mb-4">Contact</h4>
            <div className="space-y-3 font-sans text-jaco-cream/70">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-jaco-gold mt-1 flex-shrink-0" />
                <span>4 Rue Sainte-Réparate<br />06300 Nice</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-jaco-gold flex-shrink-0" />
                <span>+33 (0)4 93 XX XX XX</span>
              </div>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-serif font-semibold text-jaco-gold mb-4">Horaires</h4>
            <div className="space-y-2 font-sans text-jaco-cream/70">
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-jaco-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-jaco-cream">7 jours / 7</p>
                  <p>11h00 - 23h00</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social & Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-jaco-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex gap-6">
            <a
              href="#"
              className="text-jaco-cream hover:text-jaco-gold transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="#"
              className="text-jaco-cream hover:text-jaco-gold transition-colors duration-300"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
          </div>
          <p className="font-sans text-jaco-cream/50 text-sm">
            © 2026 JACO. Tous droits réservés.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
