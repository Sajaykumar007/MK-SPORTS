import { motion } from 'framer-motion';

interface PageHeroProps {
  badge?: string;
  title: string;
  highlight: string;
  subtitle: string;
  backgroundImage: string;
  compact?: boolean;
}

export default function PageHero({
  badge = 'MK Sports & Organisations',
  title,
  highlight,
  subtitle,
  backgroundImage,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative ${
        compact ? 'min-h-[38vh] py-20' : 'min-h-[46vh] py-24'
      } flex items-center justify-center overflow-hidden border-b border-white/10`}
    >
      {/* Background Photo */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />

      {/* Cinematic Dark Navy + Charcoal Gradient Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,8,15,0.82) 0%, rgba(11,16,30,0.72) 50%, rgba(6,8,15,0.97) 100%)',
        }}
      />

      {/* Subtle Stadium Accent Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-96 h-64 rounded-full blur-[90px] bg-brand-blue/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-96 h-64 rounded-full blur-[95px] bg-brand-orange/20 pointer-events-none"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-brand-blue/30 text-brand-blue text-xs font-bold uppercase tracking-[0.22em] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
          {badge}
        </span>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-wide leading-none mb-4 drop-shadow-2xl">
          {title} <span className="text-gradient">{highlight}</span>
        </h1>

        <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </motion.div>
    </section>
  );
}
