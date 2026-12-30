import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, RotateCcw, Search } from 'lucide-react';
import { SUBJECTS, getTopicById } from '../../data/subjects';
import type { SubjectCode, SyllabusTopic } from '../../types/caie';
import type { DecoderPrefill } from '../decoder/MarkSchemeDecoder';
import { FormattedSciText } from '../ui/FormattedSciText';
import {
  LiquidGlassSegmentedControl,
  type SegmentedPillItem,
} from '../ui/LiquidGlassSegmentedControl';
import { SyllabusCardArt } from './SyllabusCardArt';
import { SyllabusTopicPage } from './SyllabusTopicPage';

interface SyllabusWorkspaceProps {
  activeSubject: SubjectCode;
  selectedTopicId: string | null;
  onSelectSubject: (code: SubjectCode) => void;
  onSelectTopic: (topicId: string | null) => void;
  onOpenDecoderPrefill: (prefill: DecoderPrefill) => void;
  onLaunchCambrillionPack: (packId: string, subject: SubjectCode) => void;
  onOpenTopicals: (topicId: string) => void;
}

const SUBJECT_ORDER: SubjectCode[] = ['9701', '9702', '9708', '9709'];
const SUBJECT_ITEMS: ReadonlyArray<SegmentedPillItem<SubjectCode>> = SUBJECT_ORDER.map(
  (code) => ({
    id: code,
    label: (
      <>
        <span className="font-mono text-[11px] sm:text-[11.5px] opacity-80">
          {code}
        </span>
        <span>{SUBJECTS[code].name}</span>
      </>
    ),
  })
);

