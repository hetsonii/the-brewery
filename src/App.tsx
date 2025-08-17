import React, { useState, useEffect } from 'react';
import { ChevronUp, Menu, X } from 'lucide-react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Reservations from './components/Reservations';
import Events from './components/Events';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import FloatingReserveButton from './components/FloatingReserveButton';

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <Hero />
      <MenuSection />
      <Reservations />
      <Events />
      <About />
      <Gallery />
      <Contact />
      <FloatingReserveButton />
      
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 bg-amber-500 hover:bg-amber-400 text-gray-900 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-40"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;