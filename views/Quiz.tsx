import React, { useState } from 'react';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { Question } from '../types';

interface QuizProps {
  onBack: () => void;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Cuando te sientes muy enojado, ¿qué es lo primero que haces?",
    options: [
      { text: "Grito o rompo algo inmediatamente.", score: 1 },
      { text: "Me guardo el enojo y no digo nada.", score: 2 },
      { text: "Respiro hondo y trato de calmarme antes de hablar.", score: 3 }
    ]
  },
  {
    id: 2,
    text: "Tienes un examen difícil mañana y sientes nervios. Tú...",
    options: [
      { text: "No puedo dormir y pienso que reprobaré.", score: 1 },
      { text: "Trato de distraerme viendo videos.", score: 2 },
      { text: "Organizo mi tiempo y confío en lo que estudié.", score: 3 }
    ]
  },
  {
    id: 3,
    text: "Un amigo te dice algo que te duele. ¿Cómo reaccionas?",
    options: [
      { text: "Le digo algo hiriente también.", score: 1 },
      { text: "Le explico cómo me siento sin atacar.", score: 3 },
      { text: "Dejo de hablarle para siempre.", score: 1 }
    ]
  },
  {
    id: 4,
    text: "¿Qué haces cuando te sientes muy triste?",
    options: [
      { text: "Busco apoyo en alguien de confianza o lloro si lo necesito.", score: 3 },
      { text: "Me aíslo y no quiero ver a nadie.", score: 2 },
      { text: "Finjo que estoy feliz.", score: 1 }
    ]
  },
  {
    id: 5,
    text: "Notas que tu cuerpo está tenso. ¿Qué piensas?",
    options: [
      { text: "No le doy importancia.", score: 1 },
      { text: "Probablemente estoy estresado, necesito estirarme.", score: 3 },
      { text: "Me quejo del dolor todo el día.", score: 2 }
    ]
  }
];

const Quiz: React.FC<QuizProps> = ({ onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (points: number) => {
    const newScore = score + points;
    if (currentQuestion < QUESTIONS.length - 1) {
      setScore(newScore);
      setCurrentQuestion(prev => prev + 1);
    } else {
      setScore(newScore);
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setFinished(false);
  };

  const getResult = () => {
    // Max score = 15, Min score = 5
    if (score >= 13) return {
      level: "Alta Regulación",
      color: "text-green-600",
      desc: "¡Excelente! Tienes grandes herramientas para gestionar tus emociones. Eres un ejemplo de calma y asertividad."
    };
    if (score >= 9) return {
      level: "Regulación Media",
      color: "text-yellow-600",
      desc: "Vas por buen camino. A veces las emociones te ganan, pero sabes reconocerlas. ¡Sigue practicando la pausa antes de actuar!"
    };
    return {
      level: "Baja Regulación",
      color: "text-orange-600",
      desc: "Las emociones a veces toman el control. No te preocupes, la regulación se entrena como un músculo. Usa los módulos de respiración de esta app."
    };
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft /> Volver
        </Button>
        <h2 className="text-2xl font-bold text-indigo-900">Módulo 3: Test de Regulación</h2>
      </div>

      <Card className="min-h-[400px] flex flex-col justify-center">
        {!finished ? (
          <div className="space-y-8">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` }}
              ></div>
            </div>
            
            <div className="text-center">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Pregunta {currentQuestion + 1} de {QUESTIONS.length}</span>
              <h3 className="text-2xl font-bold text-gray-800 mt-4 mb-8">
                {QUESTIONS[currentQuestion].text}
              </h3>

              <div className="grid gap-4">
                {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt.score)}
                    className="p-4 text-left border-2 border-indigo-100 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-medium text-gray-700"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block p-4 rounded-full bg-green-100 text-green-600 mb-4">
              <CheckCircle2 size={64} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800">Resultado Final</h3>
            
            <div className="py-6">
              <p className="text-gray-500 mb-2">Tu nivel de regulación emocional es:</p>
              <h4 className={`text-4xl font-black ${getResult().color} mb-4`}>{getResult().level}</h4>
              <p className="text-lg text-gray-700 max-w-lg mx-auto bg-gray-50 p-6 rounded-xl italic">
                "{getResult().desc}"
              </p>
            </div>

            <Button onClick={resetQuiz} size="lg">
              Repetir Test
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Quiz;