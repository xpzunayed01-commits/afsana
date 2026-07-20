import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SceneWrapper } from '../SceneWrapper';
import { ChevronDown } from 'lucide-react';

export function Scene4() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create stars that will form a heart shape roughly
  const stars = Array.from({ length: 150 }).map((_, i) => {
    // Generate a heart shape distribution
    const t = Math.random() * Math.PI * 2;
    const r = Math.random();
    
    // Heart parametric equations
    const heartX = 16 * Math.pow(Math.sin(t), 3);
    const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    
    // Scale and add some noise
    const scale = 8;
    const finalX = heartX * scale + (Math.random() - 0.5) * 20;
    const finalY = heartY * scale + (Math.random() - 0.5) * 20;

    return {
      id: i,
      x: finalX,
      y: finalY,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 2,
    };
  });

  const lines = [
    "Tomar rag ache...",
    "Tomar jid ache...",
    "Tomar kichu silent pain ache...",
    "But er pichone ekta onek soft mon ache.",
    "Afsana...",
    "Kew ekjon ache je tomar kotha shunte chay ar seta holam amra- Tmr (Bestie) ar hoyto ami...."
  ];

  return (
    <SceneWrapper id="scene-4">
      <div ref={containerRef} className="relative w-full h-[80vh] flex items-center justify-center">
        {/* Star cluster that forms a heart */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="absolute inset-0 flex items-center justify-center opacity-60"
        >
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                width: star.size,
                height: star.size,
                x: 0,
                y: 0,
                boxShadow: '0 0 10px 2px rgba(255,255,255,0.4)'
              }}
              variants={{
                hidden: { 
                  x: (Math.random() - 0.5) * window.innerWidth, 
                  y: (Math.random() - 0.5) * window.innerHeight,
                  opacity: 0,
                  scale: 0
                },
                visible: {
                  x: star.x,
                  y: star.y,
                  opacity: [0, 1, Math.random() * 0.5 + 0.5],
                  scale: 1,
                  transition: {
                    duration: 3,
                    delay: star.delay,
                    ease: "circOut"
                  }
                }
              }}
            />
          ))}
        </motion.div>

        {/* Text over the stars */}
        <div className="relative z-10 flex flex-col gap-8 text-center bg-midnight/40 p-8 rounded-3xl backdrop-blur-sm">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ 
                duration: 1.5, 
                delay: index * 0.7 + 2, // Wait for stars to form a bit
                ease: "easeOut" 
              }}
              className={index === lines.length - 1 || index === lines.length - 3
                ? "font-display text-3xl md:text-5xl font-black tracking-[-0.04em] text-gradient"
                : "font-sans text-xl md:text-2xl text-white/60 tracking-wider font-light"}
            >
              {line}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 6.5 }}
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
      </div>
    </SceneWrapper>
  );
}
