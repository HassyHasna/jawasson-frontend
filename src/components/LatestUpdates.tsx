import React, { useState } from 'react';
import { Calendar, TrendingUp, MapPin, Clock } from 'lucide-react';

export const LatestUpdates: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  const updates = [
    {
      id: 1,
      title: 'New Off-Plan Launch: The Residences at Creek Beach',
      description: 'Emaar launches luxurious waterfront apartments with 5% down payment and 5-year payment plan.',
      date: '2024-01-20',
      category: 'New Launch',
      location: 'Dubai Creek Harbour',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=400',
      urgent: true
    },
    {
      id: 2,
      title: 'Dubai Property Market Sees 15% Growth in Q1 2024',
      description: 'Latest market analysis shows strong performance across all segments with international investor interest increasing.',
      date: '2024-01-18',
      category: 'Market Update',
      location: 'Dubai',
      image: 'https://images.pexels.com/photos/1534560/pexels-photo-1534560.jpeg?auto=compress&cs=tinysrgb&w=400',
      urgent: false
    },
    {
      id: 3,
      title: 'Ready Villas in Arabian Ranches 3 - Limited Availability',
      description: 'Premium 4-bedroom villas now ready for immediate handover with attractive mortgage options.',
      date: '2024-01-15',
      category: 'Ready Property',
      location: 'Arabian Ranches 3',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
      urgent: true
    },
    {
      id: 4,
      title: 'Business Bay Office Spaces - New Investment Opportunities',
      description: 'High-yield commercial properties with guaranteed rental returns for the first 3 years.',
      date: '2024-01-12',
      category: 'Commercial',
      location: 'Business Bay',
      image: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=400',
      urgent: false
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'New Launch': return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'Market Update': return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white';
      case 'Ready Property': return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white';
      case 'Commercial': return 'bg-gradient-to-r from-orange-500 to-orange-600 text-white';
      default: return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
    }
  };

  const handleSubscribe = () => {
    console.log('Subscribed with:', { email, whatsapp });
  };

  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Latest Property Updates
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the latest property launches, market trends, and exclusive investment opportunities in Dubai.
          </p>
        </div>

        {/* Updates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(showAll ? updates : updates.slice(0, 4)).map((update) => (
            <article 
              key={update.id} 
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-36 overflow-hidden">
                <img
                  src={update.image}
                  alt={update.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Urgent Badge */}
                {update.urgent && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse shadow-md">
                    🔥 URGENT
                  </div>
                )}
                
                {/* Category Badge */}
                <div className={`absolute top-2 right-2 text-xs font-semibold px-2.5 py-1 rounded-full shadow-md ${getCategoryColor(update.category)}`}>
                  {update.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
                  {update.title}
                </h3>
                
                <p className="text-gray-600 mb-3 line-clamp-2 text-sm leading-relaxed">
                  {update.description}
                </p>

                {/* Meta Information */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      <span>{formatDate(update.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{update.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-blue-600">
                    <Clock className="w-3.5 h-3.5" />
                    <span>3 min read</span>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-1.5 rounded-lg font-semibold text-sm hover:from-blue-700 hover:to-blue-800 transition-all duration-300">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Updates */}
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-full font-semibold text-base hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md"
          >
            {showAll ? 'Show Less' : 'View All Updates'}
          </button>
        </div>
      </div>
    </section>
  );
};