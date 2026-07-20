import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import confetti from 'canvas-confetti';
import { Heart, ChevronDown } from 'lucide-react';

export function Scene5() {
  const [hugged, setHugged] = useState(false);

  const handleHug = () => {
    setHugged(true);
    
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    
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
        colors: ['#f43f5e', '#ec4899', '#fdf2f8', '#fb7185'],
        shapes: ['circle'] // can't easily do hearts without custom canvas, but colors give the vibe
      });
    }, 250);
  };

  return (
    <SceneWrapper id="scene-5">
      <div className="flex flex-col items-center justify-center gap-12">
        
        {/* SVG Teddy Bear */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            scale: hugged ? [1, 1.3, 1.1] : 1
          }}
          transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 1, ease: "backOut" }
          }}
          className="relative w-64 h-64 flex items-center justify-center"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-pink-glow/20 blur-3xl rounded-full" />
          
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl z-10">
            {/* Ears */}
            <circle cx="50" cy="50" r="25" fill="#8B5A2B" />
            <circle cx="50" cy="50" r="15" fill="#CD853F" />
            <circle cx="150" cy="50" r="25" fill="#8B5A2B" />
            <circle cx="150" cy="50" r="15" fill="#CD853F" />
            
            {/* Head */}
            <circle cx="100" cy="100" r="60" fill="#A0522D" />
            
            {/* Snout */}
            <ellipse cx="100" cy="115" rx="25" ry="20" fill="#DEB887" />
            <ellipse cx="100" cy="105" rx="10" ry="6" fill="#3E2723" />
            <path d="M 100 111 L 100 120" stroke="#3E2723" strokeWidth="2" />
            <path d="M 90 125 Q 100 130 110 125" stroke="#3E2723" strokeWidth="2" fill="none" />
            
            {/* Eyes */}
            <motion.g
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.05, 0.1] }}
            >
              <circle cx="75" cy="85" r="7" fill="#212121" />
              <circle cx="77" cy="83" r="2" fill="#FFFFFF" />
              <circle cx="125" cy="85" r="7" fill="#212121" />
              <circle cx="127" cy="83" r="2" fill="#FFFFFF" />
            </motion.g>

            {/* Blush */}
            <circle cx="60" cy="105" r="8" fill="#FFB6C1" opacity="0.6" />
            <circle cx="140" cy="105" r="8" fill="#FFB6C1" opacity="0.6" />

            {/* Heart being held */}
            <motion.g
              animate={{ 
                scale: hugged ? [1, 1.5, 1.2] : [1, 1.1, 1],
              }}
              transition={{
                scale: hugged ? { duration: 0.5 } : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
              }}
              transform="translate(85, 135) scale(0.6)"
            >
              <path d="M 25 45 L 25 45 C 10 30 0 20 0 10 C 0 0 20 -5 25 5 C 30 -5 50 0 50 10 C 50 20 40 30 25 45 Z" fill="#ec4899" />
            </motion.g>
          </svg>
        </motion.div>

        <AnimatePresence mode="wait">
          {!hugged ? (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleHug}
              className="glass-panel group px-10 py-5 rounded-full hover:bg-white/10 transition-all flex items-center gap-3"
            >
              <span className="text-sm font-bold tracking-[0.2em] uppercase text-white flex items-center gap-3">
                Ekta hug? <Heart size={20} className="text-pink-400 fill-pink-400 group-hover:scale-110 transition-transform" />
              </span>
            </motion.button>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-3xl md:text-5xl font-black tracking-[-0.04em] text-gradient"
            >
              Onek gulo bhalobasha tomar jonne
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="pt-12 flex flex-col items-center gap-2"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-white/40">Niche scroll koro</p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={20} className="text-white/40" />
          </motion.div>
        </motion.div>

      </div>
    </SceneWrapper>
  );
}