const CHAPTER_EDITORIAL_SUMMARIES: Record<string, string> = {
  // 9701 Chemistry (1–37)
  '9701-1': 'Explore subatomic particles, isotopes, atomic orbitals, electronic configurations, and periodic ionisation energy trends.',
  '9701-2': 'Master relative atomic masses, the mole concept, empirical formulae, and reacting stoichiometry calculations.',
  '9701-3': 'Compare ionic, covalent, metallic, and dative bonding alongside VSEPR shapes and intermolecular forces.',
  '9701-4': 'Apply the ideal gas equation pV = nRT and classify giant and molecular lattice structures.',
  '9701-5': 'Calculate enthalpy changes of reaction, combustion, and formation via calorimetry, Hess cycles, and bond energies.',
  '9701-6': 'Balance redox equations with oxidation numbers and analyse electron transfer and disproportionation reactions.',
  '9701-7': 'Apply Le Chatelier’s principle, Kc and Kp expressions, and Brønsted–Lowry acid–base equilibria.',
  '9701-8': 'Explain reaction rates using collision theory, Boltzmann distributions, temperature shifts, and catalysts.',
  '9701-9': 'Track Period 3 physical trends and reactions of elements, oxides, and chlorides with water.',
  '9701-10': 'Examine Group 2 reactivity trends, oxide reactions, and carbonate or nitrate thermal decompositions.',
  '9701-11': 'Compare Group 17 volatility, oxidising power, halide tests, and cold or hot chlorine reactions.',
  '9701-12': 'Explain nitrogen’s inertness, ammonia chemistry, NOₓ pollution, catalytic converters, and acid rain formation.',
  '9701-13': 'Learn IUPAC naming, functional groups, σ and π bonds, hybridisation, and stereoisomerism.',
  '9701-14': 'Trace alkane radical substitution, alkene electrophilic addition, Markovnikov stability, and KMnO₄ oxidations.',
  '9701-15': 'Contrast SN1 and SN2 mechanisms, elimination conditions, and silver nitrate hydrolysis tests.',
  '9701-16': 'Classify primary, secondary, and tertiary alcohol oxidations, dehydrations, esterifications, and iodoform tests.',
  '9701-17': 'Analyse aldehyde and ketone additions with HCN, hydride reductions, 2,4-DNPH, and Tollens’ tests.',
  '9701-18': 'Compare carboxylic acid reactions and acyl reductions with esterification and ester hydrolysis.',
  '9701-19': 'Synthesise primary amines from halogenoalkanes and convert nitriles and hydroxynitriles into carboxylic acids.',
  '9701-20': 'Construct addition polymers from alkene monomers and evaluate poly(alkene) disposal and environmental impacts.',
  '9701-21': 'Design multi-step AS organic synthesis routes linking functional group reagents and reaction conditions.',
  '9701-22': 'Interpret infrared absorption bands and mass spectra including M+1 and M+2 isotopic ratios.',
  '9701-23': 'Construct Born–Haber cycles and predict feasibility using lattice energy, entropy, and Gibbs free energy.',
  '9701-24': 'Apply Faraday’s laws, standard electrode potentials, SHE cells, and the Nernst equation.',
  '9701-25': 'Solve buffer, Ka, pH curve, solubility product Ksp, common-ion, and Kpc partition calculations.',
  '9701-26': 'Determine rate equations, reaction orders, half-lives, and rate-determining steps from kinetics data.',
  '9701-27': 'Explain Group 2 thermal stability trends using cation polarising power and hydration enthalpies.',
  '9701-28': 'Explore transition metal oxidation states, complex shapes, ligand exchange, and d-orbital splitting.',
  '9701-29': 'Apply A2 functional group naming, aromatic sp² delocalisation, chiral centres, and drug isomerism.',
  '9701-30': 'Explain benzene electrophilic substitution mechanisms and methylbenzene oxidation and 2,4-directing effects.',
  '9701-31': 'Contrast acyl chloride preparation and addition–elimination reactions with water, alcohols, phenols, and amines.',
  '9701-32': 'Compare phenol acidity against alcohols and acids alongside 2,4,6-ring bromination and nitration.',
  '9701-33': 'Evaluate inductive effects on chloroethanoic acid pKa and methanoic or ethanedioic acid oxidation.',
  '9701-34': 'Compare amine basicity, diazonium coupling, amide hydrolysis, amino acid zwitterions, and electrophoresis.',
  '9701-35': 'Distinguish polyesters and polyamides by monomer linkages, peptide bonds, hydrolysis, and biodegradability.',
  '9701-36': 'Plan multi-step A2 organic pathways linking aromatic rings, acyl chlorides, nitriles, and amides.',
  '9701-37': 'Analyse TLC Rf values, gas-liquid chromatography, ¹³C NMR shifts, and ¹H splitting patterns.',

  // 9702 Physics (1–25)
  '9702-1': 'Check SI base-unit homogeneity, combine experimental uncertainties, and resolve perpendicular vector components.',
  '9702-2': 'Derive and apply SUVAT equations, motion graphs, and two-dimensional projectile trajectories under gravity.',
  '9702-3': 'Apply Newton’s laws, terminal velocity, and momentum conservation in elastic and inelastic collisions.',
  '9702-4': 'Solve moments, couples, vector triangles, hydrostatic pressure p = ρgΔh, and Archimedes’ upthrust.',
  '9702-5': 'Track energy conservation across work done, efficiency, power P = Fv, and mechanical energy.',
  '9702-6': 'Calculate tensile stress, strain, Young modulus, and elastic strain energy from extension graphs.',
  '9702-7': 'Model transverse and longitudinal waves, wave intensity, the Doppler shift, and electromagnetic bands.',
  '9702-8': 'Analyse stationary wave harmonics, single-slit diffraction, double-slit fringes, and diffraction grating maxima.',
  '9702-9': 'Relate drift velocity I = Anvq, potential difference, power, resistivity, and I–V characteristics.',
  '9702-10': 'Solve practical circuits with internal resistance, Kirchhoff’s laws, potential dividers, and potentiometers.',
  '9702-11': 'Classify nuclear decay equations, α, β, and γ radiation, and standard model particles.',
  '9702-12': 'Analyse uniform circular motion in radians, angular velocity, centripetal force, and vertical tracks.',
  '9702-13': 'Apply Newton’s gravitation law, radial field strength, gravitational potential, and geostationary orbit mechanics.',
  '9702-14': 'Define thermal equilibrium, thermodynamic kelvin temperature, specific heat capacity, and latent heat.',
  '9702-15': 'Connect the ideal gas law pV = nRT to kinetic theory and rms molecular speed.',
  '9702-16': 'Relate internal energy to microscopic molecular energies using the first law ΔU = q + W.',
  '9702-17': 'Model simple harmonic motion kinematics and energy alongside damping regimes and forced resonance.',
  '9702-18': 'Compare uniform plate fields with Coulomb’s law, radial electric fields, and potential curves.',
  '9702-19': 'Calculate series and parallel capacitance, stored energy, and exponential RC charge-discharge curves.',
  '9702-20': 'Analyse magnetic forces, Hall voltage, velocity selectors, and Faraday–Lenz electromagnetic induction.',
  '9702-21': 'Determine sinusoidal r.m.s. values, mean power, bridge rectification, and capacitor smoothing ripples.',
  '9702-22': 'Apply photon momentum, Einstein’s photoelectric equation, de Broglie wavelengths, and atomic line spectra.',
  '9702-23': 'Calculate nuclear mass defect and binding energy alongside exponential decay activity and half-lives.',
  '9702-24': 'Explain ultrasound imaging, acoustic impedance, X-ray attenuation, CT reconstruction, and PET scanning.',
  '9702-25': 'Determine stellar distances and radii using standard candles, Wien’s law, and Hubble redshift.',

  // 9708 Economics (1–11)
  '9708-1': 'Explore scarcity, opportunity cost, economic methodology, factors of production, PPC models, and goods.',
  '9708-2': 'Analyse demand and supply shifts, price, income, and cross elasticities, and economic surplus.',
  '9708-3': 'Evaluate microeconomic interventions including indirect taxes, subsidies, price controls, and Gini inequality.',
  '9708-4': 'Measure GDP and GNI, trace circular flow, and analyse AD/AS macroeconomic shifts.',
  '9708-5': 'Compare fiscal, monetary, and supply-side policy tools using AD/AS equilibrium diagrams.',
  '9708-6': 'Examine comparative advantage, protectionist tariffs and quotas, current accounts, and exchange rates.',
  '9708-7': 'Apply marginal utility, indifference curves, efficiency, cost structures, and market competition models.',
  '9708-8': 'Evaluate externalities, cost–benefit analysis, tradable permits, nudge policies, and labour market wages.',
  '9708-9': 'Quantify the open-economy Keynesian multiplier, accelerator investment, MV = PT, and credit creation.',
  '9708-10': 'Analyse policy trade-offs, Phillips curves, Laffer tax effects, and macroeconomic government failure.',
  '9708-11': 'Evaluate balance of payments adjustment, Marshall–Lerner J-curves, exchange regimes, and development indicators.',

  // 9709 Mathematics (33 modules)
  '9709-1.1': 'Complete the square, apply the discriminant b² − 4ac, and solve quadratic inequalities.',
  '9709-1.2': 'Determine domains, ranges, inverse functions in y = x, composite mappings, and graph transformations.',
  '9709-1.3': 'Find perpendicular line gradients, midpoints, circle equations, and tangent or normal intersections.',
  '9709-1.4': 'Work in radians to calculate arc lengths, sector areas, and circular segment areas.',
  '9709-1.5': 'Sketch trigonometric graphs, prove standard identities, and solve equations over given intervals.',
  '9709-1.6': 'Expand binomial powers and solve arithmetic and geometric progression terms and infinite sums.',
  '9709-1.7': 'Apply differentiation rules to find tangents, normals, stationary points, and connected rates.',
  '9709-1.8': 'Evaluate reverse-chain integrals, areas between curves, improper integrals, and revolution volumes.',
  '9709-2.1': 'Solve modulus equations and inequalities, divide polynomials, and apply Factor and Remainder Theorems.',
  '9709-3.1': 'Decompose expressions into partial fractions and expand binomial series for rational powers.',
  '9709-3.2': 'Apply logarithm laws, solve exponential equations, and linearise power or exponential experimental data.',
  '9709-3.3': 'Use reciprocal trig identities, compound angles, and harmonic R sin(θ ± α) forms.',
  '9709-3.4': 'Differentiate exponentials, logs, and trig using product, quotient, implicit, and parametric rules.',
  '9709-3.5': 'Integrate exponential, trigonometric, and rational functions by substitution, partial fractions, and parts.',
  '9709-3.6': 'Locate roots via sign changes, verify iterative convergence, and apply the trapezium rule.',
  '9709-3.7': 'Formulate 3D vector line equations, find scalar-product angles, and test line intersections.',
  '9709-3.8': 'Model rates of change as differential equations and solve by separating variables.',
  '9709-3.9': 'Operate with complex conjugates, modulus–argument and exponential forms, and Argand loci.',
  '9709-4.1': 'Resolve coplanar forces on inclined planes and model limiting friction using F ≤ μR.',
  '9709-4.2': 'Solve constant-acceleration SUVAT problems, motion graphs, and variable-acceleration calculus kinematics.',
  '9709-4.3': 'Apply linear momentum conservation p = mv and impulse changes across one-dimensional collisions.',
  '9709-4.4': 'Apply Newton’s second law F = ma to inclines, pulleys, lifts, and connected particles.',
  '9709-4.5': 'Use the work–energy principle against resistance and relate power P = Fv to speed.',
  '9709-5.1': 'Interpret box plots, histograms, and cumulative frequency graphs and compute coded statistics.',
  '9709-5.2': 'Count ordered permutations with restrictions and calculate nCr combinations across distinct cases.',
  '9709-5.3': 'Apply probability laws, tree diagrams, and conditional probability P(A | B) for events.',
  '9709-5.4': 'Compute expectations and variances for discrete tables, binomial B(n, p), and geometric models.',
  '9709-5.5': 'Standardise normal variables Z = (X − μ)/σ, read MF19 tables, and approximate binomials.',
  '9709-6.1': 'Model rare independent events using Poisson distributions and approximate binomial or normal distributions.',
  '9709-6.2': 'Calculate means and variances for linear combinations aX ± bY of random variables.',
  '9709-6.3': 'Integrate probability density functions f(x) to find normalisation constants, means, and medians.',
  '9709-6.4': 'Compute unbiased sample estimates, apply the Central Limit Theorem, and find confidence intervals.',
  '9709-6.5': 'Conduct hypothesis tests for binomial, Poisson, and normal means and evaluate error probabilities.',
};

