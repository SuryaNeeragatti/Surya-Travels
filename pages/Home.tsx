import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../constants'; // Assumed hardcoded list

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const categories = [
    { name: 'Hills', icon: '⛰️' },
    { name: 'Beaches', icon: '🏖️' },
    { name: 'Heritage', icon: '🕌' },
    { name: 'Adventure', icon: '🚣' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Abstract Background using CSS */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="India Landscape" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Discover the Soul of <span className="text-saffron">India</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            From the misty peaks of the Himalayas to the golden sands of Kerala. 
            Your journey into the extraordinary begins here.
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto bg-white rounded-full p-2 flex shadow-2xl">
            <input
              type="text"
              placeholder="Where do you want to go? (e.g., Goa, Jaipur)"
              className="flex-grow px-6 py-3 rounded-l-full focus:outline-none text-gray-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
              type="submit"
              className="bg-saffron text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Browse by Interest</h2>
            <div className="w-20 h-1 bg-saffron mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div 
                key={cat.name}
                onClick={() => navigate(`/destinations?category=${cat.name}`)}
                className="cursor-pointer group p-6 border rounded-xl hover:border-saffron hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center bg-warmSand"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="text-lg font-semibold text-gray-700 group-hover:text-saffron">{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Featured Destinations</h2>
              <div className="w-20 h-1 bg-saffron mt-4 rounded-full"></div>
            </div>
            <Link to="/destinations" className="text-saffron font-semibold hover:text-orange-700 hidden sm:block">
              View All &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.slice(0, 3).map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
          
          <div className="mt-10 text-center sm:hidden">
            <Link to="/destinations" className="text-saffron font-semibold hover:text-orange-700">
              View All &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-chakraBlue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Not sure where to start?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Let our AI-powered travel assistant build the perfect itinerary for you based on your time and budget.
          </p>
          <Link 
            to="/plan" 
            className="inline-block bg-white text-chakraBlue px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Plan Your Trip Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
