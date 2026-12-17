import type { CSSProperties } from 'react';

const PARTICLES = [
  { top: '12%', left: '8%', size: 4, color: '#00D4FF', duration: '9s', delay: '0s' },
  { top: '24%', left: '19%', size: 3, color: '#FF6B1A', duration: '11s', delay: '1.2s' },
  { top: '16%', left: '78%', size: 5, color: '#22FF88', duration: '10s', delay: '0.5s' },
  { top: '34%', left: '88%', size: 3, color: '#00D4FF', duration: '12s', delay: '2.1s' },
  { top: '48%', left: '12%', size: 4, color: '#22FF88', duration: '13s', delay: '0.8s' },
  { top: '56%', left: '66%', size: 3, color: '#FF6B1A', duration: '9.5s', delay: '1.8s' },
  { top: '68%', left: '28%', size: 5, color: '#00D4FF', duration: '11.5s', delay: '0.3s' },
  { top: '74%', left: '82%', size: 4, color: '#D4AF37', duration: '10.5s', delay: '2.5s' },
  { top: '84%', left: '46%', size: 3, color: '#22FF88', duration: '12.5s', delay: '1.1s' },
  { top: '38%', left: '52%', size: 3, color: '#00D4FF', duration: '14s', delay: '0.9s' },
  { top: '20%', left: '42%', size: 4, color: '#FF6B1A', duration: '10s', delay: '1.6s' },
  { top: '64%', left: '92%', size: 3, color: '#22FF88', duration: '11s', delay: '2.8s' },
  { top: '88%', left: '16%', size: 4, color: '#FF6B1A', duration: '12s', delay: '0.4s' },
  { top: '9%', left: '61%', size: 3, color: '#D4AF37', duration: '13s', delay: '2.0s' },
];

export default function StadiumBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-brand-black"
    >
      {/* Base Deep Navy & Charcoal Arena Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(15, 23, 42, 0.92) 0%, rgba(8, 12, 24, 0.96) 52%, rgba(6, 8, 15, 1) 100%)',
        }}
      />

      {/* Architectural Stadium Grid */}
      <div className="absolute inset-0 stadium-grid opacity-55" />

      {/* Top-Left Electric Blue Stadium Floodlight */}
      <div
        className="absolute -top-48 -left-32 w-[62vw] max-w-[780px] h-[75vh] rounded-full blur-[120px] animate-beam-sway"
        style={{
          background:
            'radial-gradient(ellipse at 30% 25%, rgba(0, 212, 255, 0.16) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Top-Right Energetic Orange Stadium Floodlight */}
      <div
        className="absolute -top-44 -right-32 w-[60vw] max-w-[760px] h-[75vh] rounded-full blur-[125px] animate-beam-sway-reverse"
        style={{
          background:
            'radial-gradient(ellipse at 70% 25%, rgba(255, 107, 26, 0.17) 0%, rgba(212, 175, 55, 0.07) 45%, transparent 72%)',
        }}
      />

      {/* Lower Pitch Neon Green Ambient Halo */}
      <div
        className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[78vw] max-w-[960px] h-[46vh] rounded-full blur-[130px] animate-pulse-glow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34, 255, 136, 0.10) 0%, rgba(0, 212, 255, 0.05) 45%, transparent 75%)',
        }}
      />

      {/* Abstract Stadium Arena Lines & Pitch Rings */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="arenaLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="50%" stopColor="#22FF88" />
            <stop offset="100%" stopColor="#FF6B1A" />
          </linearGradient>
        </defs>
        <circle cx="720" cy="450" r="240" stroke="url(#arenaLine)" strokeWidth="1.2" />
        <circle cx="720" cy="450" r="410" stroke="url(#arenaLine)" strokeWidth="0.9" strokeDasharray="8 10" />
        <circle cx="720" cy="450" r="590" stroke="url(#arenaLine)" strokeWidth="0.7" />
        <path d="M-60 760 L540 160" stroke="#00D4FF" strokeWidth="1" strokeOpacity="0.6" />
        <path d="M1500 760 L900 160" stroke="#FF6B1A" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="720" y1="0" x2="720" y2="900" stroke="#FFFFFF" strokeWidth="0.6" strokeDasharray="6 12" />
      </svg>

      {/* Floating Glowing Energy Particles */}
      {PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className="particle-dot absolute rounded-full"
          style={
            {
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 4}px ${particle.color}`,
              '--duration': particle.duration,
              '--delay': particle.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
