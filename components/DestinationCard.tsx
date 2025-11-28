import React from 'react';
import { Destination } from '../types';
import { Link } from 'react-router-dom';

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-gray-100">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={destination.imageUrl} 
          alt={destination.name} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-0 right-0 bg-saffron text-white text-xs font-bold px-3 py-1 m-2 rounded-full">
          {destination.category}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{destination.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{destination.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <svg className="w-4 h-4 mr-1 text-indiaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Best time: <span className="ml-1 text-gray-700">{destination.bestTime}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500 mb-4">
             <svg className="w-4 h-4 mr-1 text-indiaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Budget: <span className="ml-1 text-gray-700">{destination.budget}</span>
          </div>

          <Link 
            to="/booking" 
            state={{ destination: destination.name }}
            className="block w-full text-center bg-transparent border-2 border-saffron text-saffron font-semibold py-2 rounded-md hover:bg-saffron hover:text-white transition-colors duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
