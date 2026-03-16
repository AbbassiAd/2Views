import { Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function NotFoundScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-blue-500 to-blue-600 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-32 h-32 bg-white/10 backdrop-blur-sm rounded-full mb-6">
          <span className="text-8xl font-bold text-white">404</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Page introuvable</h1>
        <p className="text-cyan-100 mb-8 max-w-md">
          Oups! La page que vous cherchez n'existe pas. Retournons à ChofLmghrib.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </button>
          <button
            onClick={() => navigate('/home')}
            className="flex items-center gap-2 bg-white text-cyan-600 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-50 transition-all shadow-lg"
          >
            <Home className="w-5 h-5" />
            Accueil
          </button>
        </div>
      </div>
    </div>
  );
}