import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import { ChevronDown } from 'lucide-react';

export function Scene1() {
  const [lineIndex, setLineIndex] = useState(0);
  const lines = [
    "Afsana...",
    "Tomake perfect hote hobe na.",
    "Nijer kotha gulo lukiye rakhte hobe na.",
    "Shob kichu explain korar dorkar nei.",
    "Majhe majhe...",
    "sudhu onk porimane hasho ar amr sathe and tomar bestie r sathe prochur kotha bolo dekhbe tomar dukkho chole jabe jodi taw na jay.........."
  ];

  const nextLine = () => {
    if (lineIndex < lines.length - 1) {
      setLineIndex(prev => prev + 1);
    }
  };

  return (
    <SceneWrapper id="scene-1">
      <div 
        className="w-full h-full flex flex-col items-center justify-center cursor-pointer select-none"
        onClick={nextLine}
      >
        <div className="max-w-xl w-full px-6 space-y-6 text-center">
          <AnimatePresence mode="popLayout">
            {lines.slice(0, lineIndex + 1).map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className={`font-sans tracking-wide leading-relaxed ${
                  i === lineIndex 
                    ? (i === lines.length - 1 
                        ? "font-display text-4xl md:text-6xl font-black tracking-[-0.04em] text-gradient leading-none mt-4"
                        : "text-white text-2xl md:text-3xl font-medium")
                    : "text-white/30 text-lg md:text-xl"
                }`}
              >
                {line}
              </motion.p>
            ))}
          </AnimatePresence>

          {lineIndex < lines.length - 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="pt-8 text-xs tracking-[0.2em] uppercase text-white/40"
            >
              Touch koro...
            </motion.p>
          )}

          {lineIndex === lines.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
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
          )}
        </div>
      </div>
    </SceneWrapper>
  );
}
