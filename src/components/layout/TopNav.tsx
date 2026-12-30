import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Moon, Search, Sun } from 'lucide-react';
import type { WorkspaceId } from '../../types/caie';
import { OdysseyLogoMark } from '../brand/OdysseyLogoMark';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';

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

const WORKSPACES: ReadonlyArray<SegmentedPillItem<WorkspaceId>> = [
  { id: 'vault', label: 'Vault' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'topicals', label: 'Topicals' },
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
  const [pendingWorkspace, setPendingWorkspace] = useState<WorkspaceId | null>(null);

  useEffect(() => {
    if (!heroMode && pendingWorkspace !== null && activeWorkspace === pendingWorkspace) {
      setPendingWorkspace(null);
    }
  }, [activeWorkspace, heroMode, pendingWorkspace]);

  const visualWorkspace: WorkspaceId | null =
    pendingWorkspace ?? (heroMode ? null : activeWorkspace);

  const handleSelectTab = (ws: WorkspaceId) => {
    if (ws !== 'blitz') {
      setPendingWorkspace(ws);
    } else {
      setPendingWorkspace(null);
    }
    onSelectWorkspace(ws);
  };

  const handleGoHomeClick = () => {
    setPendingWorkspace(null);
    onGoHome();
  };

  const handleLaunchAppClick = () => {
    setPendingWorkspace(null);
    onLaunchApp?.();
  };

  return (
    <header className="sticky top-0 z-40 shrink-0 liquid-glass-bar">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Minimal Odyssey ship mark + clickable wordmark (always returns to Hero Home) */}
        <div className="flex items-center md:min-w-[176px] shrink-0">
          <button
            type="button"
            onClick={handleGoHomeClick}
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
        </div>

        {/* Zone 2: Center Liquid Glass Floating-Lens Segmented Pill Switcher (Desktop md+) */}
        <LiquidGlassSegmentedControl
          as="nav"
          ariaLabel="Workspaces"
          ariaMode="current"
          items={WORKSPACES}
          value={visualWorkspace}
          onChange={handleSelectTab}
          trackClassName="hidden md:inline-flex items-center p-1 rounded-full shrink-0"
          buttonClassName="px-3.5 py-1 text-[12px] whitespace-nowrap shrink-0"
        />

        {/* Zone 3: Quick Switcher + Streak + Theme Toggle */}
        <div className="flex items-center justify-end gap-2 md:min-w-[176px] shrink-0">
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
              onClick={handleLaunchAppClick}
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
      <div className="md:hidden px-2.5 sm:px-4 pb-2 pt-0.5 flex justify-center">
        <LiquidGlassSegmentedControl
          as="nav"
          ariaLabel="Mobile workspaces"
          ariaMode="current"
          items={WORKSPACES}
          value={visualWorkspace}
          onChange={handleSelectTab}
          trackClassName="inline-flex w-full max-w-lg items-center justify-between p-1 rounded-full overflow-x-auto no-scrollbar"
          buttonClassName="px-2 min-[420px]:px-2.5 sm:px-3 py-1 text-[10.5px] min-[380px]:text-[11px] whitespace-nowrap shrink-0"
        />
      </div>
    </header>
  );
}
