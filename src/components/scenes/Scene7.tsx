import { motion } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';

export function Scene7() {
  return (
    <SceneWrapper id="scene-7">
      <div className="relative w-full h-[80vh] flex flex-col justify-center items-center">
        
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-20">
          {/* Simple stylized roses growing */}
          {Array.from({ length: 11 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0"
              style={{
                left: `${10 + i * 8}%`,
                zIndex: i % 2 === 0 ? 10 : 5
              }}
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: Math.random() * 100 + 100, opacity: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 2, delay: i * 0.2, ease: "easeOut" }}
            >
              {/* Stem */}
              <div className="w-1 h-full bg-gradient-to-t from-emerald-900 to-emerald-500 rounded-t-full mx-auto" />
              {/* Flower Head */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 1, delay: i * 0.2 + 1 }}
                className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-10 h-10 bg-rose-500 rounded-full mix-blend-screen opacity-80 blur-[2px]"
                style={{
                  boxShadow: '0 0 20px 5px rgba(244, 63, 94, 0.4)'
                }}
              />
              {/* Leaves */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1, delay: i * 0.2 + 0.5 }}
                className="absolute bottom-10 -left-4 w-6 h-3 bg-emerald-600 rounded-tl-full rounded-br-full origin-right rotate-45"
              />
            </motion.div>
          ))}
        </div>

        <div className="relative z-20 flex flex-col gap-4 text-center glass-panel p-8 md:p-16 rounded-[2rem] mt-[-20vh] max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-sans text-xl md:text-2xl text-white/60 tracking-wider font-light"
          >
            "Tomake onno karo moto hote hobe na."
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-sans text-xl md:text-2xl text-white/60 tracking-wider font-light"
          >
            "Tumi jemon, temoni thako."
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] text-gradient leading-none mt-4"
          >
            "Tomake bujhar moto kew ekjon thaklei hobe."
          </motion.p>
        </div>

      </div>
    </SceneWrapper>
  );
}
