import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function AuroraBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-midnight">
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.1 }} />
      
      {/* Dynamic Aurora Gradients */}
      <motion.div
        animate={{
          x: ['-20%', '20%', '-10%', '-20%'],
          y: ['-20%', '10%', '-30%', '-20%'],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'linear',
        }}
        className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-aurora-indigo/40 blur-[100px]"
      />
      
      <motion.div
        animate={{
          x: ['20%', '-20%', '10%', '20%'],
          y: ['20%', '-10%', '30%', '20%'],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'linear',
        }}
        className="absolute bottom-[-5%] right-[-5%] w-[60vw] h-[60vw] rounded-full bg-aurora-purple/40 blur-[100px]"
      />

      <motion.div
        animate={{
          x: ['0%', '30%', '-20%', '0%'],
          y: ['30%', '0%', '-20%', '30%'],
          scale: [1, 1.3, 1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'linear',
        }}
        className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-glow/40 blur-[100px]"
      />
      
      {/* Noise Overlay for texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
    </div>
  );
}
