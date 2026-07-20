import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const lines = [
  "Afsana tumi bolechile...",
  "Kew tomake tomar moto kore bujhte chay na",
  "Tmr jonno akta choto game er moto baniechi- Enjoy koro",
  "Ei choto golpo ta shudhu tomar jonno, Afsana... ❤️"
];

export function LoadingScreen({ onComplete }: { onComplete: () => void, key?: string }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {
    if (currentLine < lines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 6000);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setShowHeart(true), 1000);
    }
  }, [currentLine]);

  const handleHeartClick = () => {
    // Explode particles
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#ffffff', '#ec4899', '#8b5cf6', '#22d3ee']
      });
    }, 250);

    // Call onComplete after a short delay for the explosion to be visible
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 2, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
    >
      {/* Tiny stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              opacity: [null, Math.random() * 0.8 + 0.2, Math.random() * 0.5 + 0.1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[300px]">
        <AnimatePresence mode="wait">
          {currentLine < lines.length && (
            <motion.p
              key={currentLine}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="font-display text-2xl md:text-4xl text-white/90 text-glow text-center tracking-wide"
            >
              {lines[currentLine]}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              onClick={handleHeartClick}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-pink-glow/40 blur-2xl rounded-full scale-150 animate-pulse" />
                
                <Heart 
                  size={80} 
                  strokeWidth={1} 
                  className="text-white/80 fill-white/10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-transform hover:scale-110 duration-500" 
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
