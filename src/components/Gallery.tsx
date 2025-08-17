import React, { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: 'https://images.pexels.com/photos/5490235/pexels-photo-5490235.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Brewery interior with copper tanks',
      category: 'Atmosphere'
    },
    {
      src: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Craft beer glasses on wooden table',
      category: 'Beverages'
    },
    {
      src: 'https://images.pexels.com/photos/4253302/pexels-photo-4253302.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Grilled burger with fries',
      category: 'Food'
    },
    {
      src: 'https://images.pexels.com/photos/5537983/pexels-photo-5537983.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Beer brewing process',
      category: 'Brewing'
    },
    {
      src: 'https://images.pexels.com/photos/1833306/pexels-photo-1833306.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Sunday brunch spread',
      category: 'Food'
    },
    {
      src: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Happy hour cocktails',
      category: 'Beverages'
    },
    {
      src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Trivia night crowd',
      category: 'Events'
    },
    {
      src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Live jazz performance',
      category: 'Events'
    },
    {
      src: 'https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Whiskey tasting setup',
      category: 'Events'
    },
    {
      src: 'https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'BBQ platter with sides',
      category: 'Food'
    },
    {
      src: 'https://images.pexels.com/photos/6267516/pexels-photo-6267516.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Craft beer tasting flight',
      category: 'Beverages'
    },
    {
      src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Cozy restaurant atmosphere',
      category: 'Atmosphere'
    }
  ];

  const categories = ['All', 'Food', 'Beverages', 'Atmosphere', 'Events', 'Brewing'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-serif">
            Gallery & <span className="text-amber-500">Atmosphere</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Get a taste of The Brewery experience through our collection of food, 
            drinks, events, and the warm atmosphere that makes us special.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-amber-500 text-gray-900'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-white font-medium">{image.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-amber-500 transition-colors duration-300"
                aria-label="Close lightbox"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={selectedImage}
                alt="Gallery image"
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}

        {/* Social Feed Integration Notice */}
        <div className="mt-16 text-center">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Follow Our Journey</h3>
            <p className="text-gray-300 mb-6">
              Stay connected with The Brewery on social media for daily updates, 
              behind-the-scenes content, and special announcements.
            </p>
            <div className="flex justify-center space-x-6">
              <a 
                href="#" 
                className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                aria-label="Follow us on Instagram"
              >
                Instagram
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                aria-label="Like us on Facebook"
              >
                Facebook
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                aria-label="Follow us on Twitter"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;