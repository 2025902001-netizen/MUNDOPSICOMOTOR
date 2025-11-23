import React from 'react';
import { ChevronLeft, BookOpen, Activity, Heart, Lightbulb } from 'lucide-react';
import { Button, Card } from '../components/ui';

interface TeacherPanelProps {
  onBack: () => void;
}

const TeacherPanel: React.FC<TeacherPanelProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft /> Volver al Inicio
        </Button>
        <h2 className="text-3xl font-bold text-indigo-900">Panel Docente</h2>
      </div>
      
      <p className="text-lg text-gray-600 mb-6">
        Recursos pedagógicos para integrar la psicomotricidad y la regulación emocional en el aula.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Objetivos Pedagógicos">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="bg-blue-100 p-2 rounded-lg h-fit text-blue-600"><Activity size={20} /></div>
              <p className="text-gray-700 text-sm"><strong>Conciencia Corporal:</strong> Que el estudiante identifique cómo se manifiestan las emociones en su cuerpo (tensión, relajación, respiración).</p>
            </li>
            <li className="flex gap-3">
              <div className="bg-purple-100 p-2 rounded-lg h-fit text-purple-600"><Heart size={20} /></div>
              <p className="text-gray-700 text-sm"><strong>Alfabetización Emocional:</strong> Nombrar correctamente las emociones (Ira vs Molestia, Tristeza vs Nostalgia).</p>
            </li>
            <li className="flex gap-3">
              <div className="bg-green-100 p-2 rounded-lg h-fit text-green-600"><Lightbulb size={20} /></div>
              <p className="text-gray-700 text-sm"><strong>Estrategias de Regulación:</strong> Proveer herramientas prácticas (respiración, pausa, movimiento) para gestionar impulsos.</p>
            </li>
          </ul>
        </Card>

        <Card title="El Vínculo Psicomotor">
          <div className="prose prose-indigo text-sm text-gray-700">
            <p className="mb-4">
              La <strong>psicomotricidad</strong> no es solo movimiento; es la conexión entre lo cognitivo, lo emocional y lo motor.
            </p>
            <p className="mb-4">
              Cuando un niño juega a "atrapar emociones" (Módulo 2), está practicando la <strong>inhibición conductual</strong>: detenerse ante un estímulo negativo y actuar ante uno positivo.
            </p>
            <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
              <span className="font-bold text-indigo-800">Tip de Aula:</span>
              <p className="mt-1">Antes de un examen, utilice el ejercicio de respiración (Módulo 4) durante 3 minutos para reducir los niveles de cortisol del grupo.</p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Actividades Sugeridas para el Aula (Offline)" className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-700 border-b pb-2">1. El Semáforo Corporal</h4>
            <p className="text-sm text-gray-600">
              Los estudiantes caminan por el aula. Al decir "Rojo", se congelan y notan su tensión. "Verde", caminan relajados. Ayuda a identificar estados de tensión muscular.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-700 border-b pb-2">2. Estatuas de Emoción</h4>
            <p className="text-sm text-gray-600">
              El docente dice una emoción y los alumnos deben crear una postura corporal que la represente sin moverse. Se reflexiona sobre cómo cambia la postura (hombros caídos, puños cerrados).
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-indigo-700 border-b pb-2">3. La Caja de la Calma</h4>
            <p className="text-sm text-gray-600">
              Crear una caja física con objetos sensoriales (pelotas blandas, plumas, fotos de paisajes). Cuando un alumno se desregula, puede ir a la zona de calma y usar la caja.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TeacherPanel;