import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const words = ['Design', 'Create', 'Inspire'];

export default function LoadingScreen({ onComplete }: Props) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    const duration = 2700;
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * 100));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => onComplete(), 400);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [onComplete]);

  useEffect(() => {
    const id = setInterval(() => setWordIndex(i => (i + 1) % words.length), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col"
      style={{ backgroundColor: 'hsl(0 0% 4%)' }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.div
        className="absolute top-8 left-8 text-xs uppercase tracking-[0.3em]"
        style={{ color: 'hsl(0 0% 53%)' }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        Portfolio
      </motion.div>

      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            className="text-4xl md:text-6xl lg:text-7xl"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              color: 'rgba(245,245,245,0.8)',
            }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {words[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="p-8">
        <div className="flex justify-end mb-4">
          <span
            className="text-6xl md:text-8xl lg:text-9xl tabular-nums"
            style={{ fontFamily: "'Instrument Serif', serif", color: 'hsl(0 0% 96%)' }}
          >
            {String(count).padStart(3, '0')}
          </span>
        </div>
        <div className="w-full h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(30,30,30,0.5)' }}>
          <div
            className="h-full origin-left"
            style={{
              background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
              transform: `scaleX(${count / 100})`,
              boxShadow: '0 0 8px rgba(137,170,204,0.35)',
              transition: 'transform 0.05s linear',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
