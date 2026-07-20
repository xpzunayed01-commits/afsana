import { motion } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import { Music, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Scene2() {
  const words = ["Bhorosa", "Asha", "Ektu Hashi", "Swapno", "Shantir Jayga", "Ghor"];
  const [musicPrompted, setMusicPrompted] = useState(false);

  const playMusic = () => {
    window.dispatchEvent(new CustomEvent('play-audio'));
    setMusicPrompted(true);
  };

  return (
    <SceneWrapper id="scene-2">
      {/* Rain Effect Container */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-[1px] h-20 bg-gradient-to-b from-transparent to-soft-cyan/50 rounded-full"
            style={{ left: `${Math.random() * 100}%` }}
            animate={{
              y: ['-10vh', '110vh'],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 1 + 1,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full h-[60vh] flex justify-center items-center">
        {words.map((word, i) => (
          <motion.div
            key={word}
            initial={{ opacity: 0, y: -100, filter: 'blur(10px)' }}
            whileInView={{ opacity: [0, 1, 0.8], y: ['-50%', '50%'], filter: ['blur(10px)', 'blur(0px)', 'blur(4px)'] }}
            viewport={{ once: false }}
            transition={{
              duration: 6,
              delay: i * 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute font-display text-4xl md:text-7xl font-black tracking-[-0.04em] text-gradient"
            style={{
              left: `${15 + Math.random() * 70}%`,
              // randomize starting x position slightly
            }}
          >
            {word}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-20 flex flex-col items-center gap-8 mt-10"
      >
        {!musicPrompted ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={playMusic}
            className="glass-panel px-8 py-4 rounded-full flex items-center gap-3 text-pink-200/80 hover:text-pink-100 transition-colors mx-auto"
          >
            <Music size={20} />
            <span className="text-sm tracking-[0.2em] uppercase font-bold">Gaan chalu koro?</span>
          </motion.button>
        ) : (
          <p className="text-sm tracking-[0.2em] uppercase text-white/40 italic">Gaan cholche...</p>
        )}

        <div className="flex flex-col items-center gap-2">
          <p className="text-xs tracking-[0.2em] uppercase text-white/40">Niche scroll koro</p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={20} className="text-white/40" />
          </motion.div>
        </div>
      </motion.div>
    </SceneWrapper>
  );
}
