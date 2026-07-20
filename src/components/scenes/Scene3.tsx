import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import { ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';

export function Scene3() {
  const [bloomed, setBloomed] = useState(false);

  const handleTap = () => {
    if (bloomed) return;
    
    // Simulate water drop
    setBloomed(true);
    
    // Petals flying
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 20, spread: 360, ticks: 60, zIndex: 100 };

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 20 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#f43f5e', '#ec4899', '#fdf2f8'],
        shapes: ['circle']
      });
    }, 250);
  };

  return (
    <SceneWrapper id="scene-3">
      <div className="flex flex-col items-center justify-center gap-16">
        <motion.div 
          className="relative cursor-pointer w-48 h-64 flex items-center justify-center"
          onClick={handleTap}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Stem */}
          <motion.div 
            className="absolute bottom-0 w-2 h-32 rounded-full origin-bottom"
            animate={{ 
              backgroundColor: bloomed ? '#10b981' : '#52525b',
              rotate: bloomed ? 0 : 15
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Leaves */}
          <motion.div 
            className="absolute bottom-16 right-1/2 w-8 h-4 rounded-tl-full rounded-br-full origin-right"
            animate={{ 
              backgroundColor: bloomed ? '#10b981' : '#52525b',
              scale: bloomed ? 1 : 0.5,
              rotate: bloomed ? -20 : -45
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-12 left-1/2 w-8 h-4 rounded-tr-full rounded-bl-full origin-left"
            animate={{ 
              backgroundColor: bloomed ? '#059669' : '#3f3f46',
              scale: bloomed ? 1 : 0.5,
              rotate: bloomed ? 20 : 45
            }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          />

          {/* Petals Center */}
          <motion.div 
            className="absolute top-16 w-8 h-8 rounded-full z-10"
            animate={{
              backgroundColor: bloomed ? '#fbbf24' : '#27272a',
              scale: bloomed ? 1 : 0.8
            }}
            transition={{ duration: 1 }}
          />

          {/* Petals */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-16 w-16 h-16 origin-center rounded-tl-full rounded-br-full mix-blend-screen"
              style={{ rotate: `${i * 45}deg` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: bloomed ? 1 : 0.3,
                opacity: bloomed ? 0.8 : 0.2,
                backgroundColor: bloomed ? '#ec4899' : '#3f3f46',
                x: bloomed ? Math.cos((i * 45 * Math.PI) / 180) * 15 : 0,
                y: bloomed ? Math.sin((i * 45 * Math.PI) / 180) * 15 : 0,
              }}
              transition={{ 
                duration: 2, 
                type: "spring", 
                bounce: 0.4,
                delay: bloomed ? i * 0.1 : 0
              }}
            />
          ))}

          {/* Water drop indication when hovering before bloom */}
          {!bloomed && (
            <motion.div 
              className="absolute -top-10 w-3 h-3 bg-soft-cyan rounded-full rounded-tr-none rotate-45 opacity-0"
              animate={{
                y: [0, 40],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          )}
        </motion.div>

        <div className="h-32 flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            {!bloomed ? (
              <motion.p
                key="tap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="font-sans text-sm tracking-widest uppercase text-white/50"
              >
                Ful ta te touch koro
              </motion.p>
            ) : (
              <motion.div
                key="text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-center space-y-4"
              >
                <p className="font-sans text-xl md:text-2xl text-white/60 tracking-wider font-light">
                  "Eii Ful ta tmr jonneee.."
                </p>
                <p className="font-display text-3xl md:text-5xl font-black tracking-[-0.04em] text-gradient mt-4">
                  "tumio ei fuler motoi onkk sundor and soft"
                </p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="pt-8 flex flex-col items-center gap-2"
                >
                  <p className="text-xs tracking-[0.2em] uppercase text-white/40">Niche scroll koro</p>
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ChevronDown size={20} className="text-white/40" />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SceneWrapper>
  );
}
