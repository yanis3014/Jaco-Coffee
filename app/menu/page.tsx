'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// --- Types & Data ---

type MenuItem = {
  name: string;
  price: string;
  description?: string;
  note?: string;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
  unit?: string;
  footerNote?: string;
};

const menuData: MenuCategory[] = [
  {
    title: 'Barista',
    footerNote: "Lait d'avoine +1€ • Sirop +0.50€",
    items: [
      { name: 'Espresso', price: '3€' },
      { name: 'Allongé', price: '3€' },
      { name: 'Double Espresso', price: '4€' },
      { name: 'Américano', price: '4€' },
      { name: 'Noisette', price: '3.5€' },
      { name: 'Café Crème', price: '5€' },
      { name: 'Cappuccino', price: '5€' },
      { name: 'Flat White', price: '5.5€' },
      { name: 'Chocolat Chaud', price: '5.5€' },
      { name: 'Matcha Latte', price: '6€' },
      { name: 'Matcha Glacé', price: '7€' },
      { name: 'Thés / Infusion', price: '6€' },
      { name: 'Américano Glacé', price: '6€' },
      { name: 'Latte Glacé', price: '6.5€' },
      { name: 'Thé Glacé', price: '6€' },
    ],
  },
  {
    title: 'Boissons Fraîches',
    items: [
      { name: 'Orange Pressée', price: '7€' },
      { name: 'Citron Pressé', price: '6€' },
      { name: 'Coca-Cola / Zéro', price: '6€' },
      { name: 'Ginger Beer 25cl', price: '6€' },
      { name: 'Blue Coast Bière Sans Alcool', price: '7€' },
      { name: 'Limonade Bio', price: '6€' },
      { name: 'Evian 50cl', price: '6€' },
      { name: 'S.Pellegrino 50cl', price: '6€' },
    ],
  },
  {
    title: 'Bières Pression',
    unit: '25cl / 50cl',
    items: [
      { name: 'Blue Coast Blonde Bio 4.9°', price: '5€ / 9€' },
      { name: 'Blue Coast IPA Bio 5.9°', price: '5.5€ / 10€' },
    ],
  },
  {
    title: 'Vins Blancs',
    unit: 'Verre 15cl / Bout. 75cl',
    items: [
      { name: 'Prestige des Chevaliers', description: 'AOP Côtes de Provence', price: '6€ / 31€' },
      { name: 'Les Amandiers', description: 'Chardonnay', price: '7€ / 35€' },
      { name: 'Origine', description: 'Grand Chardonnay', price: 'Bouteille 40€' },
      { name: 'Château Les Crostes', description: 'Côtes de Provence', price: 'Bouteille 40€' },
      { name: 'Roc Demirement', description: 'Montbazillac', price: 'Bouteille 40€' },
      { name: 'Domaine Tariquet', description: 'Sauvignon', price: 'Bouteille 38€' },
    ],
  },
  {
    title: 'Vins Rouges',
    unit: 'Verre 15cl / Bout. 75cl',
    items: [
      { name: 'Prestige des Chevaliers', description: 'Côtes de Provence', price: '6€ / 31€' },
      { name: 'Grand Prélost', description: 'Cabernet Sauvignon', price: '5.5€ / 28€' },
      { name: 'Ronrhône', description: 'Côte du Rhône', price: 'Bouteille 30€' },
      { name: 'Les Clos Servien', description: 'Crozes Hermitage', price: 'Bouteille 45€' },
      { name: 'Nuiton-Beaunoy', description: 'Pinot Noir', price: 'Bouteille 39€' },
      { name: 'Château Austerlitz', description: 'Saint Emilion', price: 'Bouteille 48€' },
    ],
  },
  {
    title: 'Vins Rosés',
    unit: 'Verre 15cl / Bout. 75cl',
    items: [
      { name: 'Prestige des Chevaliers', description: 'Côtes de Provence', price: '6€ / 31€' },
      { name: 'Caprice', description: 'Côtes de Provence', price: '7€ / 35€' },
      { name: 'Château Roubine Cru Classé', price: 'Bouteille 55€' },
      { name: 'Château Rasque', price: 'Bouteille 60€' },
    ],
  },
  {
    title: 'Bulles',
    unit: 'Verre 15cl / Bout. 75cl',
    items: [
      { name: 'Valmarone Prosecco D.O.C', price: '6€ / 31€' },
      { name: 'Veuve Pelletier Champagne Brut', price: '12€ / 60€' },
      { name: 'Laurent-Perrier', price: 'Bouteille 90€' },
      { name: 'Veuve Clicquot', price: 'Bouteille 110€' },
    ],
  },
  {
    title: 'Drinks / Cocktails',
    items: [
      { name: 'Aperol Spritz', price: '11€' },
      { name: 'Limoncello Spritz', price: '11€' },
      { name: 'Pink Spritz', price: '11€' },
      { name: 'Lillet Spritz', price: '11€' },
      { name: 'Mimosa', price: '12€' },
      { name: 'Martini Royale', price: '11€' },
      { name: 'Kir Royale', price: '12€' },
      { name: 'Baileys Colada', description: 'Crème de whiskey, coco, banane, ananas', price: '12€' },
    ],
  },
];

