'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, Phone, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    people: '2',
    phone: '',
    request: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Votre demande de réservation a bien été prise en compte. Une confirmation vous sera envoyée par SMS.');
  };

  // Generate time slots every 30 mins from 11:00 to 22:30
  const timeSlots = [];
  let startHour = 11;
  let startMinute = 0;
  while (startHour < 23 || (startHour === 22 && startMinute <= 30)) {
    const hourStr = startHour.toString().padStart(2, '0');
    const minStr = startMinute.toString().padStart(2, '0');
    timeSlots.push(`${hourStr}:${minStr}`);
    
    startMinute += 30;
    if (startMinute === 60) {
      startMinute = 0;
      startHour++;
    }
    if (startHour === 23) break;
  }

  return (
    <main className="min-h-screen bg-jaco-green text-jaco-cream flex flex-col relative overflow-hidden">
      {/* Navigation Retour */}
      <nav className="fixed top-0 left-0 w-full z-50 p-8 bg-gradient-to-b from-jaco-green via-jaco-green/90 to-transparent">
        <Link 
          href="/" 
          className="inline-flex items-center text-jaco-gold hover:text-white transition-colors duration-300 font-sans text-sm tracking-widest uppercase font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-3" />
          Retour à l'accueil
        </Link>
      </nav>

      {/* Main Container - Split Screen */}
      <div className="flex-grow flex items-center justify-center p-6 md:p-12 lg:px-24 py-32">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN: INFO (40%) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-16 pt-0 lg:pt-8"
          >
            <div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-jaco-gold mb-8 leading-tight">
                Réservez<br />votre table
              </h1>
              <p className="text-xl md:text-2xl text-jaco-cream/80 font-sans font-light max-w-sm leading-relaxed">
                Pour le déjeuner, le dîner ou un cocktail. L'excellence vous attend.
              </p>
            </div>

            <div className="space-y-10 border-l border-jaco-gold/20 pl-8">
              <div className="group">
                <h3 className="text-lg font-serif font-semibold text-jaco-gold mb-2 flex items-center">
                  <MapPin className="w-5 h-5 mr-3" />
                  Adresse
                </h3>
                <p className="font-sans text-lg text-jaco-cream/70 leading-relaxed">
                  4 Rue Sainte-Réparate<br />06300 Nice
                </p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm text-jaco-cream/50 hover:text-jaco-gold transition-colors border-b border-transparent hover:border-jaco-gold pb-0.5">
                  VOIR SUR LA CARTE
                </a>
              </div>

              <div>
                <h3 className="text-lg font-serif font-semibold text-jaco-gold mb-2 flex items-center">
                  <Clock className="w-5 h-5 mr-3" />
                  Horaires
                </h3>
                <p className="font-sans text-lg text-jaco-cream/70 leading-relaxed">
                  Ouvert 7j/7<br />
                  11h00 - 23h00 (Service non-stop)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-serif font-semibold text-jaco-gold mb-2 flex items-center">
                  <Phone className="w-5 h-5 mr-3" />
                  Contact
                </h3>
                <p className="font-sans text-lg text-jaco-cream/70 leading-relaxed">
                  +33 (0)4 93 XX XX XX
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: FORM (60%) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 w-full"
          >
            {/* Formulaire Haute Couture */}
            <form onSubmit={handleSubmit} className="space-y-12">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Nom & Prénom"
                    className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold placeholder-gray-500/50 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Téléphone"
                    className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold placeholder-gray-500/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
                {/* Date */}
                <div className="relative">
                  <div className="absolute right-0 top-4 text-jaco-gold/50 pointer-events-none">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <input
                    type="date"
                    id="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold placeholder-gray-500/50 transition-colors [color-scheme:dark]"
                  />
                  {/* Label simulé si vide pour UX */}
                  {!formData.date && (
                    <span className="absolute left-0 top-4 text-xl text-gray-500/50 pointer-events-none">Date</span>
                  )}
                </div>

                {/* Time */}
                <div className="relative">
                  <select
                    id="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold transition-colors [&>option]:bg-jaco-green [&>option]:text-jaco-cream cursor-pointer"
                  >
                    <option value="" disabled>Heure</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                {/* People */}
                <div className="relative">
                  <select
                    id="people"
                    required
                    value={formData.people}
                    onChange={(e) => setFormData({...formData, people: e.target.value})}
                     className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold transition-colors [&>option]:bg-jaco-green [&>option]:text-jaco-cream cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num} Personnes</option>
                    ))}
                    <option value="10+">Plus de 10</option>
                  </select>
                </div>
              </div>

              {/* Request */}
              <div className="relative pt-6">
                <textarea
                  id="request"
                  rows={1}
                  value={formData.request}
                  onChange={(e) => setFormData({...formData, request: e.target.value})}
                  placeholder="Demande particulière (Allergies, occasion spéciale...)"
                  className="block w-full py-4 text-xl text-jaco-cream bg-transparent border-b border-jaco-gold/30 appearance-none focus:outline-none focus:border-jaco-gold placeholder-gray-500/50 transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <div className="pt-12">
                <button
                  type="submit"
                  className="w-full py-5 border border-jaco-gold text-jaco-gold font-sans font-bold text-sm tracking-[0.2em] uppercase hover:bg-jaco-gold hover:text-jaco-green transition-all duration-500 shadow-[0_0_20px_rgba(197,160,89,0.1)] hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]"
                >
                  Confirmer la demande
                </button>
                <p className="mt-4 text-center text-xs text-jaco-cream/30 font-sans tracking-wide">
                  En cliquant sur confirmer, vous acceptez notre politique de confidentialité.
                </p>
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
