import React, { useState, useEffect } from 'react';
import { getTravelTip } from '../services/geminiService';

const TravelTips: React.FC = () => {
  const [aiTip, setAiTip] = useState<string>('Loading a fresh tip for you...');

  useEffect(() => {
    getTravelTip().then(setAiTip).catch(() => setAiTip("Always respect local customs and dress modestly at religious sites."));
  }, []);

  const tips = [
    {
      title: "Packing Essentials",
      content: "Cotton clothes for summer, layers for hills. Don't forget sunscreen, sanitizer, and a power bank.",
      icon: "🎒"
    },
    {
      title: "Food Safety",
      content: "Stick to bottled water. Eat freshly cooked hot food. Avoid cut fruits from street vendors unless you peel them yourself.",
      icon: "🍲"
    },
    {
      title: "Cultural Etiquette",
      content: "Remove shoes before entering homes and temples. Use your right hand for eating and passing objects.",
      icon: "🙏"
    },
    {
      title: "Transportation",
      content: "Use apps like Uber/Ola in cities. Trains are the best way to see the country - book AC classes for comfort.",
      icon: "🚆"
    }
  ];

  return (
    <div className="py-12 bg-white min-h-screen">
       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Travel Smart in India</h1>
          <p className="text-gray-600">Essential advice for a safe and memorable journey.</p>
        </div>

        {/* AI Tip of the Day */}
        <div className="bg-gradient-to-r from-orange-100 to-orange-50 p-6 rounded-2xl mb-12 border border-orange-200 flex items-start gap-4 shadow-sm">
           <div className="text-3xl">💡</div>
           <div>
             <h3 className="font-bold text-orange-800 mb-1">Tip of the Moment (AI Generated)</h3>
             <p className="text-orange-900 italic">"{aiTip}"</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tips.map((tip, index) => (
            <div key={index} className="flex gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-md transition border border-gray-100">
              <div className="text-4xl bg-white w-16 h-16 flex items-center justify-center rounded-full shadow-sm flex-shrink-0">
                {tip.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{tip.title}</h3>
                <p className="text-gray-600 leading-relaxed">{tip.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 p-8 rounded-2xl text-center border border-blue-100">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Need Custom Advice?</h3>
          <p className="text-blue-800 mb-6">Our experts are here to help you prepare for your specific destination.</p>
          <a href="/contact" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
            Ask an Expert
          </a>
        </div>
       </div>
    </div>
  );
};

export default TravelTips;
