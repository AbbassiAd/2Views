import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Clock, Star, CheckCircle, Video, Shield, CreditCard, AlertCircle } from 'lucide-react';
import { mockHotels, mockActivities } from '../data/mockData';
import { BottomNav } from '../components/BottomNav';

export default function NewBookingScreen() {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Find the provider in all places
  const allPlaces = [...mockHotels, ...mockActivities];
  let provider = null;
  let place = null;

  for (const p of allPlaces) {
    const found = p.liveProviders.find(lp => lp.id === providerId);
    if (found) {
      provider = found;
      place = p;
      break;
    }
  }

  if (!provider || !place) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Provider non trouvé</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-[#1B8A7A] hover:underline"
          >
            Retour
          </button>
        </div>
      </div>
    );
  }

  const totalAmount = provider.price + 1; // +1 for service fee

  const handleBooking = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setBookingComplete(true);
      // Navigate to bookings screen after a delay
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    }, 1500);
  };

  const getUserTypeBadge = (userType: string) => {
    switch (userType) {
      case 'owner':
        return { label: 'Propriétaire', color: 'bg-[#1B8A7A] text-white' };
      case 'provider':
        return { label: 'Provider', color: 'bg-[#D2613B] text-white' };
      default:
        return { label: 'Guide', color: 'bg-gray-200 text-gray-700' };
    }
  };

  const badge = getUserTypeBadge(provider.user.userType);

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#5FB3A3] to-[#1B8A7A] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Réservation confirmée !</h2>
          <p className="text-gray-600 mb-6">
            Votre paiement est <span className="font-semibold text-[#D2613B]">en attente</span>. Vous serez facturé uniquement après la fin du live.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-yellow-900 mb-1">En attente du live</p>
                <p className="text-xs text-yellow-700">
                  {provider.user.name} vous notifiera quand le live démarrera
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500">Redirection vers vos réservations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#1B8A7A] text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">Réserver un Live</h1>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Place Info */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
          <div className="flex gap-4 mb-4">
            <img
              src={place.photos[0]}
              alt={place.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 mb-1">{place.name}</h2>
              <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4" />
                <span>{place.city}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-gray-900">{place.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Provider Info */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4">Votre guide</h3>
          <div className="flex items-center gap-4">
            <img
              src={provider.user.avatar}
              alt={provider.user.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#5FB3A3]"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900">{provider.user.name}</span>
                {provider.user.verified && (
                  <CheckCircle className="w-4 h-4 text-[#1B8A7A] fill-[#1B8A7A]" />
                )}
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
                  {badge.label}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span>{provider.user.rating}</span>
                </div>
                <span>•</span>
                <span>{provider.user.toursCompleted} tours</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-700">{provider.description}</p>
          </div>
        </div>

        {/* Live Details */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4">Détails du live</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#5FB3A3] bg-opacity-20 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#1B8A7A]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Durée</p>
                  <p className="font-semibold text-gray-900">{provider.duration} minutes</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#5FB3A3] bg-opacity-20 rounded-full flex items-center justify-center">
                  <Video className="w-5 h-5 text-[#1B8A7A]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Format</p>
                  <p className="font-semibold text-gray-900">Vidéo en direct</p>
                </div>
              </div>
            </div>
            {provider.isAvailable && (
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-700 font-medium">Disponible jusqu'à {provider.availableUntil}</span>
              </div>
            )}
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4">Ce qui est inclus</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-700">Visite vidéo en direct avec interaction en temps réel</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-700">Posez vos questions pendant le tour</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-700">Découvrez le lieu en temps réel</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-700">Paiement uniquement après le live</span>
            </div>
          </div>
        </div>

        {/* Safety Badge */}
        <div className="bg-gradient-to-r from-[#5FB3A3]/10 to-[#1B8A7A]/10 rounded-2xl p-4 mb-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-[#1B8A7A]" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 text-sm">Guide vérifié</p>
            <p className="text-xs text-gray-600">Identité vérifiée • Paiement sécurisé</p>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#1B8A7A]" />
            Informations de paiement
          </h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Prix du live</span>
              <span className="font-semibold text-gray-900">{provider.price} DH</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <span className="text-gray-700">Frais de service</span>
              <span className="font-semibold text-gray-900">1 DH</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-[#1B8A7A]">{totalAmount} DH</span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-900 mb-1">Paiement en attente</p>
                <p className="text-xs text-yellow-700">
                  Votre carte ne sera débitée qu'après la fin du live. Si le live n'a pas lieu, vous ne serez pas facturé.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Book Button */}
        <button
          onClick={handleBooking}
          disabled={isProcessing}
          className={`w-full py-4 rounded-xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2 ${
            isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-[#1B8A7A] hover:bg-[#5FB3A3] text-white hover:shadow-xl'
          }`}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Traitement en cours...</span>
            </>
          ) : (
            <>
              <Video className="w-5 h-5" />
              <span>Confirmer la réservation</span>
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-500 mt-3">
          En réservant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité
        </p>
      </div>

      <BottomNav />
    </div>
  );
}