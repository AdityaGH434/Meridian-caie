import React, { useCallback, useRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type GlassVariant = 'light' | 'dark' | 'prism';

interface LiquidGlassCardBaseProps {
  variant?: GlassVariant;
  hoverLift?: boolean;
  /** Render as a button, div, section, or aside */
  as?: 'div' | 'button' | 'section' | 'aside';
  className?: string;
  children: React.ReactNode;
}

export type LiquidGlassCardProps = LiquidGlassCardBaseProps &
  Omit<HTMLMotionProps<'div'>, 'children' | 'className' | 'onMouseMove' | 'onMouseLeave'> & {
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onMouseMove?: React.MouseEventHandler<HTMLElement>;
    onMouseLeave?: React.MouseEventHandler<HTMLElement>;
  };

const HOVER_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 28,
};

/**
 * Apple Liquid Glass surface with GPU-accelerated cursor-tracking specular
 * light pool and refractive edge highlight. Uses CSS custom properties (--x, --y)
 * updated directly on the DOM node to avoid React re-renders during pointer move.
 */
export function LiquidGlassCard({
  variant = 'light',
  hoverLift = false,
  as = 'div',
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: LiquidGlassCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--y', `${e.clientY - rect.top}px`);
        el.style.setProperty('--spot-opacity', '1');
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current;
      if (el) {
        el.style.setProperty('--spot-opacity', '0');
      }
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  const surfaceClass =
    variant === 'prism'
      ? 'liquid-glass-prism'
      : variant === 'dark'
        ? 'liquid-glass-dark'
        : 'liquid-glass-card';

  const spotlightGradient =
    variant === 'prism'
      ? 'radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), rgba(100,210,255,0.24) 0%, rgba(191,90,242,0.12) 38%, rgba(255,214,10,0.05) 56%, transparent 72%)'
      : variant === 'dark'
        ? 'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.16), transparent 70%)'
        : 'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.55), transparent 70%)';

  const rimGradient =
    variant === 'prism'
      ? 'radial-gradient(220px circle at var(--x, 50%) var(--y, 50%), rgba(100,210,255,0.75), rgba(191,90,242,0.45) 45%, transparent 75%)'
      : variant === 'dark'
        ? 'radial-gradient(220px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.4), transparent 75%)'
        : 'radial-gradient(220px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.95), rgba(0,113,227,0.22) 55%, transparent 78%)';

  const MotionTag =
    as === 'button'
      ? motion.button
      : as === 'section'
        ? motion.section
        : as === 'aside'
          ? motion.aside
          : motion.div;

  const hoverProps = hoverLift
    ? {
        whileHover: { y: -3, scale: 1.008 },
        whileTap: { scale: 0.99 },
        transition: HOVER_SPRING,
      }
    : {};

  return (
    <MotionTag
      ref={ref as React.RefObject<never>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...hoverProps}
      {...(rest as Record<string, unknown>)}
      className={`relative overflow-hidden ${surfaceClass} ${className}`}
      style={{
        ['--x' as string]: '50%',
        ['--y' as string]: '50%',
        ['--spot-opacity' as string]: '0',
      }}
    >
      {/* Cursor-tracking specular light pool */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          background: spotlightGradient,
        }}
      />

      {/* Refractive 1px edge highlight that brightens near the cursor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          padding: '1px',
          background: rimGradient,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Top inner specular sheen line */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 z-[2] h-px rounded-full ${
          variant === 'prism'
            ? 'bg-gradient-to-r from-transparent via-[#64D2FF]/55 to-transparent'
            : variant === 'dark'
              ? 'bg-gradient-to-r from-transparent via-white/30 to-transparent'
              : 'bg-gradient-to-r from-transparent via-white/95 dark:via-white/25 to-transparent'
        }`}
      />

      {children}
    </MotionTag>
  );
}
