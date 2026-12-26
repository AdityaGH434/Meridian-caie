import { motion } from 'framer-motion';
import { Flame, Moon, Search, Sun } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type { SubjectCode, WorkspaceId } from '../../types/caie';
import { OdysseyLogoMark } from '../brand/OdysseyLogoMark';

interface TopNavProps {
  activeSubject: SubjectCode;
  activeWorkspace: WorkspaceId;
  theme: 'light' | 'dark';
  streakDays: number;
  heroMode?: boolean;
  onGoHome: () => void;
  onLaunchApp?: () => void;
  onOpenCommandPalette: () => void;
  onSelectSubject: (code: SubjectCode) => void;
  onSelectWorkspace: (ws: WorkspaceId) => void;
  onToggleTheme: () => void;
}

const WORKSPACES: Array<{ id: WorkspaceId; label: string }> = [
  { id: 'vault', label: 'Vault' },
  { id: 'decoder', label: 'Decoder' },
  { id: 'blitz', label: 'Cambrillion' },
  { id: 'studio', label: 'Studio' },
];

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];

const SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 36,
  mass: 0.7,
};

export function TopNav({
  activeSubject,
  activeWorkspace,
  theme,
  streakDays,
  heroMode = false,
  onGoHome,
  onLaunchApp,
  onOpenCommandPalette,
  onSelectSubject,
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

        {/* Zone 2: Center Apple Liquid Glass Segmented Pill Switcher (Desktop md+) */}
        <nav
          aria-label="Workspaces"
          className="hidden md:inline-flex items-center p-0.5 rounded-full liquid-glass-track shrink-0"
        >
          {WORKSPACES.map((ws) => {
            const active = !heroMode && activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative px-3.5 py-1 text-[12px] font-medium rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  active
                    ? 'text-[#1D1D1F] dark:text-white'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="apple-nav-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full liquid-glass-pill"
                  />
                )}
                <span className="relative z-10">{ws.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Subject Pill Selector + Streak + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop full subject pill switcher */}
          <div
            role="group"
            aria-label="Select CAIE subject"
            className="hidden xl:inline-flex items-center p-0.5 rounded-full liquid-glass-track"
          >
            {SUBJECT_ORDER.map((code) => {
              const meta = SUBJECTS[code];
              const active = activeSubject === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectSubject(code)}
                  className={`relative px-2.5 py-1 text-[11.5px] font-medium rounded-full whitespace-nowrap shrink-0 transition-colors tabular-nums cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                    active
                      ? 'text-[#0071E3] dark:text-[#64D2FF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="apple-subject-pill"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full liquid-glass-pill"
                    />
                  )}
                  <span className="relative z-10">
                    {code} {meta.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact subject selector on <xl viewports */}
          <select
            aria-label="Select CAIE subject"
            value={activeSubject}
            onChange={(e) => onSelectSubject(e.target.value as SubjectCode)}
            className="xl:hidden h-7 max-w-[108px] sm:max-w-none rounded-full liquid-glass-track px-2 sm:px-2.5 text-[11px] sm:text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] cursor-pointer"
          >
            {SUBJECT_ORDER.map((code) => (
              <option key={code} value={code} className="bg-white dark:bg-[#1C1C1E]">
                {code} {SUBJECTS[code].shortName}
              </option>
            ))}
          </select>

          {/* Spotlight Command-K Trigger (hide duplicate on <sm in Hero where pill is inline) */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick switcher (Command K)"
            title="Quick Jump (⌘K)"
            className={`${heroMode ? 'hidden sm:inline-flex' : 'inline-flex'} h-7 items-center gap-1.5 rounded-full liquid-glass-track px-2.5 text-[11.5px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.14] transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline font-mono text-[10.5px] font-semibold">⌘K</span>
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
          className="inline-flex w-full max-w-sm items-center p-0.5 rounded-full liquid-glass-track"
        >
          {WORKSPACES.map((ws) => {
            const active = !heroMode && activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative flex-1 py-1 text-[11.5px] font-medium rounded-full whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#1D1D1F] dark:text-white'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="apple-mobile-nav-pill"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full liquid-glass-pill"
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
