import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import { menuData } from '../data/menuData';

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'snacks', name: 'Snacks & Sharables' },
    { id: 'salads', name: 'Salads' },
    { id: 'sandwiches', name: 'Sandwiches' },
    { id: 'barbecue', name: 'Barbecue' },
    { id: 'large-plates', name: 'Large Plates' },
    { id: 'brunch', name: 'Brunch' },
    { id: 'little-brewers', name: 'Little Brewers' },
    { id: 'dessert', name: 'Dessert' },
    { id: 'drinks', name: 'Craft Beers & Cocktails' }
  ];

  const getFilteredItems = () => {
    let items = [];
    
    if (activeCategory === 'all') {
      items = Object.values(menuData).flat();
    } else {
      items = menuData[activeCategory] || [];
    }

    if (searchTerm) {
      items = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return items;
  };

  return (
    <section id="menu" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-serif">
            Our <span className="text-amber-500">Menu</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            From craft beers and signature cocktails to elevated comfort food, 
            every dish is prepared with the finest ingredients and passion for flavor.
          </p>
          
          {/* Download Menu Button */}
          <button className="inline-flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
            <Download className="w-5 h-5" />
            <span>Download PDF Menu</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-500 text-gray-900'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {getFilteredItems().map((item, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                <span className="text-amber-500 font-bold text-lg">${item.price}</span>
              </div>
              <p className="text-gray-300 leading-relaxed">{item.description}</p>
              {item.dietary && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.dietary.map((diet, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-green-600/20 text-green-400 text-xs rounded-full border border-green-600/30"
                    >
                      {diet}
                    </span>
                  ))}
                </div>
              )}
              {item.popular && (
                <div className="mt-3">
                  <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs rounded-full border border-amber-500/30">
                    Popular Choice
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {getFilteredItems().length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No items found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;