import React, { useState } from 'react';
import { View } from './types';
import Home from './views/Home';
import EmotionCamera from './views/EmotionCamera';
import Game from './views/Game';
import Quiz from './views/Quiz';
import Breathing from './views/Breathing';
import TeacherPanel from './views/TeacherPanel';
import { HeartHandshake } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const navigate = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home onNavigate={navigate} />;
      case View.MODULE_CAMERA:
        return <EmotionCamera onBack={() => navigate(View.HOME)} />;
      case View.MODULE_GAME:
        return <Game onBack={() => navigate(View.HOME)} />;
      case View.MODULE_QUIZ:
        return <Quiz onBack={() => navigate(View.HOME)} />;
      case View.MODULE_BREATHING:
        return <Breathing onBack={() => navigate(View.HOME)} />;
      case View.TEACHER_PANEL:
        return <TeacherPanel onBack={() => navigate(View.HOME)} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-indigo-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => navigate(View.HOME)}>
              <div className="bg-indigo-600 p-2 rounded-lg text-white mr-3">
                <HeartHandshake size={24} />
              </div>
              <span className="font-bold text-xl text-indigo-900 tracking-tight">Mundo Psicomotor</span>
            </div>
            <div className="flex items-center">
              {currentView !== View.HOME && (
                <button 
                  onClick={() => navigate(View.HOME)}
                  className="text-gray-500 hover:text-indigo-600 font-medium text-sm transition-colors"
                >
                  Inicio
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow py-8 bg-sky-50 transition-all duration-300">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Educación Emocional Interactiva.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
             <span>Despliegue: GitHub Pages / Netlify</span>
             <span>•</span>
             <span>Versión 1.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;