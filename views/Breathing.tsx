import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Mic, MicOff, Play, Square } from 'lucide-react';
import { Button, Card } from '../components/ui';

interface BreathingProps {
  onBack: () => void;
}

const Breathing: React.FC<BreathingProps> = ({ onBack }) => {
  const [isActive, setIsActive] = useState(false);
  const [volume, setVolume] = useState(0);
  const [message, setMessage] = useState("Presiona iniciar para comenzar");
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  
  // Phase handling: Inhale (4s), Hold (4s), Exhale (4s)
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const startMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      
      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      setIsActive(true);
      updateVolume();
      startCycle();
    } catch (err) {
      console.error("Error accessing microphone", err);
      setMessage("No se pudo acceder al micrófono.");
    }
  };

  const stopMicrophone = () => {
    if (audioContextRef.current) audioContextRef.current.close();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsActive(false);
    setVolume(0);
  };

  const updateVolume = () => {
    if (!analyserRef.current || !dataArrayRef.current) return;
    
    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    const average = dataArrayRef.current.reduce((a, b) => a + b) / dataArrayRef.current.length;
    
    // Normalize slightly for visual effect
    setVolume(Math.min(100, average * 1.5)); 
    
    rafRef.current = requestAnimationFrame(updateVolume);
  };

  useEffect(() => {
    return () => stopMicrophone();
  }, []);

  const startCycle = () => {
    let timer = 0;
    const interval = setInterval(() => {
      if (!isActive) { // Check ref or close via closure
         // This basic interval implementation might leak if isActive changes externally without cleanup, 
         // but we clear on unmount.
      }
      
      timer = (timer + 1) % 12; // 12 second cycle
      if (timer < 4) {
        setPhase('inhale');
        setMessage("Inhala suavemente...");
      } else if (timer < 8) {
        setPhase('hold');
        setMessage("Mantén el aire...");
      } else {
        setPhase('exhale');
        setMessage("Exhala despacio (sopla suave)...");
      }
    }, 1000);
    
    // Cleanup interval when component unmounts or stops
    return () => clearInterval(interval);
  };
  
  // Need to manage the interval based on active state properly
  useEffect(() => {
    let interval: number | undefined;
    if (isActive) {
      let counter = 0;
      interval = window.setInterval(() => {
        counter++;
        const cycle = counter % 12;
        if (cycle < 4) {
          setPhase('inhale');
          setMessage("Inhala profundo...");
        } else if (cycle < 6) {
          setPhase('hold');
          setMessage("Mantén...");
        } else {
          setPhase('exhale');
          setMessage("Exhala suavemente...");
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const getCircleSize = () => {
    // Base size + volume effect
    const base = phase === 'inhale' ? 'scale-125' : phase === 'hold' ? 'scale-125' : 'scale-100';
    return base;
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
       <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft /> Volver
        </Button>
        <h2 className="text-2xl font-bold text-indigo-900">Módulo 4: Respiración Consciente</h2>
      </div>

      <Card className="flex flex-col items-center justify-center min-h-[500px] text-center space-y-8 bg-gradient-to-b from-blue-50 to-white">
        
        <div className="relative h-64 w-64 flex items-center justify-center">
          {/* Outer Breathing Circle */}
          <div 
            className={`absolute w-48 h-48 rounded-full bg-blue-200 opacity-50 transition-transform duration-[4000ms] ease-in-out ${getCircleSize()}`}
          ></div>
          
          {/* Inner Voice Reactivity Circle */}
          <div 
            className="absolute bg-blue-500 rounded-full opacity-30 transition-all duration-75"
            style={{ 
              width: `${100 + volume * 2}px`, 
              height: `${100 + volume * 2}px` 
            }}
          ></div>

          <div className="z-10 text-blue-800 font-bold text-xl">
             {phase === 'inhale' ? '👃' : phase === 'hold' ? '✋' : '🌬️'}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-indigo-800 transition-all">{message}</h3>
          {isActive && phase === 'exhale' && (
            <p className="text-sm text-gray-500">Intenta hacer que el círculo interior crezca soplando suavemente.</p>
          )}
        </div>

        <div className="flex gap-4">
          {!isActive ? (
            <Button onClick={startMicrophone} size="lg" className="animate-bounce">
              <Play className="fill-current" /> Iniciar Ejercicio
            </Button>
          ) : (
            <Button onClick={stopMicrophone} variant="danger" size="lg">
              <Square className="fill-current" /> Detener
            </Button>
          )}
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border text-sm text-gray-500 max-w-sm">
          <div className="flex items-center gap-2 justify-center mb-2">
            {isActive ? <Mic className="text-green-500 animate-pulse" /> : <MicOff />}
            <span>{isActive ? "Micrófono Activo" : "Micrófono Inactivo"}</span>
          </div>
          Este módulo usa tu micrófono para visualizar la intensidad de tu exhalación.
        </div>
      </Card>
    </div>
  );
};

export default Breathing;