import React, { useState } from 'react';
import { generateTripItinerary } from '../services/geminiService';
import { GeneratedItinerary } from '../types';

const TripPlanning: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Medium');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [error, setError] = useState('');

  const handlePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setItinerary(null);

    try {
      const data = await generateTripItinerary(destination, days, budget);
      setItinerary(data);
    } catch (err) {
      console.error(err);
      setError('Failed to generate itinerary. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">AI Trip Planner</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tell us where you want to go, and our AI will generate a perfect day-by-day plan for you.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 max-w-3xl mx-auto mb-10 border border-gray-100">
          <form onSubmit={handlePlan} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <input
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Udaipur, Kerala"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days)</label>
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent outline-none"
              >
                {[1, 2, 3, 4, 5, 7, 10].map(d => (
                  <option key={d} value={d}>{d} Days</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 px-4 rounded-lg font-bold text-white transition-all ${
                  loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-saffron hover:bg-orange-600 shadow-md'
                }`}
              >
                {loading ? 'Planning...' : 'Generate'}
              </button>
            </div>
          </form>
          
          <div className="mt-4 text-center">
             <label className="text-sm font-medium text-gray-700 mr-2">Budget:</label>
             <select 
               value={budget} 
               onChange={(e) => setBudget(e.target.value)}
               className="text-sm border-b border-gray-300 focus:outline-none focus:border-saffron bg-transparent"
             >
                <option value="Low (Backpacker)">Low (Backpacker)</option>
                <option value="Medium">Medium</option>
                <option value="High (Luxury)">High (Luxury)</option>
             </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg max-w-3xl mx-auto mb-8 text-center border border-red-200">
            {error}
          </div>
        )}

        {/* Itinerary Display */}
        {itinerary && (
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-indiaGreen">
              <div className="p-8 bg-gradient-to-r from-green-50 to-white">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{itinerary.destination}</h2>
                <p className="text-gray-600 italic border-l-4 border-saffron pl-4 py-1">{itinerary.overview}</p>
              </div>

              <div className="divide-y divide-gray-100">
                {itinerary.itinerary.map((day) => (
                  <div key={day.day} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex-shrink-0">
                        <span className="inline-block bg-indiaGreen text-white text-sm font-bold px-3 py-1 rounded-full">
                          Day {day.day}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">{day.title}</h3>
                        <div className="mb-3">
                          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Activities</h4>
                          <ul className="list-disc list-inside text-gray-700 space-y-1">
                            {day.activities.map((activity, idx) => (
                              <li key={idx}>{activity}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Food</h4>
                          <p className="text-gray-700">{day.meals}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-6 bg-gray-50 text-center border-t border-gray-100">
                <p className="text-gray-600 mb-4">Like this plan?</p>
                <button 
                  onClick={() => alert("Itinerary saved! (Simulated)")}
                  className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-100 mr-4 transition"
                >
                  Save Plan
                </button>
                <a 
                   href="/booking" 
                   className="bg-saffron text-white px-6 py-2 rounded-full font-medium hover:bg-orange-600 transition shadow-sm"
                >
                  Book This Trip
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlanning;
