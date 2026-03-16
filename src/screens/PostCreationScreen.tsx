import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, MapPin, Clock, DollarSign, X, Image as ImageIcon } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export default function PostCreationScreen() {
  const navigate = useNavigate();
  const [locationType, setLocationType] = useState<'hotel' | 'restaurant' | 'activity'>('hotel');
  const [locationName, setLocationName] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [availableUntil, setAvailableUntil] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('10');
  const [photos, setPhotos] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - navigate back to home
    navigate('/home');
  };

  const handlePhotoAdd = () => {
    // Mock photo upload
    const mockPhoto = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800';
    setPhotos([...photos, mockPhoto]);
  };

  const handlePhotoRemove = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const locationTypes = [
    { id: 'hotel', label: 'Hotel', icon: '🏨' },
    { id: 'restaurant', label: 'Restaurant', icon: '🍽️' },
    { id: 'activity', label: 'Activity', icon: '🎯' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold">Create Live Tour</h1>
            <button
              onClick={() => navigate('/home')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-cyan-100 text-sm">Share your location and help travelers</p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              What type of place are you at?
            </label>
            <div className="grid grid-cols-3 gap-3">
              {locationTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setLocationType(type.id as any)}
                  className={`p-4 rounded-2xl text-center transition-all ${
                    locationType === type.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{type.icon}</div>
                  <div className="text-sm font-medium">{type.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Location Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Location Name
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g., Grand Azure Resort & Spa"
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none bg-white"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Address / Location
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g., Bali, Indonesia"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none bg-white"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell travelers what you can show them during the live tour..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none resize-none bg-white"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {description.length}/300 characters
            </p>
          </div>

          {/* Photos */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Photos
            </label>
            <div className="grid grid-cols-3 gap-3">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square">
                  <img
                    src={photo}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => handlePhotoRemove(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {photos.length < 6 && (
                <button
                  type="button"
                  onClick={handlePhotoAdd}
                  className="aspect-square bg-white border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-cyan-500 hover:bg-cyan-50 transition-all"
                >
                  <Camera className="w-6 h-6 text-gray-400" />
                  <span className="text-xs text-gray-600">Add Photo</span>
                </button>
              )}
            </div>
          </div>

          {/* Time and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Available Until
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="time"
                  value={availableUntil}
                  onChange={(e) => setAvailableUntil(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Price (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="8"
                  min="1"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none bg-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Tour Duration: {duration} minutes
            </label>
            <input
              type="range"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="5"
              max="30"
              step="5"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5 min</span>
              <span>15 min</span>
              <span>30 min</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl"
          >
            Post Live Tour
          </button>
        </form>
      </div>

      <BottomNav />
    </div>
  );
}
