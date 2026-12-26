import { motion } from 'framer-motion';

interface CambrillionConfettiProps {
  active: boolean;
  isPerfect: boolean;
}

const CONFETTI_PARTICLES = Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * Math.PI * 2 + ((i % 5) - 2) * 0.08;
  const dist = 220 + (i % 7) * 95;
  const isStreak = i % 4 === 0;
  const shape = i % 3 === 0 ? 'rect' : i % 3 === 1 ? 'circle' : 'diamond';
  const colorPalette = ['#FFD60A', '#64D2FF', '#BF5AF2', '#30D158', '#0A84FF', '#FF9F0A', '#FFFFFF'];

  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * (dist * 0.78) - 40 + (i % 5) * 22,
    rotate: (i % 2 === 0 ? 1 : -1) * (200 + i * 28),
    scale: isStreak ? 1.3 : 0.8 + (i % 4) * 0.18,
    delay: (i % 7) * 0.022,
    duration: 1.05 + (i % 5) * 0.12,
    className: isStreak
      ? 'h-1 w-8 rounded-full'
      : shape === 'rect'
        ? 'h-3.5 w-1.5 rounded-[2px]'
        : shape === 'diamond'
          ? 'h-3 w-3 rotate-45 rounded-[2px]'
          : 'h-2.5 w-2.5 rounded-full',
    color: colorPalette[i % colorPalette.length],
  };
});

export function CambrillionConfetti({ active, isPerfect }: CambrillionConfettiProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Expanding shockwave ring */}
      <motion.span
        initial={{ scale: 0.25, opacity: 0.85 }}
        animate={{ scale: isPerfect ? 5.2 : 3.6, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`absolute h-40 w-40 rounded-full border-2 will-change-transform ${
          isPerfect ? 'border-[#FFD60A]' : 'border-[#BF5AF2]'
        }`}
      />
      {isPerfect && (
        <motion.span
          initial={{ scale: 0.2, opacity: 0.7 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 1.1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="absolute h-40 w-40 rounded-full border border-[#64D2FF] will-change-transform"
        />
      )}

      {CONFETTI_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y + 110,
            scale: [0.2, p.scale, 0.5],
            opacity: [1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute will-change-transform ${p.className}`}
          style={{
            backgroundColor: p.color,
            boxShadow: isPerfect ? `0 0 10px ${p.color}` : undefined,
            transform: 'translateZ(0)',
          }}
        />
      ))}
    </div>
  );
}
