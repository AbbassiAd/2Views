import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, Hotel, Compass, MapPin, Star, Video } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { ChatButton } from '../components/ChatButton';
import { ChatBot } from '../components/ChatBot';
import { mockHotels, mockActivities } from '../data/mockData';

export default function PlacesListScreen() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const isHotel = categoryId === 'hotel';
  const places = isHotel ? mockHotels : mockActivities;

  const categoryInfo = {
    hotel: {
      label: 'Hôtels',
      icon: Hotel,
      color: 'text-[#1B8A7A]',
      bg: 'bg-[#1B8A7A]',
    },
    activity: {
      label: 'Activités',
      icon: Compass,
      color: 'text-[#D2613B]',
      bg: 'bg-[#D2613B]',
    },
  };

  const info = categoryInfo[categoryId as keyof typeof categoryInfo];
  const Icon = info?.icon || Hotel;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className={`${info?.bg} text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg`}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 flex-1">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-3">
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{info?.label}</h1>
                <p className="text-sm opacity-90">{places.length} {isHotel ? 'établissements' : 'activités'} au Maroc</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Places List */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {places.map((place) => (
            <Link
              key={place.id}
              to={`/place/${place.id}`}
              className="block"
            >
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image */}
                <div className="relative h-48">
                  <img
                    src={place.photos[0]}
                    alt={place.name}
                    className="w-full h-full object-cover"
                  />
                  {place.liveProviders.length > 0 && (
                    <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                      <Video className="w-3 h-3" />
                      <span>{place.liveProviders.length} live {place.liveProviders.length === 1 ? 'disponible' : 'disponibles'}</span>
                    </div>
                  )}
                  {place.category && (
                    <div className="absolute top-3 right-3 bg-black bg-opacity-50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {place.category}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {place.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{place.city}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-gray-900">{place.rating}</span>
                      <span className="text-sm text-gray-500">({place.reviewsCount} avis)</span>
                    </div>
                    {place.priceRange && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm font-medium text-gray-700">{place.priceRange}</span>
                      </>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {place.description}
                  </p>

                  {/* Amenities */}
                  {place.amenities && place.amenities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {place.amenities.slice(0, 3).map((amenity, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                        >
                          {amenity}
                        </span>
                      ))}
                      {place.amenities.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-full text-xs">
                          +{place.amenities.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Live Providers Preview */}
                  {place.liveProviders.length > 0 && (
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {place.liveProviders.slice(0, 3).map((provider) => (
                            <img
                              key={provider.id}
                              src={provider.user.avatar}
                              alt={provider.user.name}
                              className="w-8 h-8 rounded-full border-2 border-white object-cover"
                            />
                          ))}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-600">
                            <span className="font-semibold text-[#1B8A7A]">
                              {place.liveProviders.length} {place.liveProviders.length === 1 ? 'personne' : 'personnes'}
                            </span>
                            {' '}prêt{place.liveProviders.length > 1 ? 'es' : ''} pour un live
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#1B8A7A]">
                          à partir de {Math.min(...place.liveProviders.map(p => p.price))} DH
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {places.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Aucun résultat</h3>
            <p className="text-gray-600 text-sm">Revenez bientôt pour découvrir de nouveaux {isHotel ? 'hôtels' : 'activités'}</p>
          </div>
        )}
      </div>

      <BottomNav />
      <ChatButton onClick={() => setIsChatOpen(true)} />
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}