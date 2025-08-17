import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Ticket, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    tickets: '1'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const events = [
    {
      id: 1,
      title: 'Live Jazz Night',
      date: '2025-01-20',
      time: '8:00 PM',
      location: 'Main Dining Room',
      description: 'Enjoy smooth jazz performances by local artists while savoring our craft cocktails and elevated cuisine.',
      price: 0,
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Music'
    },
    {
      id: 2,
      title: 'Brewery Tour & Tasting',
      date: '2025-01-22',
      time: '6:00 PM',
      location: 'Brewery Floor',
      description: 'Behind-the-scenes tour of our brewing process with guided tasting of our signature craft beers.',
      price: 25,
      image: 'https://images.pexels.com/photos/5537983/pexels-photo-5537983.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Experience'
    },
    {
      id: 3,
      title: 'Happy Hour Specials',
      date: 'Every Weekday',
      time: '4:00 PM - 6:00 PM',
      location: 'Bar Area',
      description: '$2 off all craft beers, $5 signature cocktails, and 50% off appetizers.',
      price: 0,
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Special'
    },
    {
      id: 4,
      title: 'Sunday Brunch Music',
      date: 'Every Sunday',
      time: '11:00 AM - 3:00 PM',
      location: 'Patio',
      description: 'Live acoustic performances during our popular Sunday brunch service.',
      price: 0,
      image: 'https://images.pexels.com/photos/1833306/pexels-photo-1833306.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Music'
    },
    {
      id: 5,
      title: 'Whiskey Tasting Evening',
      date: '2025-01-25',
      time: '7:30 PM',
      location: 'Private Dining',
      description: 'Curated selection of premium whiskeys paired with artisanal small plates.',
      price: 45,
      image: 'https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Tasting'
    },
    {
      id: 6,
      title: 'Trivia Night',
      date: 'Every Wednesday',
      time: '8:00 PM',
      location: 'Main Dining Room',
      description: 'Test your knowledge and win prizes! Teams of up to 6 welcome.',
      price: 0,
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Games'
    }
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_brewery',
        'template_event',
        {
          from_name: bookingForm.name,
          from_email: bookingForm.email,
          phone: bookingForm.phone,
          event_title: selectedEvent.title,
          event_date: selectedEvent.date,
          event_time: selectedEvent.time,
          ticket_count: bookingForm.tickets,
          total_price: selectedEvent.price * parseInt(bookingForm.tickets),
          to_email: 'events@thebrewery.com'
        },
        'your_public_key'
      );

      setSubmitted(true);
      setBookingForm({
        name: '',
        email: '',
        phone: '',
        tickets: '1'
      });
    } catch (error) {
      console.error('Failed to send event booking:', error);
      alert('Failed to send booking. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (dateString.includes('Every')) return dateString;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (submitted) {
    return (
      <section id="events" className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-600/20 border border-green-600/30 rounded-lg p-8">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Booking Confirmed!</h3>
            <p className="text-gray-300 mb-6">
              Thank you for booking "{selectedEvent?.title}". We've sent a confirmation email with all the details.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setSelectedEvent(null);
              }}
              className="bg-amber-500 hover:bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
            >
              Book Another Event
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="events" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-serif">
            Events & <span className="text-amber-500">Specials</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join us for special events, live entertainment, and exclusive experiences 
            that make every visit to The Brewery memorable.
          </p>
        </div>

        {/* Event Booking Modal */}
        {selectedEvent && !submitted && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 border border-gray-700 rounded-lg max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-white mb-4">Book: {selectedEvent.title}</h3>
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                {selectedEvent.price > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tickets</label>
                    <select
                      value={bookingForm.tickets}
                      onChange={(e) => setBookingForm({...bookingForm, tickets: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </select>
                    <p className="text-sm text-amber-400 mt-1">
                      Total: ${selectedEvent.price * parseInt(bookingForm.tickets)}
                    </p>
                  </div>
                )}
                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded font-medium transition-colors duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:bg-gray-600 text-gray-900 py-2 px-4 rounded font-medium transition-colors duration-300 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                    ) : (
                      'Book Now'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${event.image})` }}
              >
                <div className="h-full bg-black/40 flex items-end p-4">
                  <span className="bg-amber-500 text-gray-900 px-2 py-1 rounded text-sm font-semibold">
                    {event.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-300 text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-amber-500" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm">
                    <Clock className="w-4 h-4 mr-2 text-amber-500" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-amber-500" />
                    {event.location}
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {event.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="text-amber-500 font-bold">
                    {event.price === 0 ? 'Free' : `$${event.price}`}
                  </div>
                  <button
                    onClick={() => setSelectedEvent(event)}
                    className="bg-amber-500 hover:bg-amber-400 text-gray-900 px-4 py-2 rounded font-semibold text-sm transition-colors duration-300 flex items-center space-x-2"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{event.price === 0 ? 'Get Info' : 'Book Now'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;