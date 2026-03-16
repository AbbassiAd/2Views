import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { mockBookings, mockLiveSessions, currentUser } from '../data/mockData';
import { 
  Video as VideoIcon, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  MessageSquare, 
  X,
  Users,
  Play,
  AlertCircle
} from 'lucide-react';

export default function LiveVideoScreen() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', sender: 'provider', name: 'Guide', text: 'Bienvenue ! Prêt pour la visite ?' },
  ]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isLiveStarted, setIsLiveStarted] = useState(false);
  const [participantsCount, setParticipantsCount] = useState(1);
  
  const booking = mockBookings.find(b => b.id === bookingId);
  const session = booking ? mockLiveSessions.find(s => s.bookingId === booking.id) : null;

  // Check if current user is the creator
  const isCreator = booking && booking.provider.user.id === currentUser.id;

  useEffect(() => {
    if (session && session.status === 'live') {
      setIsLiveStarted(true);
      setParticipantsCount(session.viewersCount);
    }
  }, [session]);

  useEffect(() => {
    if (isLiveStarted) {
      const timer = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isLiveStarted]);

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Réservation non trouvée</h2>
          <button
            onClick={() => navigate('/my-bookings')}
            className="text-[#5FB3A3] hover:underline"
          >
            Retour aux réservations
          </button>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartLive = () => {
    setIsLiveStarted(true);
    // Simulate sending notifications to all participants
    setMessages(prev => [...prev, {
      id: String(Date.now()),
      sender: 'system',
      name: 'Système',
      text: '🔴 Live démarré ! Des notifications ont été envoyées à tous les participants.'
    }]);
  };

  const handleEndCall = () => {
  
      navigate('/my-bookings');
    
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages(prev => [...prev, {
        id: String(Date.now()),
        sender: 'user',
        name: currentUser.name,
        text: message
      }]);
      setMessage('');
    }
  };

  // If creator hasn't started the live yet
  if (isCreator && !isLiveStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
        <div className="bg-gray-800 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-20 h-20 bg-[#1B8A7A] rounded-full flex items-center justify-center mx-auto mb-6">
            <VideoIcon className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Prêt à démarrer le live ?</h2>
          <p className="text-gray-300 mb-2">
            {booking.place.name}
          </p>
          <p className="text-sm text-gray-400 mb-6">
            {booking.place.city}
          </p>

          <div className="bg-gray-700 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-300 text-sm">Participant</span>
              <span className="text-white font-medium">{booking.bookedBy.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300 text-sm">Durée prévue</span>
              <span className="text-white font-medium">{booking.provider.duration} min</span>
            </div>
          </div>

          <div className="bg-yellow-900 bg-opacity-30 border border-yellow-600 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-yellow-300 mb-1">Notification automatique</p>
                <p className="text-xs text-yellow-400">
                  Une notification sera envoyée automatiquement à tous les participants quand vous démarrez le live.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartLive}
            className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold hover:bg-green-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mb-3"
          >
            <Play className="w-6 h-6" />
            Démarrer le Live
          </button>

          <button
            onClick={() => navigate('/my-bookings')}
            className="w-full bg-gray-700 text-white py-3 rounded-xl font-medium hover:bg-gray-600 transition-colors"
          >
            Annuler
          </button>
        </div>
      </div>
    );
  }

  // If participant and live hasn't started
  if (!isCreator && !isLiveStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
        <div className="bg-gray-800 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 relative">
            <VideoIcon className="w-10 h-10 text-gray-400" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">En attente du live...</h2>
          <p className="text-gray-300 mb-2">
            {booking.place.name}
          </p>
          <p className="text-sm text-gray-400 mb-6">
            Avec {booking.provider.user.name}
          </p>

          <div className="bg-yellow-900 bg-opacity-30 border border-yellow-600 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0 mt-2 animate-pulse" />
              <div className="text-left">
                <p className="text-sm font-medium text-yellow-300 mb-1">Live pas encore démarré</p>
                <p className="text-xs text-yellow-400">
                  {booking.provider.user.name} n'a pas encore démarré le live. Vous recevrez une notification dès qu'il commencera.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/my-bookings')}
            className="w-full bg-gray-700 text-white py-3 rounded-xl font-medium hover:bg-gray-600 transition-colors"
          >
            Retour aux réservations
          </button>
        </div>
      </div>
    );
  }

  // Live is active
  return (
    <div className="h-screen bg-gray-900 flex flex-col overflow-hidden">
      {/* Video Area */}
      <div className="flex-1 relative bg-black">
        {/* Video Player */}
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/G2iAGKXu1KA?autoplay=1&mute=0&controls=1&loop=1&playlist=G2iAGKXu1KA"
            title="Live Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-4 z-10">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-red-500 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-white text-sm font-medium">LIVE</span>
              </div>
              <span className="text-white text-sm font-medium">{formatTime(elapsedTime)}</span>
            </div>
            <div className="flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full">
             
            </div>
          </div>
        </div>

        {/* Place Info Overlay */}
        <div className="absolute bottom-24 left-4 right-4 z-10">
          <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
            <h3 className="text-white font-semibold text-lg mb-1">{booking.place.name}</h3>
            <p className="text-gray-300 text-sm">{booking.place.city}</p>
            <p className="text-gray-400 text-xs mt-1">Avec {booking.provider.user.name}</p>
          </div>
        </div>

        {/* Chat Overlay */}
        {isChatOpen && (
          <div className="absolute right-4 bottom-24 top-20 w-80 bg-black/80 backdrop-blur-lg rounded-2xl flex flex-col z-20">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-white font-semibold">Chat</h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-xl ${
                    msg.sender === 'system'
                      ? 'bg-yellow-500/20 border border-yellow-500/50'
                      : msg.sender === 'user'
                      ? 'bg-[#1B8A7A]/30 border border-[#1B8A7A]'
                      : 'bg-gray-700'
                  }`}
                >
                  <p className="text-xs text-gray-400 mb-1">{msg.name}</p>
                  <p className="text-white text-sm">{msg.text}</p>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Tapez un message..."
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B8A7A]"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-[#1B8A7A] text-white px-4 py-2 rounded-xl hover:bg-[#5FB3A3] transition-colors"
                >
                  Envoyer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="bg-gray-900 p-4 border-t border-gray-800">
        <div className="max-w-md mx-auto flex items-center justify-center gap-4">
          {/* Mute/Unmute */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              isMuted ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isMuted ? (
              <MicOff className="w-6 h-6 text-white" />
            ) : (
              <Mic className="w-6 h-6 text-white" />
            )}
          </button>

          {/* Video On/Off */}
          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              !isVideoOn ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isVideoOn ? (
              <VideoIcon className="w-6 h-6 text-white" />
            ) : (
              <VideoOff className="w-6 h-6 text-white" />
            )}
          </button>

          {/* End Call */}
          <button
            onClick={handleEndCall}
            className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-colors"
          >
            <PhoneOff className="w-6 h-6 text-white" />
          </button>

          {/* Chat Toggle */}
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors relative"
          >
            <MessageSquare className="w-6 h-6 text-white" />
            {messages.length > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-[#D2613B] rounded-full text-xs text-white flex items-center justify-center">
                {messages.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}