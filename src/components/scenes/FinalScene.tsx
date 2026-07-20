import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronDown } from 'lucide-react';
import { SceneWrapper } from '../SceneWrapper';
import confetti from 'canvas-confetti';

const initialLines = [
  "Dear Afsana... ❤️",
  "Ajke tomar mukhe ektu hasi anar jonno...",
  "Ei choto duniya ta baniyechi."
];

const secretLines = [
  "Konorokom pressure na...",
  "Konorokom expectation na...",
  "Shudhu chai...",
  "Tumi ektu hasho.",
  "Thank you Afsana...",
  "For being you. ✨"
];

export function FinalScene() {
  const [step, setStep] = useState(0); // 0: Title, 1: Initial Messages, 2: Tap Prompt, 3: Secret Messages

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
      if (step === 2) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f43f5e', '#ec4899', '#ffffff']
        });
      }
    }
  };

  return (
    <SceneWrapper id="scene-final" className="min-h-screen relative overflow-hidden">
      {/* Dynamic Starry Sky Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
        {/* Floating Fireflies */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`firefly-${i}`}
            className="absolute w-2 h-2 bg-pink-400/30 rounded-full blur-sm"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div 
        className="relative z-10 w-full h-full flex flex-col items-center justify-center cursor-pointer select-none"
        onClick={handleNext}
      >
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              className="text-center space-y-8"
            >
              <h1 className="font-display text-[60px] md:text-[100px] font-black leading-none tracking-[-0.04em] text-gradient drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                Tumi Onek Special.
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                className="text-xs tracking-[0.2em] uppercase text-white/40"
              >
                Touch koro...
              </motion.p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center space-y-6 px-6"
            >
              {initialLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.8 }}
                  className="font-sans text-xl md:text-3xl text-white/80 font-light"
                >
                  {line}
                </motion.p>
              ))}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, delay: 3 }}
                className="pt-12 text-xs tracking-[0.2em] uppercase text-white/40"
              >
                Touch koro...
              </motion.p>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="relative">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-pink-500 blur-3xl rounded-full scale-150"
                />
                <Heart size={80} className="text-white fill-pink-500 relative z-10 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
              </div>
              <p className="font-sans text-lg tracking-[0.3em] uppercase text-white/60">Ar ekbar touch koro...</p>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-6 px-6 max-w-2xl"
            >
              {secretLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 1 }}
                  className={i >= secretLines.length - 2
                    ? "font-display text-3xl md:text-5xl font-black text-gradient mt-8" 
                    : "font-sans text-xl md:text-2xl text-white/80 font-light italic"}
                >
                  {line}
                </motion.p>
              ))}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 6.5 }}
                className="pt-16"
              >
                <Heart size={40} className="text-pink-500 fill-pink-500 mx-auto drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 0.3 }}
           transition={{ duration: 2 }}
           className="absolute bottom-10 font-sans text-xs tracking-widest uppercase"
        >
          Onek bhalobasha o jotno niye
        </motion.p>
      </div>
    </SceneWrapper>
  );
}
