import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative h-64 bg-gray-900 flex items-center justify-center">
         <img 
            src="https://picsum.photos/1920/600?grayscale&blur=2" 
            alt="About Banner" 
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        <h1 className="relative z-10 text-4xl md:text-5xl font-bold text-white">About Surya Travels</h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg text-gray-600 mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Vision</h2>
          <p className="text-center mb-10 text-lg">
            "To showcase the true essence of India to the world, creating journeys that are not just vacations, but soul-stirring experiences."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
               <h3 className="text-2xl font-bold text-gray-800 mb-4">Who We Are</h3>
               <p className="mb-4">
                 Founded in 2024, Surya Travels is a modern travel agency deeply rooted in Indian traditions. We believe in 'Atithi Devo Bhava' - The Guest is God.
               </p>
               <p>
                 We specialize in crafting personalized itineraries that go beyond the guidebooks. Whether you seek the spiritual calm of Varanasi, the royal grandeur of Rajasthan, or the serene backwaters of Kerala, we have the expertise to make it happen.
               </p>
            </div>
            <div className="bg-orange-100 h-64 rounded-xl flex items-center justify-center">
               {/* Placeholder for Team Image */}
               <span className="text-orange-300 text-6xl">🕉️</span>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-saffron">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Why Choose Surya?</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Local Expertise: We know every nook and corner.
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> 24/7 Support: We are with you throughout your journey.
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Transparent Pricing: No hidden costs, ever.
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Authentic Experiences: Eat with locals, stay in heritage homes.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
