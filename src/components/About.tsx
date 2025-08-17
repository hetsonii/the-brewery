import React from 'react';
import { Award, Users, Heart, Sparkles } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="w-8 h-8 text-amber-500" />,
      title: 'Crafted Excellence',
      description: 'Every beer is carefully brewed with premium ingredients and time-honored techniques.'
    },
    {
      icon: <Users className="w-8 h-8 text-amber-500" />,
      title: 'Community First',
      description: 'We believe in bringing people together through great food and unforgettable experiences.'
    },
    {
      icon: <Heart className="w-8 h-8 text-amber-500" />,
      title: 'Passionate Service',
      description: 'Our team is dedicated to making every visit special with warm, attentive service.'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-amber-500" />,
      title: 'Unique Atmosphere',
      description: 'From our rustic décor to live music, every detail creates a memorable ambiance.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-serif">
            About <span className="text-amber-500">The Brewery</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            More than just a restaurant and brewery – we're a gathering place where 
            exceptional craft meets genuine hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white font-serif">Our Story</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Founded in 2018 by craft beer enthusiasts Sarah and Mike Johnson, 
                The Brewery started as a dream to create a space where artisanal brewing 
                meets culinary excellence. What began as a small neighborhood taphouse 
                has grown into a beloved destination for food and beer lovers alike.
              </p>
              <p>
                Our commitment to quality starts with our brewing process. Using only 
                the finest hops, malts, and locally-sourced ingredients, we craft each 
                beer with passion and precision. Our kitchen follows the same philosophy, 
                transforming comfort food classics into elevated dishes that pair perfectly 
                with our signature brews.
              </p>
              <p>
                Today, The Brewery stands as more than just a restaurant – we're a 
                community hub where friends gather, families celebrate, and memories 
                are made over exceptional food and drink.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/5490235/pexels-photo-5490235.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Inside The Brewery"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex justify-center mb-4">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
              <p className="text-gray-300">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-amber-500">15</div>
            <div className="text-gray-300">Craft Beers on Tap</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-amber-500">50+</div>
            <div className="text-gray-300">Menu Items</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-amber-500">1000+</div>
            <div className="text-gray-300">Happy Customers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-amber-500">7</div>
            <div className="text-gray-300">Years Serving</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;