import React from 'react';
import { View } from '../types';
import { Button, Card } from '../components/ui';
import { Camera, Gamepad2, BrainCircuit, Mic, BookOpen, Smile } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="text-center space-y-4 py-8 animate-float">
        <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-4">
          <Smile size={64} className="text-yellow-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-900">
          Mundo Psicomotor y Emocional
        </h1>
        <p className="text-xl text-indigo-600 max-w-2xl mx-auto">
          Explora, juega y aprende a regular tus emociones a través del movimiento y la tecnología.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {/* Module 1 */}
        <Card className="hover:border-purple-400 transition-colors cursor-pointer transform hover:-translate-y-2" >
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-purple-100 rounded-full text-purple-600">
              <Camera size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Espejo Emocional</h3>
            <p className="text-sm text-gray-600">Reconoce tus emociones usando la cámara e IA.</p>
            <Button onClick={() => onNavigate(View.MODULE_CAMERA)} variant="secondary" size="sm" className="w-full">
              Entrar
            </Button>
          </div>
        </Card>

        {/* Module 2 */}
        <Card className="hover:border-orange-400 transition-colors cursor-pointer transform hover:-translate-y-2">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-orange-100 rounded-full text-orange-600">
              <Gamepad2 size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Caza Emociones</h3>
            <p className="text-sm text-gray-600">Juego psicomotor: atrapa la calma y la alegría.</p>
            <Button onClick={() => onNavigate(View.MODULE_GAME)} variant="secondary" size="sm" className="w-full">
              Jugar
            </Button>
          </div>
        </Card>

        {/* Module 3 */}
        <Card className="hover:border-green-400 transition-colors cursor-pointer transform hover:-translate-y-2">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-green-100 rounded-full text-green-600">
              <BrainCircuit size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Quiz Regulador</h3>
            <p className="text-sm text-gray-600">Pon a prueba tu inteligencia emocional.</p>
            <Button onClick={() => onNavigate(View.MODULE_QUIZ)} variant="secondary" size="sm" className="w-full">
              Iniciar
            </Button>
          </div>
        </Card>

        {/* Module 4 */}
        <Card className="hover:border-blue-400 transition-colors cursor-pointer transform hover:-translate-y-2">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-blue-100 rounded-full text-blue-600">
              <Mic size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Respiración</h3>
            <p className="text-sm text-gray-600">Ejercicio guiado con control de voz.</p>
            <Button onClick={() => onNavigate(View.MODULE_BREATHING)} variant="secondary" size="sm" className="w-full">
              Respirar
            </Button>
          </div>
        </Card>
      </div>

      <div className="flex justify-center mt-12 px-4">
        <Button 
          variant="outline" 
          onClick={() => onNavigate(View.TEACHER_PANEL)}
          className="w-full md:w-auto"
        >
          <BookOpen className="w-5 h-5" />
          Acceder al Panel Docente
        </Button>
      </div>
    </div>
  );
};

export default Home;