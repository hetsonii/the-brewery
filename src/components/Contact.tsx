import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const Contact = () => {
  const hours = [
    { day: 'Monday - Thursday', time: '3:00 PM - 11:00 PM' },
    { day: 'Friday - Saturday', time: '12:00 PM - 1:00 AM' },
    { day: 'Sunday', time: '11:00 AM - 10:00 PM' }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-serif">
            Visit <span className="text-amber-500">The Brewery</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Come experience exceptional craft beer, elevated comfort food, and warm hospitality 
            in the heart of downtown. We can't wait to welcome you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
                <p className="text-gray-300 leading-relaxed">
                  123 Hop Lane<br />
                  Downtown District<br />
                  Your City, State 12345
                </p>
                <a 
                  href="https://maps.google.com/?q=123+Hop+Lane+Downtown"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-amber-500 hover:text-amber-400 transition-colors duration-300"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                <a 
                  href="tel:+15551234567"
                  className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                >
                  (555) 123-4567
                </a>
                <p className="text-gray-400 text-sm mt-1">
                  Call for reservations, events, or catering
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                <div className="space-y-1">
                  <div>
                    <a 
                      href="mailto:reservations@thebrewery.com"
                      className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                    >
                      reservations@thebrewery.com
                    </a>
                    <span className="text-gray-400 text-sm ml-2">- Reservations</span>
                  </div>
                  <div>
                    <a 
                      href="mailto:events@thebrewery.com"
                      className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                    >
                      events@thebrewery.com
                    </a>
                    <span className="text-gray-400 text-sm ml-2">- Private Events</span>
                  </div>
                  <div>
                    <a 
                      href="mailto:info@thebrewery.com"
                      className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                    >
                      info@thebrewery.com
                    </a>
                    <span className="text-gray-400 text-sm ml-2">- General Inquiries</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Hours</h3>
                <div className="space-y-2">
                  {hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-300">{schedule.day}</span>
                      <span className="text-gray-300 font-medium">{schedule.time}</span>
                    </div>
                  ))}
                </div>
                <p className="text-amber-400 text-sm mt-2">
                  ★ Sunday Brunch: 11:00 AM - 3:00 PM
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
              <div className="flex space-x-6">
                <a 
                  href="#"
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#"
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  aria-label="Like us on Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a 
                  href="#"
                  className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                  aria-label="Follow us on Twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Find Us</h3>
            <div className="aspect-video w-full bg-gray-700 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <p className="text-gray-300 mb-2">Interactive Map</p>
                <p className="text-gray-400 text-sm">
                  123 Hop Lane, Downtown District
                </p>
                <a 
                  href="https://maps.google.com/?q=123+Hop+Lane+Downtown"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 bg-amber-500 hover:bg-amber-400 text-gray-900 px-4 py-2 rounded font-semibold transition-colors duration-300"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Host Your Event CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Host Your Event at The Brewery</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Looking for the perfect venue for your private party, corporate event, or special celebration? 
              Our flexible spaces and exceptional service make every gathering memorable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:events@thebrewery.com"
                className="bg-amber-500 hover:bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Contact Events Team
              </a>
              <a 
                href="tel:+15551234567"
                className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-gray-900 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;