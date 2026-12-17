import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export default function SportsLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 820);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sports-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center px-6 overflow-hidden"
          aria-label="Loading MK Sports"
        >
          {/* Ambient Stadium Glow */}
          <div
            className="absolute w-96 h-96 rounded-full blur-[110px] opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(255,107,26,0.55) 0%, rgba(0,212,255,0.35) 55%, transparent 75%)',
            }}
          />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-24 h-24 flex items-center justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-orange border-r-brand-blue border-b-brand-neon"
              />
              <div className="w-16 h-16 rounded-full bg-brand-navy/90 border border-white/15 flex items-center justify-center shadow-glow-orange">
                <Trophy className="w-8 h-8 text-brand-orange" />
              </div>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-white">
              MK <span className="text-gradient">SPORTS</span>
            </h2>
            <p className="text-[11px] uppercase tracking-[0.28em] text-brand-blue mt-1 mb-6">
              Play With Passion • Perform With Pride
            </p>

            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-brand-orange via-brand-blue to-brand-neon"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
