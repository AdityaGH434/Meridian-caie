import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useModalScrollLock } from '../ui/ModalShell';
import {
  ArrowRight,
  BookOpen,
  Diamond,
  FileSearch,
  Home,
  Layers,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS } from '../../data/subjects';
import { CAIE_DOMAIN_ADAPTER } from '../../lib/cambrillion-data';
import type { SubjectCode, WorkspaceId } from '../../types/caie';

export type PaletteAction =
  | { type: 'home' }
  | { type: 'workspace'; workspace: WorkspaceId }
  | { type: 'topic'; topicId: string; subject: SubjectCode }
  | { type: 'pack'; packId: string; subject: SubjectCode }
  | { type: 'studio_drill'; drill: 'sniper' | 'threshold' }
  | { type: 'decoder_query'; queryText: string; subject?: SubjectCode };

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onExecute: (action: PaletteAction) => void;
}

interface PaletteItem {
  id: string;
  group: 'Jump To' | 'Syllabus Chapters' | 'Cambrillion Packs';
  title: string;
  subtitle: string;
  keywords: string;
  subjectCode?: SubjectCode;
  topicCode?: string;
  badge?: string;
  icon: typeof BookOpen;
  action: PaletteAction;
}

const TOPIC_SYNONYMS: Record<string, string> = {
  '9701-14': 'alkene alkane bromine addition markovnikov organic',
  '9701-15': 'halogenoalkane nucleophile sn1 sn2 elimination organic',
  '9701-16': 'alcohol k2cr2o7 oxidation distillation reflux iodoform',
  '9701-17': 'carbonyl aldehyde ketone tollens fehlings 2,4-dnph hcn',
  '9701-30': 'arene aromatic phenyl benzene nitration organic',
  '9701-7': 'kc kp equilibrium le chatelier reversible',
  '9701-25': 'kp ksp buffer solubility partition ka pka',
  '9701-8': 'rate boltzmann activation energy catalyst kinetics',
  '9701-3': 'vsepr shape lone pair dipole hydrogen bond',
  '9701-23': 'delta g gibbs delta s enthalpy born haber lattice',
  '9701-37': 'nmr proton carbon tms d2o chromatography tlc rf',
  '9702-7': 'transverse longitudinal doppler polarise malus phase wave',
  '9702-8': 'wavelength interference slits fringe diffraction grating stationary',
  '9702-11': 'quark baryon meson neutrino antineutrino beta decay',
  '9702-22': 'photon work function threshold frequency de broglie planck',
  '9702-20': 'flux lenz induction magnetic force tesla faraday hall',
  '9709-1.8': 'integral area volume revolution calculus integration 18',
  '9709-1.7': 'derivative gradient stationary turning point calculus differentiation 17',
  '9709-1.5': 'sin cos tan identity radian trig trigonometry 15',
  '9709-3.5': 'by parts substitution partial fractions integration calculus 35',
  '9709-3.9': 'complex argand modulus argument loci 39',
  '9709-5.5': 'normal z-score binomial approximation continuity correction stats statistics 55',
  '9709-6.5': 'hypothesis test type 1 type 2 error stats statistics 65',
  '9708-2': 'ped yed xed pes inelastic elastic demand supply price system 2',
  '9708-3': 'maximum minimum price tax subsidy binding control 3',
  '9708-8': 'externality msc msb deadweight market failure 8',
  '9708-10': 'phillips curve nairu laffer inflation trade-off 10',
  '9708-6': 'exchange rate marshall lerner j-curve tariff trade balance 6',
};