function buildSubtopicOverview(topic: SyllabusTopic): string {
  const mapped = CHAPTER_EDITORIAL_SUMMARIES[topic.id];
  if (mapped) return mapped;
  const cleaned = topic.keySubtopics
    .map((s) =>
      s
        .replace(/^\d+(?:\.\d+)*\s*/, '')
        .replace(/\s*\([^)]*\)/g, '')
        .trim()
    )
    .filter(Boolean)
    .slice(0, 3);
  if (cleaned.length === 0) return topic.title;
  return `Covers ${cleaned.join(', ')} with core definitions and exam applications.`;
}

export const SyllabusWorkspace = memo(function SyllabusWorkspace({
  activeSubject,
  selectedTopicId,
  onSelectSubject,
  onSelectTopic,
  onOpenDecoderPrefill,
  onLaunchCambrillionPack,
  onOpenTopicals,
}: SyllabusWorkspaceProps) {
  const subjectMeta = SUBJECTS[activeSubject];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [componentMenuOpen, setComponentMenuOpen] = useState(false);
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'AS' | 'A2'>('ALL');
  const [prevSubject, setPrevSubject] = useState<SubjectCode>(activeSubject);
  const componentMenuRef = useRef<HTMLDivElement>(null);

  if (prevSubject !== activeSubject) {
    setPrevSubject(activeSubject);
    setSelectedComponents([]);
    setComponentMenuOpen(false);
    setLevelFilter('ALL');
  }

  useEffect(() => {
    if (!componentMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        componentMenuRef.current &&
        !componentMenuRef.current.contains(e.target as Node)
      ) {
        setComponentMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComponentMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [componentMenuOpen]);

  const toggleComponent = (component: string) => {
    setSelectedComponents((prev) =>
      prev.includes(component)
        ? prev.filter((c) => c !== component)
        : [...prev, component]
    );
  };

  const selectedTopic = useMemo(() => {
    if (!selectedTopicId) return null;
    const found = getTopicById(selectedTopicId);
    return found ?? null;
  }, [selectedTopicId]);

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!selectedTopic) return { prevTopic: null, nextTopic: null };
    const list = SUBJECTS[selectedTopic.subject].topics;
    const idx = list.findIndex((t) => t.id === selectedTopic.id);
    if (idx === -1) return { prevTopic: null, nextTopic: null };
    return {
      prevTopic: idx > 0 ? list[idx - 1] : null,
      nextTopic: idx < list.length - 1 ? list[idx + 1] : null,
    };
  }, [selectedTopic]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectMeta.topics.filter((topic) => {
      if (levelFilter !== 'ALL' && topic.level !== levelFilter) return false;
      if (
        selectedComponents.length > 0 &&
        !topic.paperComponents.some((c) => selectedComponents.includes(c))
      ) {
        return false;
      }
      if (q) {
        const hay = [
          topic.code,
          topic.title,
          topic.level,
          ...topic.paperComponents,
          ...topic.keySubtopics,
          ...topic.requiredKeywords,
          ...topic.examinerTraps,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subjectMeta.topics, levelFilter, selectedComponents, searchQuery]);

  const hasActiveFilters =
    selectedComponents.length > 0 ||
    levelFilter !== 'ALL' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedComponents([]);
    setComponentMenuOpen(false);
    setLevelFilter('ALL');
    setSearchQuery('');
  };

  const componentButtonLabel =
    selectedComponents.length === 0
      ? 'Component'
      : selectedComponents.length === 1
        ? selectedComponents[0]
        : `${selectedComponents.length} Components`;

  if (selectedTopic) {
    return (
      <SyllabusTopicPage
        topic={selectedTopic}
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        onBack={() => onSelectTopic(null)}
        onSelectTopic={(t) => onSelectTopic(t.id)}
        onSendToDecoder={onOpenDecoderPrefill}
        onLaunchCambrillionPack={onLaunchCambrillionPack}
        onOpenTopicals={onOpenTopicals}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5 pb-12 min-w-0">
      {/* 4-Subject Liquid Glass Floating-Lens Dock */}
      <div className="shrink-0">
        <LiquidGlassSegmentedControl
          role="group"
          ariaLabel="Select CAIE syllabus subject"
          ariaMode="pressed"
          wrapRows
          items={SUBJECT_ITEMS}
          value={activeSubject}
          onChange={onSelectSubject}
          trackClassName="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-2xl sm:rounded-full max-w-full"
          buttonClassName="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] sm:text-[12.5px]"
        />
      </div>

      {/* Editorial Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="min-w-0 space-y-1">
          <div className="flex items-baseline flex-wrap gap-x-3 gap-y-0.5">
            <h1 className="font-['Instrument_Serif',Georgia,serif] text-[36px] sm:text-[44px] font-normal leading-[1.05] tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              {subjectMeta.code} {subjectMeta.name}
            </h1>
            <span className="font-mono text-[12px] text-[#6E6E73] dark:text-[#98989D] tabular-nums whitespace-nowrap">
              {filteredTopics.length} {filteredTopics.length === 1 ? 'chapter' : 'chapters'}
            </span>
          </div>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#98989D]">
            Revision notes, diagrams, examiner keywords &amp; report traps
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="apple-card rounded-[16px] px-3 py-2.5 shrink-0 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8E8E93]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search syllabus chapters"
              placeholder="Search chapter code, sub-topic, keyword, or trap..."
              className="w-full h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] pl-8 pr-3 text-[12.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] transition-shadow"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div ref={componentMenuRef} className="relative min-w-0">
              <button
                type="button"
                aria-label="Filter by paper component"
                aria-haspopup="true"
                aria-expanded={componentMenuOpen}
                onClick={() => setComponentMenuOpen((open) => !open)}
                className={`inline-flex h-8 max-w-[220px] items-center gap-1.5 rounded-full pl-3 pr-2.5 text-[12px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] cursor-pointer ${
                  selectedComponents.length > 0
                    ? 'bg-[#0071E3]/12 text-[#0058B0] dark:bg-[#0A84FF]/20 dark:text-[#7DC4FF]'
                    : 'bg-black/[0.04] text-[#1D1D1F] hover:bg-black/[0.07] dark:bg-white/[0.08] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]'
                }`}
              >
                <span className="truncate">{componentButtonLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-150 ${
                    componentMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {componentMenuOpen && (
                <div
                  role="dialog"
                  aria-label="Select paper components"
                  className="absolute right-0 mt-2 w-64 rounded-[14px] border border-black/[0.1] dark:border-white/[0.12] bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-xl shadow-[0_14px_34px_-10px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_38px_-10px_rgba(0,0,0,0.65)] p-2 z-40"
                >
                  <div className="flex items-center justify-between gap-2 px-2 pb-1.5 mb-1 border-b border-black/[0.06] dark:border-white/[0.08]">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#98989D]">
                      Paper Components
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedComponents([])}
                      className="text-[11px] font-medium text-[#0071E3] dark:text-[#64D2FF] hover:underline disabled:opacity-40 disabled:no-underline disabled:cursor-default cursor-pointer whitespace-nowrap"
                      disabled={selectedComponents.length === 0}
                    >
                      All Components
                    </button>
                  </div>

                  <div className="space-y-0.5 max-h-64 overflow-y-auto">
                    {subjectMeta.components.map((component) => {
                      const isChecked = selectedComponents.includes(component);
                      const count = subjectMeta.topics.filter((t) =>
                        t.paperComponents.includes(component)
                      ).length;
                      return (
                        <label
                          key={component}
                          className={`flex items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-[12.5px] cursor-pointer transition-colors ${
                            isChecked
                              ? 'bg-[#0071E3]/[0.09] dark:bg-[#0A84FF]/[0.16] text-[#1D1D1F] dark:text-white'
                              : 'text-[#3A3A3C] dark:text-[#D1D1D6] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleComponent(component)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                              isChecked
                                ? 'border-[#0071E3] bg-[#0071E3] dark:border-[#0A84FF] dark:bg-[#0A84FF] text-white'
                                : 'border-black/20 dark:border-white/25 bg-white dark:bg-zinc-900'
                            }`}
                          >
                            {isChecked && <Check className="h-3 w-3 stroke-[2.75]" />}
                          </span>
                          <span className="flex-1 min-w-0 truncate font-medium">
                            {component}
                          </span>
                          <span className="font-mono text-[11px] text-[#8E8E93] tabular-nums shrink-0">
                            {count}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {selectedComponents.length > 0 && (
                    <div className="pt-1.5 mt-1 border-t border-black/[0.06] dark:border-white/[0.08] px-1">
                      <button
                        type="button"
                        onClick={() => setSelectedComponents([])}
                        className="w-full inline-flex items-center justify-center gap-1 rounded-[8px] py-1.5 text-[11.5px] font-medium text-[#0071E3] dark:text-[#64D2FF] hover:bg-[#0071E3]/10 dark:hover:bg-[#0A84FF]/15 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset / All Components</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className="inline-flex h-8 items-center justify-center gap-1 rounded-full px-2.5 text-[12px] font-medium text-[#0071E3] dark:text-[#0A84FF] hover:bg-[#0071E3]/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Single-line scrollable AS/A2 filter strip */}
        <div
          className="flex items-center justify-between gap-2 pt-1.5 border-t border-black/[0.05] dark:border-white/[0.07]"
          role="group"
          aria-label="Filter syllabus by level"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
            {(['ALL', 'AS', 'A2'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1 text-[11.5px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:bg-white/[0.08] dark:text-[#A1A1A6] dark:hover:text-white'
                }`}
              >
                {lvl === 'ALL'
                  ? `All (${subjectMeta.topics.length})`
                  : `${lvl} (${subjectMeta.topics.filter((t) => t.level === lvl).length})`}
              </button>
            ))}
            <span className="text-[11.5px] text-[#8E8E93] pl-2 whitespace-nowrap hidden sm:inline">
              Open any chapter for the full study page, or jump straight to topical practice
            </span>
          </div>
        </div>
      </div>

      {/* 3-Column Editorial Chapter Gallery */}
      {filteredTopics.length === 0 ? (
        <div className="apple-card rounded-[20px] flex flex-col items-center justify-center p-12 text-center space-y-3">
          <div className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            No syllabus chapters match your filter
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#0077ED] dark:bg-[#0A84FF] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => {
            const overview = buildSubtopicOverview(topic);
            const hasRichNotes = Boolean(topic.revisionNotes && topic.revisionNotes.length > 0);
            return (
              <article
                key={topic.id}
                className="group rounded-[18px] overflow-hidden bg-white dark:bg-[#161618] border border-black/[0.07] dark:border-white/[0.09] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#0071E3]/40 dark:hover:border-[#0A84FF]/45 hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)] flex flex-col transition-all duration-200 min-w-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="flex-1 flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071E3] cursor-pointer min-w-0"
                >
                  {/* 2-Tier 2.5D Isometric Studio Card Art Header */}
                  <div className="w-full h-36 bg-[#EAECEF] dark:bg-zinc-900/95 border-b border-black/5 dark:border-white/5 overflow-hidden flex items-center justify-center p-4">
                    <SyllabusCardArt topic={topic} />
                  </div>

                  {/* Card Editorial Body */}
                  <div className="flex-1 w-full p-6 pb-0 flex flex-col min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                          topic.level === 'A2'
                            ? 'text-[#7C3AED] dark:text-[#C4B5FD]'
                            : 'text-[#0066CC] dark:text-[#64D2FF]'
                        }`}
                      >
                        {topic.code} • {topic.level}
                      </span>
                      <span className="font-mono text-[11px] text-[#8E8E93] dark:text-[#98989D] truncate">
                        {topic.paperComponents[0]}
                        {topic.paperComponents.length > 1
                          ? ` +${topic.paperComponents.length - 1}`
                          : ''}
                      </span>
                    </div>

                    <h2 className="mt-2 font-['Instrument_Serif',Georgia,serif] text-[25px] font-normal leading-[1.15] tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0071E3] dark:group-hover:text-[#64D2FF] transition-colors">
                      <FormattedSciText text={topic.title} />
                    </h2>

                    <p className="mt-2.5 text-sm leading-snug text-[#6E6E73] dark:text-[#A1A1A6] line-clamp-3 min-h-[3.6rem]">
                      <FormattedSciText text={overview} />
                    </p>
                  </div>
                </button>

                {/* Bottom Action Row */}
                <div className="mt-5 pt-3.5 pb-4 px-6 flex items-center justify-between gap-3 border-t border-black/[0.06] dark:border-white/[0.07] bg-black/[0.015] dark:bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic.id)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#64D2FF] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#6E6E73] dark:text-[#98989D] shrink-0" />
                    <span>{hasRichNotes ? 'Revision Notes' : 'Study Overview'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenTopicals(topic.id)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0071E3] dark:text-[#64D2FF] hover:text-[#0055B3] dark:hover:text-[#8EE0FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <span>Practice Topic</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
});