// --- Components ---



const MenuItemComponent = ({ item }: { item: MenuItem }) => (
  <div className="group mb-4">
    <div className="flex justify-between items-baseline mb-1 relative">
      <span className="text-lg font-serif font-medium text-jaco-cream bg-jaco-green z-10 pr-2">
        {item.name}
      </span>
      {/* Ligne pointillée décorative */}
      <span className="flex-grow border-b border-dotted border-jaco-gold/20 mx-2 mb-2"></span>
      <span className="text-base font-sans font-bold text-jaco-gold bg-jaco-green z-10 pl-2 whitespace-nowrap">
        {item.price}
      </span>
    </div>
    {item.description && (
      <p className="text-sm font-sans text-gray-400 italic opacity-80 pl-1">
        {item.description}
      </p>
    )}
    {item.note && (
      <p className="text-xs font-sans text-jaco-gold/70 mt-1 pl-1">
        {item.note}
      </p>
    )}
  </div>
);

const MenuCategoryComponent = ({ category }: { category: MenuCategory }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-16"
  >
    <div className="flex items-center justify-center mb-8 relative">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-jaco-gold text-center">
        {category.title}
      </h2>
    </div>
    
    {category.unit && (
      <div className="text-right text-sm font-sans text-jaco-gold/60 mb-4 italic mr-2 border-b border-jaco-gold/10 pb-2 inline-block w-full">
        {category.unit}
      </div>
    )}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
      {category.items.map((item, idx) => (
        <MenuItemComponent key={idx} item={item} />
      ))}
    </div>

    {category.footerNote && (
      <div className="mt-6 text-center text-sm font-sans text-jaco-cream/60 italic">
        {category.footerNote}
      </div>
    )}
  </motion.div>
);

// --- Main Page ---

export default function MenuPage() {
  return (
    <main className="bg-jaco-green min-h-screen text-jaco-cream pb-32">
      {/* Navigation Retour */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 bg-gradient-to-b from-jaco-green to-transparent">
        <Link 
          href="/" 
          className="inline-flex items-center text-jaco-gold hover:text-white transition-colors duration-300 font-sans text-sm tracking-widest uppercase font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Retour à l'accueil
        </Link>
      </nav>

      {/* Header */}
      <header className="pt-32 pb-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-jaco-gold mb-6">
            La Carte
          </h1>
          <p className="text-lg text-jaco-cream/80 max-w-xl mx-auto font-light font-sans tracking-wide">
            Découvrez notre sélection de cafés d'exception, vins raffinés et cocktails signature.
            <br />
            <span className="text-sm italic opacity-60 mt-2 block">Service continu selon affluence</span>
          </p>
        </motion.div>
      </header>
      
      {/* Menu Content */}
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {menuData.map((category, index) => (
          <MenuCategoryComponent key={index} category={category} />
        ))}
      
        {/* Footer Note */}
        <div className="text-center mt-20 pt-10 border-t border-jaco-gold/20">
            <p className="text-sm text-jaco-cream/40 font-sans">
              Prix nets en Euros, service compris. L'abus d'alcool est dangereux pour la santé, à consommer avec modération.
            </p>
        </div>
      </div>
    </main>
  );
}
