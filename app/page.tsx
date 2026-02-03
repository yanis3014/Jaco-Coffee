import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Concept from '@/components/Concept';
import MenuSection from '@/components/MenuSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-jaco-green">
      <Navbar />
      <Hero />
      <Concept />
      <MenuSection />
      <Footer />
    </div>
  );
}
