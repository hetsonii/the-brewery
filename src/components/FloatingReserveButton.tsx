import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

const FloatingReserveButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when user scrolls past hero section
      setIsVisible(window.scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToReservations = () => {
    const element = document.getElementById('reservations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToReservations}
      className="fixed bottom-6 right-6 bg-amber-500 hover:bg-amber-400 text-gray-900 px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-40 md:hidden flex items-center space-x-2"
      aria-label="Reserve a table"
    >
      <Calendar className="w-5 h-5" />
      <span className="font-semibold">Reserve</span>
    </button>
  );
};

export default FloatingReserveButton;