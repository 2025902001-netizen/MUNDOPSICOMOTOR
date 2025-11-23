import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, ChevronLeft } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';
import { analyzeEmotion } from '../services/geminiService';
import { View } from '../types';

interface EmotionCameraProps {
  onBack: () => void;
}

const EmotionCamera: React.FC<EmotionCameraProps> = ({ onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ emocion: string; mensaje: string; recomendacion: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      console.error(err);
      setError("No pudimos acceder a la cámara. Por favor verifica los permisos.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setAnalyzing(true);
    setResult(null);

    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const base64Image = canvasRef.current.toDataURL('image/png');
      
      try {
        const jsonString = await analyzeEmotion(base64Image);
        // Clean JSON string in case of extra characters
        const cleanJson = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(cleanJson);
        setResult(data);
      } catch (err) {
        setError("Hubo un error analizando la emoción. Intenta de nuevo.");
      } finally {
        setAnalyzing(false);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft /> Volver
        </Button>
        <h2 className="text-2xl font-bold text-indigo-900">Módulo 1: Espejo Emocional</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Tu Reflejo">
          <div className="relative rounded-lg overflow-hidden bg-black aspect-video mb-4 shadow-inner">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            {analyzing && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-white text-lg font-bold animate-pulse">Analizando con IA...</div>
              </div>
            )}
            {error && (
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center p-4 text-center">
                <p className="text-white">{error}</p>
                <Button variant="secondary" onClick={startCamera} className="mt-4">Reintentar</Button>
              </div>
            )}
          </div>
          <canvas ref={canvasRef} className="hidden" />
          
          <div className="flex justify-center">
            <Button 
              onClick={captureAndAnalyze} 
              disabled={analyzing || !!error}
              className="w-full md:w-auto"
            >
              <Camera className="w-5 h-5" />
              {analyzing ? 'Analizando...' : 'Analizar Emoción'}
            </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Resultado del Análisis" className="h-full border-l-4 border-l-indigo-500">
            {!result ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-60">
                <Smile size={64} className="mb-4" />
                <p>Toma una foto para descubrir qué dice tu rostro.</p>
              </div>
            ) : (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Emoción Detectada</h3>
                  <Badge color="bg-indigo-100 text-indigo-800 text-lg py-2 px-4">
                    {result.emocion}
                  </Badge>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-xl">
                  <h3 className="text-sm font-bold text-blue-800 mb-1">Feedback</h3>
                  <p className="text-blue-900 italic">"{result.mensaje}"</p>
                </div>

                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <h3 className="text-sm font-bold text-green-800 mb-1">Actividad Sugerida</h3>
                  <p className="text-green-900">{result.recomendacion}</p>
                </div>

                <Button variant="outline" onClick={() => setResult(null)} className="w-full">
                  <RefreshCw className="w-4 h-4" /> Intentar otra vez
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

// Quick helper icon for empty state
const Smile = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
    <line x1="9" y1="9" x2="9.01" y2="9"></line>
    <line x1="15" y1="9" x2="15.01" y2="9"></line>
  </svg>
);

export default EmotionCamera;