// Levenshtein distance for typo tolerance
function levenshtein(a: string, b: string): number {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

export function CommandPalette({ open, onClose, onExecute }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const allItems = useMemo<PaletteItem[]>(() => {
    const core: PaletteItem[] = [
      {
        id: 'ws-home',
        group: 'Jump To',
        title: 'Hero Home',
        subtitle: 'Return to the Meridian CAIE landing overview',
        keywords: 'home landing hero start overview',
        icon: Home,
        action: { type: 'home' },
      },
      {
        id: 'ws-cambrillion',
        group: 'Jump To',
        title: 'Cambrillion Daily',
        subtitle: 'Odyssey Meridian Voyage · 0 → 700 pts across 6 waypoints',
        keywords: 'game quiz rarity krillion cambrillion daily play',
        badge: 'Play',
        icon: Diamond,
        action: { type: 'workspace', workspace: 'blitz' },
      },
      {
        id: 'ws-vault',
        group: 'Jump To',
        title: 'Resource Vault & Local PDF Reader',
        subtitle: 'Browse past papers or drop your own QP & MS PDFs',
        keywords: 'pdf vault past paper split screen qp ms drop',
        icon: FileSearch,
        action: { type: 'workspace', workspace: 'vault' },
      },
      {
        id: 'ws-syllabus',
        group: 'Jump To',
        title: 'Syllabus & Revision Notes',
        subtitle: 'Official sub-topics, revision notes, diagrams & examiner traps',
        keywords: 'syllabus chapters notes diagrams traps as a2',
        icon: BookOpen,
        action: { type: 'workspace', workspace: 'syllabus' },
      },
      {
        id: 'ws-topicals',
        group: 'Jump To',
        title: 'Topicals Worksheet Builder',
        subtitle: 'Filter 2022–2026 vector question clips & export printable A4 PDFs',
        keywords: 'topicals worksheet pdf builder questions mark scheme appendix',
        icon: Layers,
        action: { type: 'workspace', workspace: 'topicals' },
      },
      {
        id: 'ws-decoder',
        group: 'Jump To',
        title: 'Mark-Scheme Decoder',
        subtitle: 'Strict M1 / A1 auditing for typed or photographed answers',
        keywords: 'decoder m1 a1 grade mark scheme camera photo',
        icon: Sparkles,
        action: { type: 'workspace', workspace: 'decoder' },
      },
      {
        id: 'ws-studio',
        group: 'Jump To',
        title: 'Studio & Mastery Tracker',
        subtitle: 'Exam micro-tools, Quick Drills, and weak-topic rings',
        keywords: 'studio tools mastery weak topics',
        icon: Sparkles,
        action: { type: 'workspace', workspace: 'studio' },
      },
      {
        id: 'drill-sniper',
        group: 'Jump To',
        title: 'Keyword Sniper',
        subtitle: 'Exact Cambridge mark-scheme phrasing drill (in Studio)',
        keywords: 'sniper keyword phrasing drill blitz studio',
        badge: 'Drill',
        icon: Target,
        action: { type: 'studio_drill', drill: 'sniper' },
      },
      {
        id: 'drill-threshold',
        group: 'Jump To',
        title: 'Threshold Guesser',
        subtitle: 'Higher or lower Grade A % drill (in Studio)',
        keywords: 'threshold grade boundary higher lower drill studio',
        badge: 'Drill',
        icon: TrendingUp,
        action: { type: 'studio_drill', drill: 'threshold' },
      },
    ];

    const topics: PaletteItem[] = SUBJECT_LIST.flatMap((subject) =>
      subject.topics.map((t) => ({
        id: `topic-${t.id}`,
        group: 'Syllabus Chapters' as const,
        title: t.title,
        subtitle: `${subject.code} ${subject.shortName} · Syllabus ${t.code} · ${t.level} · ${t.paperComponents[0] ?? ''}`,
        keywords: `${subject.code} ${subject.name} ${subject.shortName} ${t.code} ${t.title} ${t.level} ${t.paperComponents.join(' ')} ${t.keySubtopics.join(' ')} ${t.requiredKeywords.join(' ')} ${TOPIC_SYNONYMS[t.id] ?? ''}`,
        subjectCode: subject.code,
        topicCode: t.code,
        badge: t.code,
        icon: BookOpen,
        action: { type: 'topic' as const, topicId: t.id, subject: t.subject },
      }))
    );

    const packs: PaletteItem[] = CAIE_DOMAIN_ADAPTER.getTopicPacks('9701', true).map((pack) => {
      const primarySubject = pack.subjects[0] ?? '9701';
      return {
        id: `pack-${pack.id}`,
        group: 'Cambrillion Packs' as const,
        title: pack.label,
        subtitle: pack.description,
        keywords: `${pack.label} ${pack.description} ${pack.subjects.join(' ')} cambrillion pack`,
        badge: `${pack.subjects.length === 4 ? 'ALL' : SUBJECTS[primarySubject].code}`,
        icon: Layers,
        action: { type: 'pack' as const, packId: pack.id, subject: primarySubject },
      };
    });

    return [...core, ...topics, ...packs];
  }, []);

  const filtered = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    if (!rawQ) {
      return [
        ...allItems.filter((i) => i.group === 'Jump To'),
        ...allItems.filter((i) => i.group === 'Syllabus Chapters').slice(0, 6),
        ...allItems.filter((i) => i.group === 'Cambrillion Packs').slice(0, 4),
      ];
    }

    // Shorthand normalization: e.g. "c13" -> "9701 13", "chem 13" -> "9701 13", "p7" -> "9702 7", "m3" -> "9709 3", "e4" -> "9708 4"
    let normalizedQ = rawQ;
    const shorthandMatch = normalizedQ.match(/^([a-z]+)\s*(\d+(\.\d+)?)$/i);
    if (shorthandMatch) {
      const prefix = shorthandMatch[1];
      const chapterNum = shorthandMatch[2];
      let subjCode = '';
      if (['c', 'chem', 'chemistry'].includes(prefix)) subjCode = '9701';
      else if (['p', 'phys', 'physics'].includes(prefix)) subjCode = '9702';
      else if (['e', 'econ', 'economics'].includes(prefix)) subjCode = '9708';
      else if (['m', 'math', 'maths', 'mathematics'].includes(prefix)) subjCode = '9709';

      if (subjCode) {
        normalizedQ = `${subjCode} ${chapterNum}`;
      }
    }

    const stopWords = new Set(['chapter', 'chapters', 'topic', 'topics', 'unit', 'units', 'paper', 'syllabus', 'of', 'the', 'in', 'and']);
    const rawTokens = normalizedQ.split(/\s+/).filter(Boolean);
    const tokens = rawTokens.filter((tok) => !stopWords.has(tok));
    const effectiveTokens = tokens.length > 0 ? tokens : rawTokens;

    // Score and filter items
    const scored = allItems.map((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.keywords} ${item.subjectCode ?? ''} ${item.topicCode ?? ''}`.toLowerCase();
      let matches = true;
      let score = 0;

      for (const tok of effectiveTokens) {
        let tokenMatched = false;
        // 1. Substring match
        if (hay.includes(tok)) {
          tokenMatched = true;
          score += hay.startsWith(tok) ? 5 : 2;
        } else if (item.topicCode && (item.topicCode.toLowerCase() === tok || item.topicCode.toLowerCase().startsWith(tok + '.'))) {
          // Chapter number match (e.g. "13" matches "13" or "13.1")
          tokenMatched = true;
          score += 20;
        } else if (tok.length >= 4) {
          // 2. Levenshtein typo tolerance on hay words
          const hayWords = hay.split(/[\s,.-]+/);
          for (const hw of hayWords) {
            if (hw.length >= 3 && levenshtein(tok, hw) <= 2) {
              tokenMatched = true;
              score += 1;
              break;
            }
          }
        }

        if (!tokenMatched) {
          matches = false;
          break;
        }
      }

      // Shorthand bonus
      if (shorthandMatch && item.topicCode) {
        const [, , chNum] = shorthandMatch;
        if (item.topicCode.toLowerCase() === chNum.toLowerCase()) {
          score += 30;
        }
      }

      return { item, matches, score };
    });

    const matchedItems = scored
      .filter((s) => s.matches)
      .sort((a, b) => b.score - a.score)
      .map((s) => s.item);

    // If 0 matches, show zero-results AI Decoder fallback action
    if (matchedItems.length === 0 && rawQ.length > 0) {
      const zeroActionItem: PaletteItem = {
        id: `zero-action-${rawQ}`,
        group: 'Syllabus Chapters',
        title: `Open "${rawQ}" in Mark-Scheme Decoder`,
        subtitle: 'Launch strict M1/A1 audit with this query as the question prompt',
        keywords: rawQ,
        icon: Sparkles,
        action: { type: 'decoder_query', queryText: rawQ },
      };
      return [zeroActionItem];
    }

    return matchedItems;
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(filtered.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        onExecute(filtered[selectedIndex].action);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose, onExecute]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-palette-idx="${selectedIndex}"]`);
    if (el && 'scrollIntoView' in el) {
      (el as HTMLElement).scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const grouped = useMemo(() => {
    const groups: Array<{ label: PaletteItem['group']; items: Array<{ item: PaletteItem; flatIndex: number }> }> = [];
    const order: PaletteItem['group'][] = ['Jump To', 'Syllabus Chapters', 'Cambrillion Packs'];
    let flat = 0;
    for (const label of order) {
      const subset = filtered.filter((i) => i.group === label);
      if (subset.length > 0) {
        groups.push({
          label,
          items: subset.map((item) => ({ item, flatIndex: flat++ })),
        });
      }
    }
    return groups;
  }, [filtered]);

  useModalScrollLock(open);

  const paletteContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Spotlight quick switcher"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Spotlight Search Bar */}
            <div className="flex items-center gap-3 px-4 h-14 border-b border-black/[0.06] dark:border-white/[0.08]">
              <Search className="h-4.5 w-4.5 text-[#8E8E93] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search chapters, packs, or open in Decoder (e.g. "Chapter 13", "c13 organic", "sn2")'
                aria-label="Search syllabus chapters, packs, or tools"
                className="flex-1 bg-transparent text-[15px] text-[#1D1D1F] dark:text-white placeholder:text-[#8E8E93] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center rounded-md bg-black/[0.05] dark:bg-white/[0.1] px-2 py-0.5 text-[10.5px] font-mono font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div ref={listRef} className="max-h-[54vh] overflow-y-auto p-2 space-y-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-[#6E6E73] dark:text-[#98989D]">
                  No chapters or tools match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((g) => (
                  <div key={g.label} className="space-y-0.5">
                    <div className="px-3 pt-1.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.05em] text-[#8E8E93]">
                      {g.label}
                    </div>
                    {g.items.map(({ item, flatIndex }) => {
                      const Icon = item.icon;
                      const active = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-palette-idx={flatIndex}
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={() => {
                            onExecute(item.action);
                            onClose();
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[12px] text-left transition-colors ${
                            active
                              ? 'bg-[#0071E3] text-white'
                              : 'text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/[0.04] dark:hover:bg-white/[0.07]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`h-8 w-8 rounded-[9px] inline-flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-white/20 text-white'
                                  : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#0071E3] dark:text-[#0A84FF]'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-semibold truncate">
                                {item.title}
                              </div>
                              <div
                                className={`text-[11.5px] truncate ${
                                  active ? 'text-white/80' : 'text-[#6E6E73] dark:text-[#98989D]'
                                }`}
                              >
                                {item.subtitle}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {item.badge && (
                              <span
                                className={`font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded-full tabular-nums ${
                                  active
                                    ? 'bg-white/20 text-white'
                                    : 'bg-black/[0.05] dark:bg-white/[0.1] text-[#6E6E73] dark:text-[#A1A1A6]'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-opacity ${
                                active ? 'opacity-100 text-white' : 'opacity-0'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-[#8E8E93] bg-black/[0.015] dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
              </div>
              <span className="font-mono">Meridian Spotlight</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined'
    ? createPortal(paletteContent, document.body)
    : paletteContent;
}
