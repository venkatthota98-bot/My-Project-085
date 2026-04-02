import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 90;

type Point = { x: number; y: number };

export function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [score, setScore] = useState(0);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreChange(0);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setHasStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameOver) return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === ' ' && hasStarted) {
        setIsPaused(p => !p);
        return;
      }
      if (!hasStarted && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key.toLowerCase())) {
        setHasStarted(true);
      }
      const currentDir = directionRef.current;
      switch (e.key.toLowerCase()) {
        case 'arrowup':
        case 'w': if (currentDir.y !== 1) setDirection({ x: 0, y: -1 }); break;
        case 'arrowdown':
        case 's': if (currentDir.y !== -1) setDirection({ x: 0, y: 1 }); break;
        case 'arrowleft':
        case 'a': if (currentDir.x !== 1) setDirection({ x: -1, y: 0 }); break;
        case 'arrowright':
        case 'd': if (currentDir.x !== -1) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver, isPaused, hasStarted]);

  useEffect(() => {
    if (isGameOver || isPaused || !hasStarted) return;
    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { x: head.x + directionRef.current.x, y: head.y + directionRef.current.y };
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setIsGameOver(true); return prevSnake;
        }
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true); return prevSnake;
        }
        const newSnake = [newHead, ...prevSnake];
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    };
    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 4);
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [food, isGameOver, isPaused, hasStarted, score, generateFood, onScoreChange]);

  return (
    <div className="relative w-full max-w-[500px] aspect-square bg-black border-4 border-[#0ff] shadow-[8px_8px_0_#f0f] overflow-hidden screen-tear">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(#f0f 1px, transparent 1px), linear-gradient(90deg, #f0f 1px, transparent 1px)',
          backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
        }}
      />

      {/* Game Entities */}
      {hasStarted && !isGameOver && (
        <>
          {/* Food */}
          <div 
            className="absolute bg-[#f0f] border-2 border-[#0ff] animate-pulse"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          />
          
          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            const opacity = Math.max(0.3, 1 - (index / snake.length));
            
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${isHead ? 'bg-[#0ff] z-10' : 'bg-[#0ff]'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                  opacity: opacity,
                  border: isHead ? '2px solid #f0f' : '1px solid #000',
                }}
              />
            );
          })}
        </>
      )}

      {/* Overlays */}
      {(!hasStarted || isGameOver || isPaused) && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-6 text-center z-20 border-4 border-[#f0f] m-4">
          {!hasStarted && !isGameOver && (
            <>
              <h2 className="text-6xl font-black text-[#0ff] tracking-widest uppercase glitch-text mb-6" data-text="EXECUTE: SNAKE">EXECUTE: SNAKE</h2>
              <p className="text-[#f0f] text-2xl mb-8 max-w-xs uppercase">&gt; INPUT: WASD / ARROWS<br/>&gt; PAUSE: SPACEBAR</p>
              <button 
                onClick={() => setHasStarted(true)}
                className="px-8 py-4 bg-black border-4 border-[#0ff] text-[#0ff] text-2xl font-bold hover:bg-[#f0f] hover:text-black hover:border-[#f0f] shadow-[6px_6px_0_#0ff] hover:shadow-none transition-none uppercase tracking-wider"
              >
                INITIALIZE
              </button>
            </>
          )}

          {isPaused && !isGameOver && (
            <>
              <h2 className="text-6xl font-bold text-[#f0f] tracking-widest uppercase glitch-text mb-8" data-text="SYSTEM_PAUSED">SYSTEM_PAUSED</h2>
              <button 
                onClick={() => setIsPaused(false)}
                className="px-8 py-4 bg-black border-4 border-[#0ff] text-[#0ff] text-2xl font-bold hover:bg-[#0ff] hover:text-black shadow-[6px_6px_0_#f0f] hover:shadow-none transition-none uppercase tracking-wider"
              >
                RESUME_PROCESS
              </button>
            </>
          )}

          {isGameOver && (
            <>
              <h2 className="text-6xl font-black text-[#f0f] tracking-widest uppercase glitch-text mb-2" data-text="FATAL_ERROR">FATAL_ERROR</h2>
              <p className="text-3xl font-bold text-[#0ff] mb-8 uppercase">&gt; DATA_PKTS_LOST: <span className="text-[#f0f]">{score}</span></p>
              <button 
                onClick={resetGame}
                className="px-8 py-4 bg-black border-4 border-[#f0f] text-[#f0f] text-2xl font-bold hover:bg-[#f0f] hover:text-black shadow-[6px_6px_0_#0ff] hover:shadow-none transition-none uppercase tracking-wider"
              >
                REBOOT_SYSTEM
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
