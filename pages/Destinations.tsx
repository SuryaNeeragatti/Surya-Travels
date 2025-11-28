import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../constants';

const Destinations: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category) {
      setFilter(category);
    }
  }, [location]);

  const filteredDestinations = filter === 'All' 
    ? destinations 
    : destinations.filter(d => d.category === filter);

  const filters = ['All', 'Hills', 'Beaches', 'Heritage', 'Adventure', 'Spiritual'];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Explore India</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our handpicked collection of India's most breathtaking locations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center mb-10 gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-saffron text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-orange-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-20">
             <p className="text-gray-500 text-lg">No destinations found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
