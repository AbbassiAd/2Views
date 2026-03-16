import { Search as SearchIcon, MapPin, TrendingUp } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { ChatButton } from '../components/ChatButton';
import { ChatBot } from '../components/ChatBot';
import { useState } from 'react';

export default function SearchScreen() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const trendingLocations = [
    { name: 'Marrakech, Maroc', count: 234 },
    { name: 'Chefchaouen, Maroc', count: 189 },
    { name: 'Fès, Maroc', count: 156 },
    { name: 'Essaouira, Maroc', count: 142 },
    { name: 'Agadir, Maroc', count: 128 },
  ];

  const recentSearches = [
    'Riads à Marrakech',
    'Plongée à Dakhla',
    'Restaurants Casablanca',
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-6">Search</h1>
          
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search locations, hotels, activities..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="mb-8">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Searches</h2>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-cyan-600" />
            <h2 className="font-semibold text-gray-900">Trending Locations</h2>
          </div>
          <div className="space-y-3">
            {trendingLocations.map((location, index) => (
              <button
                key={index}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{location.name}</p>
                    <p className="text-sm text-gray-600">{location.count} active tours</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
      <ChatButton onClick={() => setIsChatOpen(true)} />
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}