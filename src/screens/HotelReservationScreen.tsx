import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { mockHotels, mockRoomTypes, currentUser } from '../data/mockData';
import type { RoomType } from '../data/mockData';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Check,
  Wifi,
  Wind,
  Coffee,
  Square,
  Bed
} from 'lucide-react';

export default function HotelReservationScreen() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  
  const hotel = mockHotels.find(h => h.id === hotelId);
  const roomTypes = mockRoomTypes[hotelId || ''] || [];
  
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [guestName, setGuestName] = useState(currentUser.name);
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [step, setStep] = useState<'dates' | 'room' | 'details' | 'confirm'>('dates');

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Hôtel non trouvé</h2>
          <button
            onClick={() => navigate('/home')}
            className="text-[#1B8A7A] hover:underline"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const numberOfNights = calculateNights();
  const totalPrice = selectedRoom ? selectedRoom.price * numberOfNights : 0;

  const handleConfirmReservation = () => {
    // Simulate reservation creation
    alert(`Réservation confirmée! 
    
Hôtel: ${hotel.name}
Chambre: ${selectedRoom?.name}
Dates: ${checkInDate} au ${checkOutDate}
Nuits: ${numberOfNights}
Total: ${totalPrice} MAD

Un email de confirmation a été envoyé à ${guestEmail}`);
    
    navigate('/my-bookings');
  };

  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('wifi')) return <Wifi className="w-4 h-4" />;
    if (amenity.toLowerCase().includes('climatisation')) return <Wind className="w-4 h-4" />;
    if (amenity.toLowerCase().includes('déjeuner') || amenity.toLowerCase().includes('café')) return <Coffee className="w-4 h-4" />;
    return <Check className="w-4 h-4" />;
  };

  // Minimum date is today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => step === 'dates' ? navigate(`/place/${hotelId}`) : setStep(
              step === 'room' ? 'dates' : 
              step === 'details' ? 'room' : 
              'details'
            )}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex-1">
            <h1 className="font-bold text-lg">Réserver un séjour</h1>
            <p className="text-sm text-gray-600">{hotel.name}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            {['dates', 'room', 'details', 'confirm'].map((s, index) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`flex-1 h-2 rounded-full ${
                  step === s ? 'bg-[#1B8A7A]' : 
                  ['dates', 'room', 'details', 'confirm'].indexOf(step) > index ? 'bg-[#1B8A7A]' : 
                  'bg-gray-200'
                }`} />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-600">Dates</span>
            <span className="text-xs text-gray-600">Chambre</span>
            <span className="text-xs text-gray-600">Info</span>
            <span className="text-xs text-gray-600">Confirmer</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Step 1: Select Dates */}
        {step === 'dates' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4">Choisissez vos dates</h2>
              
              <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#1B8A7A]" />
                      Date d'arrivée
                    </div>
                  </label>
                  <input
                    type="date"
                    value={checkInDate}
                    min={today}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#1B8A7A]" />
                      Date de départ
                    </div>
                  </label>
                  <input
                    type="date"
                    value={checkOutDate}
                    min={checkInDate || today}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                    disabled={!checkInDate}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#1B8A7A]" />
                      Nombre de voyageurs
                    </div>
                  </label>
                  <select
                    value={numberOfGuests}
                    onChange={(e) => setNumberOfGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'voyageur' : 'voyageurs'}</option>
                    ))}
                  </select>
                </div>

                {numberOfNights > 0 && (
                  <div className="bg-[#1B8A7A]/10 rounded-xl p-4 border border-[#1B8A7A]/30">
                    <p className="text-sm text-[#1B8A7A] font-medium">
                      ✓ {numberOfNights} {numberOfNights === 1 ? 'nuit' : 'nuits'} sélectionnée{numberOfNights > 1 ? 's' : ''}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setStep('room')}
              disabled={!checkInDate || !checkOutDate}
              className="w-full bg-[#1B8A7A] text-white py-4 rounded-xl font-semibold hover:bg-[#5FB3A3] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </div>
        )}

        {/* Step 2: Select Room */}
        {step === 'room' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-2">Choisissez votre chambre</h2>
              <p className="text-sm text-gray-600 mb-4">
                Du {new Date(checkInDate).toLocaleDateString('fr-FR')} au {new Date(checkOutDate).toLocaleDateString('fr-FR')} • {numberOfNights} {numberOfNights === 1 ? 'nuit' : 'nuits'}
              </p>

              <div className="space-y-4">
                {roomTypes.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer transition-all ${
                      selectedRoom?.id === room.id ? 'ring-2 ring-[#1B8A7A]' : 'hover:shadow-md'
                    }`}
                  >
                    <div className="relative h-48">
                      <img 
                        src={room.photos[0]} 
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                      {room.availableRooms <= 2 && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                          Plus que {room.availableRooms}!
                        </div>
                      )}
                      {selectedRoom?.id === room.id && (
                        <div className="absolute top-3 left-3 bg-[#1B8A7A] text-white w-8 h-8 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5" />
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{room.name}</h3>
                          <p className="text-sm text-gray-600">{room.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 my-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Square className="w-4 h-4" />
                          <span>{room.size}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{room.capacity} pers.</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bed className="w-4 h-4" />
                          <span>{room.beds}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 my-3">
                        {room.amenities.slice(0, 4).map((amenity, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </div>
                        ))}
                        {room.amenities.length > 4 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{room.amenities.length - 4} autres
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div>
                          <p className="text-2xl font-bold text-[#1B8A7A]">{room.price} MAD</p>
                          <p className="text-xs text-gray-500">par nuit</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900">{room.price * numberOfNights} MAD</p>
                          <p className="text-xs text-gray-500">pour {numberOfNights} {numberOfNights === 1 ? 'nuit' : 'nuits'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep('details')}
              disabled={!selectedRoom}
              className="w-full bg-[#1B8A7A] text-white py-4 rounded-xl font-semibold hover:bg-[#5FB3A3] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </div>
        )}

        {/* Step 3: Guest Details */}
        {step === 'details' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4">Informations du voyageur</h2>

              <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                    placeholder="Votre nom complet"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                    placeholder="votre.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                    placeholder="+212 6 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Demandes spéciales (optionnel)
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A] resize-none"
                    placeholder="Ex: Arrivée tardive, chambre en étage élevé, etc."
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep('confirm')}
              disabled={!guestName || !guestEmail || !guestPhone}
              className="w-full bg-[#1B8A7A] text-white py-4 rounded-xl font-semibold hover:bg-[#5FB3A3] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 'confirm' && selectedRoom && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4">Confirmer la réservation</h2>

              {/* Booking Summary */}
              <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4 mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{hotel.name}</h3>
                  <p className="text-sm text-gray-600">{hotel.address}, {hotel.city}</p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="font-semibold mb-2">{selectedRoom.name}</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Arrivée</span>
                      <span className="font-medium text-gray-900">
                        {new Date(checkInDate).toLocaleDateString('fr-FR', { 
                          weekday: 'short', 
                          day: 'numeric', 
                          month: 'short' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Départ</span>
                      <span className="font-medium text-gray-900">
                        {new Date(checkOutDate).toLocaleDateString('fr-FR', { 
                          weekday: 'short', 
                          day: 'numeric', 
                          month: 'short' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Voyageurs</span>
                      <span className="font-medium text-gray-900">{numberOfGuests} personne{numberOfGuests > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{selectedRoom.price} MAD × {numberOfNights} {numberOfNights === 1 ? 'nuit' : 'nuits'}</span>
                      <span className="font-medium">{totalPrice} MAD</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Frais de service</span>
                      <span className="font-medium">Gratuit</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span className="text-[#1B8A7A]">{totalPrice} MAD</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Info */}
              <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                <h3 className="font-semibold mb-3">Informations du voyageur</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nom</span>
                    <span className="font-medium">{guestName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email</span>
                    <span className="font-medium">{guestEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Téléphone</span>
                    <span className="font-medium">{guestPhone}</span>
                  </div>
                  {specialRequests && (
                    <div className="pt-2 border-t border-gray-200">
                      <span className="text-gray-600 block mb-1">Demandes spéciales</span>
                      <span className="font-medium text-sm">{specialRequests}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-blue-900">
                  💳 <strong>Paiement à l'arrivée</strong>
                  <br />
                  Aucun paiement en ligne requis. Vous paierez directement à l'hôtel lors de votre arrivée.
                </p>
              </div>

              {/* Cancellation Policy */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4">
                <p className="text-xs text-gray-600">
                  <strong>Politique d'annulation :</strong> Annulation gratuite jusqu'à 48h avant l'arrivée. 
                  Après ce délai, des frais peuvent s'appliquer.
                </p>
              </div>
            </div>

            <button
              onClick={handleConfirmReservation}
              className="w-full bg-[#1B8A7A] text-white py-4 rounded-xl font-semibold hover:bg-[#5FB3A3] transition-colors shadow-lg hover:shadow-xl"
            >
              Confirmer la réservation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}