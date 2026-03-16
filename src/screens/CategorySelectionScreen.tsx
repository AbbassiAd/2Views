import { Hotel, Compass, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { MoroccanLogo } from '../components/MoroccanLogo';
import { BottomNav } from '../components/BottomNav';
import { ChatButton } from '../components/ChatButton';
import { ChatBot } from '../components/ChatBot';
import { useState } from 'react';

export default function CategorySelectionScreen() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const categories = [
    {
      id: 'hotel',
      label: 'Hôtels',
      icon: Hotel,
      description: 'Découvrez nos riads, hôtels et resorts',
      color: 'bg-gradient-to-br from-[#1B8A7A] to-[#5FB3A3]',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    },
    {
      id: 'activity',
      label: 'Activités',
      icon: Compass,
      description: 'Explorez les expériences uniques au Maroc',
      color: 'bg-gradient-to-br from-[#D2613B] to-[#E89376]',
      image: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white text-gray-900 px-4 pt-12 pb-6 rounded-b-3xl shadow-lg border-b-4 border-[#D2613B]">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MoroccanLogo size={56} />
            <div className="text-center">
              <h1 className="text-3xl font-bold">
                <span className="text-[#D2613B]">2V</span>
                <span className="text-[#1B8A7A]">iews</span>
              </h1>
              
            </div>
          </div>
          <p className="text-center text-gray-600 text-sm">
            Choisissez votre catégorie pour découvrir les postes
          </p>
        </div>
      </div>

      {/* Category Cards */}
      <div className="max-w-md mx-auto px-4 py-8">
        <div className="space-y-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="block group"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  {/* Background Image */}
                  <div className="relative h-64">
                    <img
                      src={category.image}
                      alt={category.label}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 ${category.color} opacity-70 group-hover:opacity-60 transition-opacity`} />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-5 mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{category.label}</h2>
                    <p className="text-sm text-center opacity-90">{category.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium">
                      <MapPin className="w-4 h-4" />
                      <span>Partout au Maroc</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-md border-2 border-[#5FB3A3] border-opacity-30">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Comment ça marche ?
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#1B8A7A] font-semibold">1.</span>
              <span>Choisissez une catégorie (Hôtels ou Activités)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1B8A7A] font-semibold">2.</span>
              <span>Découvrez les postes des propriétaires et providers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1B8A7A] font-semibold">3.</span>
              <span>Contactez-les directement via la messagerie intégrée</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1B8A7A] font-semibold">4.</span>
              <span>Réservez une visite vidéo en direct pour voir avant de réserver!</span>
            </li>
          </ul>
        </div>

        {/* View All Posts Link */}
        <Link
          to="/feed"
          className="block mt-4 text-center py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
        >
          Voir tous les postes (fil d'actualité)
        </Link>
      </div>

      <BottomNav />
      <ChatButton onClick={() => setIsChatOpen(true)} />
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}