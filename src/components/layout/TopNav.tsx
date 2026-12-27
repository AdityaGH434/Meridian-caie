import { motion } from 'framer-motion';
import { Flame, Moon, Search, Sun } from 'lucide-react';
import type { WorkspaceId } from '../../types/caie';
import { OdysseyLogoMark } from '../brand/OdysseyLogoMark';

interface TopNavProps {
  activeWorkspace: WorkspaceId;
  theme: 'light' | 'dark';
  streakDays: number;
  heroMode?: boolean;
  onGoHome: () => void;
  onLaunchApp?: () => void;
  onOpenCommandPalette: () => void;
  onSelectWorkspace: (ws: WorkspaceId) => void;
  onToggleTheme: () => void;
}

const WORKSPACES: Array<{ id: WorkspaceId; label: string }> = [
  { id: 'vault', label: 'Vault' },
  { id: 'decoder', label: 'Decoder' },
  { id: 'blitz', label: 'Cambrillion' },
  { id: 'studio', label: 'Studio' },
];

const SPRING = {
  type: 'spring' as const,
  stiffness: 450,
  damping: 35,
};

export function TopNav({
  activeWorkspace,
  theme,
  streakDays,
  heroMode = false,
  onGoHome,
  onLaunchApp,
  onOpenCommandPalette,
  onSelectWorkspace,
  onToggleTheme,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 shrink-0 liquid-glass-bar">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Minimal Odyssey ship mark + clickable wordmark (always returns to Hero Home) */}
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Meridian CAIE — Return to Home"
          aria-current={heroMode ? 'page' : undefined}
          title="Return to Home"
          className="group inline-flex items-center gap-2 font-display text-[15px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#0A84FF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 px-2 -ml-2 py-1 rounded-full hover:bg-white/60 dark:hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
        >
          <OdysseyLogoMark
            variant="navbar"
            className="h-[20px] w-[23px] shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7] transition-transform duration-200 group-hover:-translate-y-[0.5px]"
          />
          <span>Meridian CAIE</span>
        </button>

        {/* Zone 2: Center Optical Liquid Glass Segmented Pill Switcher (Desktop md+) */}
        <nav
          aria-label="Workspaces"
          className="hidden md:inline-flex items-center p-1 rounded-full optical-glass-dock shrink-0"
        >
          {WORKSPACES.map((ws) => {
            const active = !heroMode && activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative px-3.5 py-1 text-[12px] rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  active
                    ? 'font-semibold text-[#1D1D1F] dark:text-white'
                    : 'font-medium text-[#48484A] hover:text-[#1D1D1F] dark:text-[#C7C7CC] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="topnav-active-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full optical-glass-pill"
                  />
                )}
                <span className="relative z-10">{ws.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Subject Pill Selector + Streak + Theme Toggle */}
        {/* Zone 3: Quick Switcher + Streak + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Spotlight Command-K Trigger (hide duplicate on <sm in Hero where pill is inline) */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search"
            title="Search"
            className={`${heroMode ? 'hidden sm:inline-flex' : 'inline-flex'} h-7 w-7 items-center justify-center rounded-full liquid-glass-track text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.14] transition-all shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]`}
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          {/* Hero Mode: Launch App / Skip to Workspace CTA */}
          {heroMode && onLaunchApp ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING}
              onClick={onLaunchApp}
              className="inline-flex h-7 items-center rounded-full bg-[#0071E3] dark:bg-[#0A84FF] px-2.5 sm:px-3 text-[11px] sm:text-[11.5px] font-semibold text-white shadow-[0_4px_12px_rgba(0,113,227,0.34),inset_0_1px_0.5px_rgba(255,255,255,0.4)] hover:bg-[#0077ED] dark:hover:bg-[#409CFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="sm:hidden">Launch</span>
              <span className="hidden sm:inline">Launch App</span>
            </motion.button>
          ) : (
            <div
              title={`${streakDays}-day study streak`}
              className="hidden sm:inline-flex h-7 items-center gap-1 rounded-full liquid-glass-track px-2.5 text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums whitespace-nowrap shrink-0"
            >
              <Flame className="h-3.5 w-3.5 text-[#FF9F0A]" />
              <span>{streakDays}d</span>
            </div>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full liquid-glass-track text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.14] transition-all shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile compact workspace segmented row (<md) */}
      <div className="md:hidden px-4 pb-2 pt-0.5 flex justify-center">
        <nav
          aria-label="Mobile workspaces"
          className="inline-flex w-full max-w-sm items-center p-1 rounded-full optical-glass-dock"
        >
          {WORKSPACES.map((ws) => {
            const active = !heroMode && activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative flex-1 py-1 text-[11.5px] rounded-full whitespace-nowrap transition-colors ${
                  active
                    ? 'font-semibold text-[#1D1D1F] dark:text-white'
                    : 'font-medium text-[#48484A] dark:text-[#C7C7CC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="topnav-mobile-active-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full optical-glass-pill"
                  />
                )}
                <span className="relative z-10">{ws.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
