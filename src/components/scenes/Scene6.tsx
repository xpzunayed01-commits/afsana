import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import { ChevronDown } from 'lucide-react';

const initialBalloons = [
  { id: 1, emotion: "Anondo", message: "Tomar hashi ta onek shundor.", color: "#fbbf24", x: -30, delay: 0 },
  { id: 2, emotion: "Shanti", message: "Tumi thakle mon ta shanto thake.", color: "#22d3ee", x: 10, delay: 1 },
  { id: 3, emotion: "Bhorosa", message: "Ami tomake onek bishwash kori.", color: "#8b5cf6", x: -10, delay: 2 },
  { id: 4, emotion: "Asha", message: "Tomar sathe agami din gulo bhalo hobe.", color: "#ec4899", x: 30, delay: 1.5 },
  { id: 5, emotion: "Hashi", message: "Tomar mon ta khub e bhalo.", color: "#f43f5e", x: 0, delay: 0.5 },
];

export function Scene6() {
  const [balloons] = useState(initialBalloons);
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([]);
  const allPopped = poppedBalloons.length === balloons.length;

  const handlePop = (id: number) => {
    if (!poppedBalloons.includes(id)) {
      setPoppedBalloons(prev => [...prev, id]);
    }
  };

  return (
    <SceneWrapper id="scene-6">
      <div className="relative w-full h-[80vh] flex flex-col items-center justify-center">
        {/* Floating Balloons Area */}
        <div className={`absolute inset-0 flex justify-center items-end pb-48 transition-opacity duration-1000 ${allPopped ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {balloons.map((balloon) => {
            const isPopped = poppedBalloons.includes(balloon.id);
            return (
              <motion.div
                key={balloon.id}
                className="absolute"
                initial={{ y: 200, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: balloon.delay }}
                style={{ marginLeft: `${balloon.x}%` }}
              >
                <AnimatePresence mode="popLayout">
                  {!isPopped ? (
                    <motion.div
                      exit={{ scale: 1.5, opacity: 0, filter: "blur(10px)" }}
                      className="relative cursor-pointer group"
                      onClick={() => handlePop(balloon.id)}
                      animate={{
                        y: [0, -20, 0],
                        x: [0, Math.random() * 10 - 5, 0]
                      }}
                      transition={{
                        exit: { duration: 0.4 },
                        y: { duration: 3 + Math.random(), repeat: Infinity, ease: "easeInOut" },
                        x: { duration: 4 + Math.random(), repeat: Infinity, ease: "easeInOut" }
                      }}
                    >
                      {/* Balloon string */}
                      <svg width="2" height="60" className="absolute top-[80px] left-1/2 -translate-x-1/2 opacity-50">
                        <path d="M 1 0 Q 3 30 1 60" stroke="white" fill="none" strokeWidth="1" />
                      </svg>
                      
                      {/* Balloon Shape */}
                      <div 
                        className="w-20 h-24 rounded-full flex items-center justify-center relative shadow-lg"
                        style={{ 
                          background: `radial-gradient(circle at 30% 30%, white 0%, ${balloon.color} 50%, #000 120%)`,
                          boxShadow: `0 0 20px ${balloon.color}40`
                        }}
                      >
                        <div className="absolute bottom-[-4px] w-2 h-2 rounded-full opacity-80" style={{ backgroundColor: balloon.color }} />
                        <span className="font-display font-medium text-white/90 drop-shadow-md z-10">
                          {balloon.emotion}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: -40 }}
                      className="absolute left-1/2 -translate-x-1/2 w-48 text-center"
                    >
                      <p 
                        className="font-sans text-sm tracking-wide bg-midnight/60 p-3 rounded-xl border border-white/10 backdrop-blur-md"
                        style={{ color: balloon.color, textShadow: `0 0 10px ${balloon.color}80` }}
                      >
                        {balloon.message}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {!allPopped && poppedBalloons.length === 0 && (
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3 }}
            className="absolute bottom-10 font-sans text-white/50 tracking-widest uppercase text-sm"
          >
            Balloon gulo pop koro
          </motion.p>
        )}

        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="relative z-10 text-center space-y-6 max-w-2xl px-6"
            >
              <div className="space-y-4 bg-midnight/40 p-8 md:p-12 rounded-[2rem] backdrop-blur-md border border-white/5 shadow-2xl">
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Afsana..."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Tomar shobcheye shundor dik holo..."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Tumi onek kichu feel koro."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Tumi jader nijer mone koro..."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Tader jonno tomar care ta onek genuine."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"Tomar mon ta hoyto shobai bujhte pare na..."</p>
                <p className="font-sans text-lg md:text-xl text-white/60 tracking-wider font-light italic">"But jarai bujhbe..."</p>
                <p className="font-display text-2xl md:text-4xl font-black tracking-[-0.04em] text-gradient pt-2 leading-tight">"Tara bujhbe tumi koto ta special ekjon manush. ❤️"</p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3 }}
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SceneWrapper>
  );
}
