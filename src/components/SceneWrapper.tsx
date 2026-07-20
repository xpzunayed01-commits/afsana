import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface SceneWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SceneWrapper({ children, className, id }: SceneWrapperProps) {
  return (
    <section 
      id={id}
      className={cn(
        "relative w-full min-h-screen flex items-center justify-center overflow-hidden snap-center snap-always",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, filter: 'blur(20px)', y: 50 }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 flex flex-col items-center justify-center"
      >
        {children}
      </motion.div>
    </section>
  );
}
