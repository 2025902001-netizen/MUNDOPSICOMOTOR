import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Play, RotateCcw } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { GameItem, GameState } from '../types';

interface GameProps {
  onBack: () => void;
}

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const PLAYER_SIZE = 60;
const ITEM_SIZE = 40;

const Game: React.FC<GameProps> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  
  // Game loop refs to avoid re-renders causing resets
  const playerX = useRef(CANVAS_WIDTH / 2);
  const items = useRef<GameItem[]>([]);
  const requestRef = useRef<number>();
  const lastSpawn = useRef<number>(0);
  const scoreRef = useRef(0);

  const startGame = () => {
    setGameState(GameState.PLAYING);
    setScore(0);
    setTimeLeft(30);
    scoreRef.current = 0;
    items.current = [];
    lastSpawn.current = 0;
  };

  // Mouse movement handler
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== GameState.PLAYING || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // Constrain player within canvas
    playerX.current = Math.max(PLAYER_SIZE/2, Math.min(CANVAS_WIDTH - PLAYER_SIZE/2, x));
  };

  // Game Loop
  const update = (time: number) => {
    if (gameState !== GameState.PLAYING) return;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Spawn items
    if (time - lastSpawn.current > 800) { // Spawn every 800ms
      const type = Math.random() > 0.3 ? 'good' : 'bad';
      items.current.push({
        id: Date.now(),
        x: Math.random() * (CANVAS_WIDTH - ITEM_SIZE) + ITEM_SIZE/2,
        y: -ITEM_SIZE,
        type: type,
        emoji: type === 'good' ? (Math.random() > 0.5 ? '😊' : '😌') : (Math.random() > 0.5 ? '😠' : '😭')
      });
      lastSpawn.current = time;
    }

    // Update and Draw Items
    items.current.forEach((item, index) => {
      item.y += 3; // Speed

      // Collision Detection
      const dy = Math.abs(item.y - (CANVAS_HEIGHT - PLAYER_SIZE));
      const dx = Math.abs(item.x - playerX.current);

      if (dy < (ITEM_SIZE + PLAYER_SIZE)/2 && dx < (ITEM_SIZE + PLAYER_SIZE)/2) {
        // Collided
        if (item.type === 'good') {
          scoreRef.current += 10;
        } else {
          scoreRef.current = Math.max(0, scoreRef.current - 5);
        }
        setScore(scoreRef.current);
        items.current.splice(index, 1);
      } else if (item.y > CANVAS_HEIGHT) {
        // Missed
        items.current.splice(index, 1);
      }

      // Draw Item
      ctx.font = `${ITEM_SIZE}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.emoji, item.x, item.y);
    });

    // Draw Player (Basket/Catcher)
    ctx.fillStyle = '#4f46e5'; // indigo-600
    ctx.beginPath();
    ctx.arc(playerX.current, CANVAS_HEIGHT - PLAYER_SIZE/2, PLAYER_SIZE/2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.fillText('🤲', playerX.current, CANVAS_HEIGHT - PLAYER_SIZE/2 + 5);

    requestRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    if (gameState === GameState.PLAYING) {
      requestRef.current = requestAnimationFrame(update);
      
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameState(GameState.GAME_OVER);
            clearInterval(timer);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(timer);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft /> Volver
        </Button>
        <h2 className="text-2xl font-bold text-indigo-900">Módulo 2: Caza la Calma</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="relative p-0 overflow-hidden flex justify-center bg-sky-50">
            {gameState === GameState.IDLE && (
              <div className="absolute inset-0 z-10 bg-white/80 flex flex-col items-center justify-center p-8 text-center backdrop-blur-sm">
                <h3 className="text-3xl font-bold text-indigo-800 mb-4">¡Atrapa la Felicidad!</h3>
                <p className="text-gray-600 mb-6 text-lg">
                  Mueve el mouse (o toca) para mover la canasta. 
                  <br />Atrapa <span className="text-2xl">😊 😌</span> y evita <span className="text-2xl">😠 😭</span>.
                </p>
                <Button onClick={startGame} size="lg">
                  <Play className="fill-current" /> Jugar Ahora
                </Button>
              </div>
            )}

            {gameState === GameState.GAME_OVER && (
              <div className="absolute inset-0 z-10 bg-white/90 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-3xl font-bold text-indigo-800 mb-2">¡Tiempo Terminado!</h3>
                <p className="text-gray-500 mb-6">Tu puntuación final</p>
                <div className="text-6xl font-bold text-indigo-600 mb-8">{score} pts</div>
                <div className="flex gap-4">
                   <Button onClick={startGame} variant="primary">
                    <RotateCcw /> Jugar de nuevo
                  </Button>
                  <Button onClick={onBack} variant="outline">
                    Salir
                  </Button>
                </div>
               
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              onMouseMove={handleMouseMove}
              className="w-full h-auto cursor-crosshair touch-none max-w-[600px] bg-white border-2 border-indigo-100 rounded-lg"
            />
          </Card>
        </div>

        <div className="space-y-4">
           <Card title="Estadísticas">
             <div className="flex justify-between items-center mb-4">
               <span className="text-gray-600 font-medium">Tiempo:</span>
               <span className={`text-2xl font-bold ${timeLeft < 10 ? 'text-red-500' : 'text-indigo-600'}`}>
                 {timeLeft}s
               </span>
             </div>
             <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-xl">
               <span className="text-indigo-800 font-medium">Puntaje:</span>
               <span className="text-3xl font-bold text-indigo-700">{score}</span>
             </div>
             <div className="mt-6">
                <h4 className="font-bold text-gray-700 mb-2">Instrucciones:</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center gap-2"><span className="text-xl">😊</span> Suman 10 puntos</li>
                  <li className="flex items-center gap-2"><span className="text-xl">😠</span> Restan 5 puntos</li>
                  <li>¡Mantén el equilibrio emocional!</li>
                </ul>
             </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Game;