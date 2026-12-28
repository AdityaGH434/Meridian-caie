import type { ChemistryDiagramId } from '../../types/caie';

interface ChemistryDiagramProps {
  id: ChemistryDiagramId;
}

function DiagramFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-[14px] border border-black/[0.08] dark:border-white/[0.1] bg-[#FAFAFC] dark:bg-zinc-950/70 p-3.5 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <figcaption className="text-[11px] font-semibold tracking-[0.01em] text-[#6E6E73] dark:text-[#A1A1A6]">
          {title}
        </figcaption>
      </div>
      <div className="w-full overflow-x-auto text-[#1D1D1F] dark:text-[#F5F5F7]">
        {children}
      </div>
      {caption && (
        <p className="text-[11.5px] leading-snug text-[#6E6E73] dark:text-[#98989D]">
          {caption}
        </p>
      )}
    </figure>
  );
}

function ElectricDeflectionDiagram() {
  return (
    <DiagramFrame
      title="Beams of Sub-atomic Particles in an Electric Field"
      caption="Same velocity: electrons (mass 1/1836) deflect far more strongly towards the + plate than protons (mass 1) deflect towards the − plate; neutrons travel straight through."
    >
      <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Deflection of proton, neutron and electron beams in an electric field">
        <defs>
          <marker id="ed-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="ed-arrow-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#6E6E73] dark:fill-[#A1A1A6]" />
          </marker>
          <marker id="ed-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>
        {/* Plates */}
        <rect x="130" y="20" width="180" height="10" rx="3" className="fill-[#0071E3]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" />
        <text x="220" y="15" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-semibold">Positive (+) plate</text>
        <rect x="130" y="160" width="180" height="10" rx="3" className="fill-[#DC2626]/20 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.2" />
        <text x="220" y="183" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-semibold">Negative (−) plate</text>

        {/* Field region */}
        <rect x="130" y="30" width="180" height="130" className="fill-current opacity-[0.03]" />
        <line x1="130" y1="30" x2="130" y2="160" className="stroke-current opacity-20" strokeDasharray="3 3" />
        <line x1="310" y1="30" x2="310" y2="160" className="stroke-current opacity-20" strokeDasharray="3 3" />

        {/* Source */}
        <rect x="18" y="80" width="44" height="30" rx="6" className="fill-current opacity-10 stroke-current" strokeWidth="1.2" />
        <text x="40" y="99" textAnchor="middle" className="fill-current text-[10px] font-semibold">Beam</text>

        {/* Electron path (steep up) */}
        <path d="M62,95 L130,95 Q205,95 258,36" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd="url(#ed-arrow-b)" />
        <text x="268" y="42" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-semibold">e⁻ (large deflection)</text>

        {/* Neutron path (straight) */}
        <line x1="62" y1="95" x2="365" y2="95" className="stroke-[#6E6E73] dark:stroke-[#A1A1A6]" strokeWidth="2" markerEnd="url(#ed-arrow-g)" />
        <text x="372" y="98" className="fill-current text-[10px] font-medium">n (undeflected)</text>

        {/* Proton path (small down) */}
        <path d="M62,95 L130,95 Q220,95 310,121 L356,134" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#ed-arrow-r)" />
        <text x="362" y="138" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-semibold">p⁺ (small)</text>
      </svg>
    </DiagramFrame>
  );
}

function AtomicOrbitalsDiagram() {
  return (
    <DiagramFrame
      title="s and p Atomic Orbitals & Sub-shell Filling Order"
      caption={<>s sub-shell: 1 spherical orbital (2 e⁻). p sub-shell: 3 orthogonal dumbbell orbitals pₓ, pᵧ, p<sub>z</sub> (6 e⁻). d sub-shell: 5 orbitals (10 e⁻). Order up to Kr: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p.</>}
    >
      <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Shapes of s and p orbitals and sub-shell energy order">
        {/* s orbital */}
        <g transform="translate(65,68)">
          <line x1="-42" y1="0" x2="42" y2="0" className="stroke-current opacity-25" strokeWidth="1" />
          <line x1="0" y1="-42" x2="0" y2="42" className="stroke-current opacity-25" strokeWidth="1" />
          <circle cx="0" cy="0" r="24" className="fill-[#0071E3]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="2" className="fill-current" />
          <text x="0" y="58" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">s orbital</text>
          <text x="0" y="71" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px]">spherical (1 box)</text>
        </g>

        {/* px orbital */}
        <g transform="translate(175,68)">
          <line x1="-42" y1="0" x2="42" y2="0" className="stroke-current opacity-25" strokeWidth="1" />
          <line x1="0" y1="-42" x2="0" y2="42" className="stroke-current opacity-25" strokeWidth="1" />
          <path d="M0,0 C-14,-22 -36,-18 -36,0 C-36,18 -14,22 0,0 Z" className="fill-[#7C3AED]/22 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.6" />
          <path d="M0,0 C14,-22 36,-18 36,0 C36,18 14,22 0,0 Z" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="2" className="fill-current" />
          <text x="0" y="58" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">pₓ orbital</text>
          <text x="0" y="71" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px]">x-axis dumbbell</text>
        </g>

        {/* py orbital */}
        <g transform="translate(275,68)">
          <line x1="-38" y1="0" x2="38" y2="0" className="stroke-current opacity-25" strokeWidth="1" />
          <line x1="0" y1="-44" x2="0" y2="44" className="stroke-current opacity-25" strokeWidth="1" />
          <path d="M0,0 C-20,-14 -18,-36 0,-36 C18,-36 20,-14 0,0 Z" className="fill-[#248A3D]/22 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
          <path d="M0,0 C-20,14 -18,36 0,36 C18,36 20,14 0,0 Z" className="fill-[#248A3D]/10 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="2" className="fill-current" />
          <text x="0" y="58" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">pᵧ orbital</text>
          <text x="0" y="71" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px]">y-axis dumbbell</text>
        </g>

        {/* Sub-shell energy ladder */}
        <g transform="translate(345,14)">
          <text x="50" y="10" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px] font-semibold">Energy ↑ (to Kr)</text>
          {[
            { label: '4p (3)', y: 24, w: 68 },
            { label: '3d (5)', y: 40, w: 80 },
            { label: '4s (1)', y: 56, w: 34 },
            { label: '3p (3)', y: 72, w: 62 },
            { label: '3s (1)', y: 88, w: 34 },
            { label: '2p (3)', y: 102, w: 54 },
            { label: '1s, 2s', y: 118, w: 46 },
          ].map((lvl) => (
            <g key={lvl.label}>
              <line x1="8" y1={lvl.y} x2={8 + lvl.w} y2={lvl.y} className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
              <text x={14 + lvl.w} y={lvl.y + 3} className="fill-current text-[8.5px] font-mono">{lvl.label}</text>
            </g>
          ))}
        </g>
      </svg>
    </DiagramFrame>
  );
}

function IePeriod3Diagram() {
  const data = [
    { el: 'Na', ie: 494 },
    { el: 'Mg', ie: 736 },
    { el: 'Al', ie: 577 },
    { el: 'Si', ie: 786 },
    { el: 'P', ie: 1060 },
    { el: 'S', ie: 1000 },
    { el: 'Cl', ie: 1260 },
    { el: 'Ar', ie: 1520 },
  ];
  const xFor = (i: number) => 56 + i * 52;
  const yFor = (ie: number) => 152 - ((ie - 300) / 1350) * 124;
  const path = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${xFor(i)},${yFor(d.ie)}`).join(' ');

  return (
    <DiagramFrame
      title="First Ionisation Energy Across Period 3 (Data Section, p. 81)"
      caption="Values in kJ mol⁻¹. Mg → Al dip: 3p electron is higher energy and more shielded than 3s. P → S dip: spin-pair repulsion between two electrons in the same 3p orbital."
    >
      <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Graph of first ionisation energies across Period 3 from Na to Ar">
        {/* Grid */}
        {[500, 1000, 1500].map((val) => (
          <g key={val}>
            <line x1="46" y1={yFor(val)} x2="438" y2={yFor(val)} className="stroke-current opacity-12" strokeDasharray="3 3" />
            <text x="40" y={yFor(val) + 3} textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px] font-mono">{val}</text>
          </g>
        ))}
        {/* Axes */}
        <line x1="46" y1="20" x2="46" y2="152" className="stroke-current opacity-50" strokeWidth="1.2" />
        <line x1="46" y1="152" x2="442" y2="152" className="stroke-current opacity-50" strokeWidth="1.2" />
        <text x="12" y="92" textAnchor="middle" transform="rotate(-90 12 92)" className="fill-[#6E6E73] dark:fill-[#98989D] text-[9px] font-semibold">IE₁ / kJ mol⁻¹</text>

        {/* Line */}
        <path d={path} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />

        {/* Points */}
        {data.map((d, i) => {
          const isDip = d.el === 'Al' || d.el === 'S';
          const cx = xFor(i);
          const cy = yFor(d.ie);
          return (
            <g key={d.el}>
              <circle
                cx={cx}
                cy={cy}
                r={isDip ? 4.8 : 3.6}
                className={isDip ? 'fill-[#D97706] dark:fill-[#FF9F0A] stroke-white dark:stroke-zinc-900' : 'fill-[#0071E3] dark:fill-[#0A84FF]'}
                strokeWidth="1.2"
              />
              <text x={cx} y={cy - 8} textAnchor="middle" className="fill-current text-[8px] font-mono">{d.ie}</text>
              <text x={cx} y="168" textAnchor="middle" className="fill-current text-[10px] font-semibold">{d.el}</text>
            </g>
          );
        })}

        {/* Dip callouts */}
        <text x={xFor(2)} y="182" textAnchor="middle" className="fill-[#B45309] dark:fill-[#FF9F0A] text-[8.5px] font-medium">3p sub-shell</text>
        <text x={xFor(5)} y="182" textAnchor="middle" className="fill-[#B45309] dark:fill-[#FF9F0A] text-[8.5px] font-medium">spin-pair rep.</text>
      </svg>
    </DiagramFrame>
  );
}

function VseprShapesDiagram() {
  const shapes = [
    { name: 'CO₂', desc: 'Linear · 180°', pairs: '2 bp, 0 lp', draw: (
      <g>
        <line x1="-22" y1="0" x2="22" y2="0" className="stroke-current" strokeWidth="2.2" />
        <line x1="-22" y1="4" x2="22" y2="4" className="stroke-current" strokeWidth="1.3" />
        <circle cx="-22" cy="2" r="4.5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <circle cx="0" cy="2" r="5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="22" cy="2" r="4.5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
      </g>
    )},
    { name: 'BF₃', desc: 'Trigonal planar · 120°', pairs: '3 bp, 0 lp', draw: (
      <g>
        <line x1="0" y1="0" x2="0" y2="-22" className="stroke-current" strokeWidth="1.8" />
        <line x1="0" y1="0" x2="-19" y2="11" className="stroke-current" strokeWidth="1.8" />
        <line x1="0" y1="0" x2="19" y2="11" className="stroke-current" strokeWidth="1.8" />
        <circle cx="0" cy="-22" r="4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="-19" cy="11" r="4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="19" cy="11" r="4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="0" cy="0" r="5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
      </g>
    )},
    { name: 'CH₄', desc: 'Tetrahedral · 109.5°', pairs: '4 bp, 0 lp', draw: (
      <g>
        <line x1="0" y1="0" x2="0" y2="-22" className="stroke-current" strokeWidth="1.8" />
        <line x1="0" y1="0" x2="-18" y2="11" className="stroke-current" strokeWidth="1.8" />
        <polygon points="0,0 16,13 11,17" className="fill-current" />
        <line x1="0" y1="0" x2="10" y2="-9" className="stroke-current opacity-60" strokeWidth="1.8" strokeDasharray="2 2" />
        <circle cx="0" cy="-22" r="3.6" className="fill-current opacity-70" />
        <circle cx="-18" cy="11" r="3.6" className="fill-current opacity-70" />
        <circle cx="14" cy="15" r="3.6" className="fill-current opacity-70" />
        <circle cx="12" cy="-11" r="3.4" className="fill-current opacity-45" />
        <circle cx="0" cy="0" r="5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
      </g>
    )},
    { name: 'NH₃', desc: 'Pyramidal · 107°', pairs: '3 bp, 1 lp', draw: (
      <g>
        <ellipse cx="0" cy="-15" rx="7" ry="4.5" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <circle cx="-2.5" cy="-15" r="1.2" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
        <circle cx="2.5" cy="-15" r="1.2" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
        <line x1="0" y1="0" x2="-18" y2="12" className="stroke-current" strokeWidth="1.8" />
        <polygon points="0,0 14,14 9,17" className="fill-current" />
        <line x1="0" y1="0" x2="1" y2="17" className="stroke-current opacity-60" strokeWidth="1.5" strokeDasharray="2 2" />
        <circle cx="-18" cy="12" r="3.5" className="fill-current opacity-70" />
        <circle cx="12" cy="16" r="3.5" className="fill-current opacity-70" />
        <circle cx="1" cy="18" r="3.2" className="fill-current opacity-45" />
        <circle cx="0" cy="0" r="5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
      </g>
    )},
    { name: 'H₂O', desc: 'Non-linear · 104.5°', pairs: '2 bp, 2 lp', draw: (
      <g>
        <ellipse cx="-11" cy="-12" rx="6" ry="3.8" transform="rotate(-32 -11 -12)" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <ellipse cx="11" cy="-12" rx="6" ry="3.8" transform="rotate(32 11 -12)" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <line x1="0" y1="0" x2="-16" y2="14" className="stroke-current" strokeWidth="1.8" />
        <line x1="0" y1="0" x2="16" y2="14" className="stroke-current" strokeWidth="1.8" />
        <circle cx="-16" cy="14" r="3.6" className="fill-current opacity-75" />
        <circle cx="16" cy="14" r="3.6" className="fill-current opacity-75" />
        <circle cx="0" cy="0" r="5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
      </g>
    )},
    { name: 'PF₅', desc: 'Trig. bipyr. · 120°/90°', pairs: '5 bp, 0 lp', draw: (
      <g>
        <line x1="0" y1="0" x2="0" y2="-22" className="stroke-current" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="0" y2="22" className="stroke-current" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="-21" y2="0" className="stroke-current" strokeWidth="1.6" />
        <polygon points="0,0 18,7 16,11" className="fill-current" />
        <line x1="0" y1="0" x2="15" y2="-7" className="stroke-current opacity-55" strokeWidth="1.4" strokeDasharray="2 2" />
        <circle cx="0" cy="0" r="4.8" className="fill-[#7C3AED] dark:fill-[#BF5AF2]" />
        <circle cx="0" cy="-22" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="0" cy="22" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="-21" cy="0" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="18" cy="9" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="16" cy="-8" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
      </g>
    )},
    { name: 'SF₆', desc: 'Octahedral · 90°', pairs: '6 bp, 0 lp', draw: (
      <g>
        <line x1="0" y1="0" x2="0" y2="-22" className="stroke-current" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="0" y2="22" className="stroke-current" strokeWidth="1.6" />
        <line x1="-18" y1="7" x2="18" y2="-7" className="stroke-current opacity-65" strokeWidth="1.4" />
        <line x1="-18" y1="-7" x2="18" y2="7" className="stroke-current" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="4.8" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
        <circle cx="0" cy="-22" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="0" cy="22" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="-18" cy="7" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="18" cy="-7" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="-18" cy="-7" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="18" cy="7" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
      </g>
    )},
  ];

  return (
    <DiagramFrame
      title="VSEPR Shapes & Bond Angles (Syllabus 3.5)"
      caption="Repulsion order: lone pair–lone pair > lone pair–bonding pair > bonding pair–bonding pair. Amber lobes indicate lone pairs (lp)."
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {shapes.map((s) => (
          <div key={s.name} className="rounded-[10px] border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-zinc-900/60 p-2 flex flex-col items-center text-center">
            <svg viewBox="-32 -28 64 56" className="w-16 h-14">
              {s.draw}
            </svg>
            <div className="text-[11px] font-bold">{s.name}</div>
            <div className="text-[9.5px] text-[#0071E3] dark:text-[#0A84FF] font-medium">{s.desc}</div>
            <div className="text-[9px] text-[#6E6E73] dark:text-[#98989D]">{s.pairs}</div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function SigmaPiOverlapDiagram() {
  return (
    <DiagramFrame
      title="Orbital Overlap: Sigma (σ) vs Pi (π) Bonds"
      caption="σ bond: direct head-on overlap along the internuclear axis (allows free rotation). π bond: sideways overlap of adjacent unhybridised p orbitals above and below the σ bond (restricts rotation)."
    >
      <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label="Comparison of head-on sigma bond overlap and sideways pi bond overlap">
        {/* Sigma */}
        <g transform="translate(110,66)">
          <ellipse cx="-24" cy="0" rx="28" ry="15" className="fill-[#0071E3]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
          <ellipse cx="24" cy="0" rx="28" ry="15" className="fill-[#0071E3]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
          <ellipse cx="0" cy="0" rx="7" ry="10" className="fill-[#0071E3]/45" />
          <circle cx="-26" cy="0" r="2.5" className="fill-current" />
          <circle cx="26" cy="0" r="2.5" className="fill-current" />
          <text x="0" y="42" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">σ bond (head-on)</text>
          <text x="0" y="55" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px]">electron density on bond axis</text>
        </g>

        <line x1="228" y1="16" x2="228" y2="122" className="stroke-current opacity-15" strokeDasharray="3 3" />

        {/* Pi */}
        <g transform="translate(345,66)">
          {/* sigma axis */}
          <line x1="-26" y1="0" x2="26" y2="0" className="stroke-current" strokeWidth="2" />
          {/* p orbitals */}
          <ellipse cx="-26" cy="-22" rx="10" ry="20" className="fill-[#7C3AED]/18 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          <ellipse cx="-26" cy="22" rx="10" ry="20" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          <ellipse cx="26" cy="-22" rx="10" ry="20" className="fill-[#7C3AED]/18 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          <ellipse cx="26" cy="22" rx="10" ry="20" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          {/* sideways overlap */}
          <path d="M-26,-34 Q0,-40 26,-34 Q0,-22 -26,-34 Z" className="fill-[#7C3AED]/30" />
          <path d="M-26,34 Q0,40 26,34 Q0,22 -26,34 Z" className="fill-[#7C3AED]/22" />
          <circle cx="-26" cy="0" r="2.5" className="fill-current" />
          <circle cx="26" cy="0" r="2.5" className="fill-current" />
          <text x="0" y="54" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">π bond (sideways)</text>
          <text x="0" y="67" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[9px]">above &amp; below C–C σ bond</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function EnthalpyProfileDiagram() {
  return (
    <DiagramFrame
      title="Reaction Pathway Diagrams: Uncatalysed vs Catalysed"
      caption="ΔH is unchanged by a catalyst; only the activation energy Eₐ decreases via an alternative reaction pathway. Arrow for ΔH points strictly from reactants level to products level."
    >
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Exothermic and endothermic reaction pathway diagrams showing activation energy and enthalpy change with and without a catalyst">
        {/* Exothermic */}
        <g transform="translate(0,0)">
          <text x="115" y="15" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-semibold">Exothermic (ΔH &lt; 0)</text>
          <line x1="28" y1="26" x2="28" y2="148" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="28" y1="148" x2="212" y2="148" className="stroke-current opacity-50" strokeWidth="1.2" />
          <text x="12" y="88" textAnchor="middle" transform="rotate(-90 12 88)" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">Enthalpy</text>
          <text x="120" y="164" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">Reaction pathway</text>
          {/* Reactants / Products */}
          <line x1="36" y1="82" x2="72" y2="82" className="stroke-current" strokeWidth="2" />
          <text x="54" y="76" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Reactants</text>
          <line x1="158" y1="126" x2="200" y2="126" className="stroke-current" strokeWidth="2" />
          <text x="179" y="139" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Products</text>
          {/* Uncatalysed */}
          <path d="M72,82 C95,82 98,36 118,36 C138,36 138,126 158,126" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
          {/* Catalysed */}
          <path d="M72,82 C96,82 100,56 118,56 C136,56 138,126 158,126" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Ea */}
          <line x1="112" y1="82" x2="112" y2="36" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" />
          <text x="108" y="48" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-mono">Eₐ</text>
          <text x="118" y="69" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[7.5px] font-mono">Eₐ(cat)</text>
          {/* ΔH */}
          <line x1="168" y1="82" x2="168" y2="126" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" />
          <line x1="72" y1="82" x2="174" y2="82" className="stroke-current opacity-20" strokeDasharray="2 2" />
          <text x="174" y="106" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-mono">ΔH (−)</text>
        </g>

        <line x1="230" y1="18" x2="230" y2="155" className="stroke-current opacity-15" strokeDasharray="3 3" />

        {/* Endothermic */}
        <g transform="translate(232,0)">
          <text x="115" y="15" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-semibold">Endothermic (ΔH &gt; 0)</text>
          <line x1="28" y1="26" x2="28" y2="148" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="28" y1="148" x2="212" y2="148" className="stroke-current opacity-50" strokeWidth="1.2" />
          <text x="120" y="164" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">Reaction pathway</text>
          {/* Reactants / Products */}
          <line x1="36" y1="126" x2="72" y2="126" className="stroke-current" strokeWidth="2" />
          <text x="54" y="139" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Reactants</text>
          <line x1="158" y1="80" x2="200" y2="80" className="stroke-current" strokeWidth="2" />
          <text x="179" y="74" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Products</text>
          {/* Uncatalysed */}
          <path d="M72,126 C95,126 98,36 118,36 C138,36 138,80 158,80" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
          {/* Catalysed */}
          <path d="M72,126 C96,126 100,56 118,56 C136,56 138,80 158,80" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Ea */}
          <line x1="112" y1="126" x2="112" y2="36" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" />
          <text x="108" y="48" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-mono">Eₐ</text>
          <text x="120" y="69" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[7.5px] font-mono">Eₐ(cat)</text>
          {/* ΔH */}
          <line x1="168" y1="126" x2="168" y2="80" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" />
          <line x1="72" y1="126" x2="174" y2="126" className="stroke-current opacity-20" strokeDasharray="2 2" />
          <text x="174" y="106" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-mono">ΔH (+)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function HessCycleDiagram() {
  return (
    <DiagramFrame
      title="Hess’s Law Energy Cycle Directions"
      caption="Formation data (ΔH_f⦵): arrows point UP from elements → ΔH_r = ΣΔH_f(products) − ΣΔH_f(reactants). Combustion data (ΔH_c⦵): arrows point DOWN to oxides → ΔH_r = ΣΔH_c(reactants) − ΣΔH_c(products)."
    >
      <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Hess law cycles for enthalpy of formation and enthalpy of combustion">
        <defs>
          <marker id="hc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="hc-arrow-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>
        {/* Formation cycle */}
        <g>
          <text x="115" y="16" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-semibold">Using ΔH_f⦵ (arrows UP)</text>
          <rect x="20" y="34" width="66" height="24" rx="5" className="fill-current opacity-10 stroke-current" strokeWidth="1" />
          <text x="53" y="49" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Reactants</text>
          <rect x="144" y="34" width="66" height="24" rx="5" className="fill-current opacity-10 stroke-current" strokeWidth="1" />
          <text x="177" y="49" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Products</text>
          <line x1="86" y1="46" x2="142" y2="46" className="stroke-current" strokeWidth="1.6" markerEnd="url(#hc-arrow)" />
          <text x="115" y="40" textAnchor="middle" className="fill-current text-[9px] font-mono">ΔH_r</text>
          <rect x="52" y="114" width="126" height="26" rx="5" className="fill-[#0071E3]/10 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1" />
          <text x="115" y="130" textAnchor="middle" className="fill-current text-[9px] font-medium">Elements (standard states)</text>
          <line x1="80" y1="114" x2="56" y2="60" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" markerEnd="url(#hc-arrow)" />
          <line x1="150" y1="114" x2="174" y2="60" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" markerEnd="url(#hc-arrow)" />
          <text x="48" y="92" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-mono">ΣΔH_f(R)</text>
          <text x="182" y="92" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-mono">ΣΔH_f(P)</text>
        </g>

        <line x1="230" y1="16" x2="230" y2="144" className="stroke-current opacity-15" strokeDasharray="3 3" />

        {/* Combustion cycle */}
        <g transform="translate(230,0)">
          <text x="115" y="16" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-semibold">Using ΔH_c⦵ (arrows DOWN)</text>
          <rect x="20" y="34" width="66" height="24" rx="5" className="fill-current opacity-10 stroke-current" strokeWidth="1" />
          <text x="53" y="49" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Reactants</text>
          <rect x="144" y="34" width="66" height="24" rx="5" className="fill-current opacity-10 stroke-current" strokeWidth="1" />
          <text x="177" y="49" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Products</text>
          <line x1="86" y1="46" x2="142" y2="46" className="stroke-current" strokeWidth="1.6" markerEnd="url(#hc-arrow-g)" />
          <text x="115" y="40" textAnchor="middle" className="fill-current text-[9px] font-mono">ΔH_r</text>
          <rect x="52" y="114" width="126" height="26" rx="5" className="fill-[#248A3D]/10 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1" />
          <text x="115" y="130" textAnchor="middle" className="fill-current text-[9px] font-medium">CO₂(g) + H₂O(l) (+ oxides)</text>
          <line x1="56" y1="58" x2="80" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" markerEnd="url(#hc-arrow-g)" />
          <line x1="174" y1="58" x2="150" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" markerEnd="url(#hc-arrow-g)" />
          <text x="48" y="92" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-mono">ΣΔH_c(R)</text>
          <text x="182" y="92" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-mono">ΣΔH_c(P)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function TitrationCurvesDiagram() {
  return (
    <DiagramFrame
      title="Acid–Alkali pH Titration Curves & Indicator Selection (p. 67)"
      caption="Choose an indicator whose colour-change range lies wholly inside the sharp vertical section. Methyl orange (2.9–4.6) works for strong acid + weak alkali; thymolphthalein (9.3–10.5) works for weak acid + strong alkali; both work for strong + strong."
    >
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Three pH titration curves for strong and weak acids and alkalis with indicator ranges">
        {/* Panels */}
        {[
          { x: 0, title: 'Strong Acid + Strong', path: 'M24,132 L66,128 Q82,124 84,84 Q86,44 102,40 L132,36', eqY: 84, eqLabel: 'eq pH 7', ind: 'Both work' },
          { x: 152, title: 'Weak Acid + Strong', path: 'M24,114 Q48,108 66,102 Q82,94 84,68 Q86,42 102,38 L132,36', eqY: 68, eqLabel: 'eq pH > 7', ind: 'Thymolphth.' },
          { x: 304, title: 'Strong Acid + Weak', path: 'M24,132 L66,128 Q82,120 84,96 Q86,70 104,64 L132,60', eqY: 96, eqLabel: 'eq pH < 7', ind: 'Methyl orange' },
        ].map((c) => (
          <g key={c.title} transform={`translate(${c.x},0)`}>
            <text x="78" y="14" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">{c.title}</text>
            {/* Indicator zone highlights */}
            <rect x="24" y="45" width="108" height="10" className="fill-[#7C3AED]/15" />
            <rect x="24" y="106" width="108" height="13" className="fill-[#D97706]/18" />
            {/* Axes */}
            <line x1="24" y1="24" x2="24" y2="144" className="stroke-current opacity-50" strokeWidth="1.2" />
            <line x1="24" y1="144" x2="134" y2="144" className="stroke-current opacity-50" strokeWidth="1.2" />
            {/* pH 7 line */}
            <line x1="24" y1="84" x2="132" y2="84" className="stroke-current opacity-18" strokeDasharray="2 2" />
            <text x="20" y="87" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">7</text>
            <text x="20" y="32" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">14</text>
            <text x="20" y="144" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">0</text>
            {/* Curve */}
            <path d={c.path} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
            <circle cx="84" cy={c.eqY} r="3" className="fill-[#DC2626] dark:fill-[#FF6961]" />
            <text x="84" y="156" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">{c.eqLabel}</text>
            <text x="84" y="168" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-semibold">{c.ind}</text>
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}

function BoltzmannDistributionDiagram() {
  return (
    <DiagramFrame
      title="Boltzmann Distribution: Temperature & Catalyst Effects (8.2–8.3)"
      caption="Area under both curves is identical (total molecules constant). At higher temperature T₂ > T₁, peak is lower and shifted right; the curve never touches the x-axis. A catalyst lowers Eₐ → Eₐ(cat), greatly increasing the fraction of effective collisions."
    >
      <svg viewBox="0 0 460 192" className="w-full h-auto" role="img" aria-label="Boltzmann distribution curve at two temperatures showing activation energy and catalysed activation energy">
        {/* Shaded regions under T2 curve */}
        <path d="M294,154 L294,116 C322,127 360,139 432,147.5 L432,154 Z" className="fill-[#DC2626]/16" />
        <path d="M336,154 L336,131 C364,140 396,145 432,147.5 L432,154 Z" className="fill-[#DC2626]/28" />

        {/* Axes */}
        <line x1="40" y1="20" x2="40" y2="154" className="stroke-current opacity-60" strokeWidth="1.3" />
        <line x1="40" y1="154" x2="440" y2="154" className="stroke-current opacity-60" strokeWidth="1.3" />
        <text x="18" y="88" textAnchor="middle" transform="rotate(-90 18 88)" className="fill-[#6E6E73] dark:fill-[#98989D] text-[9px] font-semibold">No. of molecules</text>
        <text x="240" y="176" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[9.5px] font-semibold">Kinetic energy, E</text>

        {/* T1 curve (higher, narrower peak) */}
        <path d="M40,154 C62,146 86,38 128,36 C174,34 214,122 336,148 C374,151 406,152 434,152.8" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="128" y="26" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">T₁ (lower T)</text>

        {/* T2 curve (lower, shifted right, higher tail) */}
        <path d="M40,154 C70,148 112,68 174,66 C234,64 264,108 336,131 C376,141 406,145.5 434,148" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
        <text x="206" y="54" textAnchor="start" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">T₂ (higher T)</text>

        {/* Ea(cat) and Ea vertical lines */}
        <line x1="294" y1="76" x2="294" y2="154" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="294" y="69" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">Eₐ(cat)</text>
        <line x1="336" y1="76" x2="336" y2="154" className="stroke-current" strokeWidth="1.6" />
        <text x="336" y="69" textAnchor="middle" className="fill-current text-[9px] font-semibold">Eₐ</text>

        {/* Tail callout kept comfortably inside viewBox */}
        <line x1="384" y1="126" x2="384" y2="143" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-70" strokeWidth="1" />
        <text x="384" y="109" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">more molecules</text>
        <text x="384" y="120" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">with E ≥ Eₐ</text>
      </svg>
    </DiagramFrame>
  );
}

function Period3TrendsDiagram() {
  const elements = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
  const radii = [1.86, 1.60, 1.43, 1.18, 1.10, 1.03, 0.99, 0.98];
  const mps = [98, 650, 660, 1410, 44, 119, -101, -189];
  const xFor = (i: number) => 56 + i * 52;
  const rY = (r: number) => 78 - ((r - 0.8) / 1.2) * 56;
  const mpY = (m: number) => 162 - ((m + 240) / 1720) * 62;

  return (
    <DiagramFrame
      title="Period 3 Physical Periodicity: Atomic Radius & Melting Point"
      caption="Atomic radius decreases across Na → Cl (higher nuclear charge, same shielding). Melting point peaks sharply at Si (giant covalent lattice), drops at P₄, S₈, Cl₂, Ar (simple molecular, id–id forces only)."
    >
      <svg viewBox="0 0 460 192" className="w-full h-auto" role="img" aria-label="Period 3 atomic radius and melting point trends">
        <text x="48" y="16" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">Atomic radius decreases →</text>
        <path d={radii.map((r, i) => `${i === 0 ? 'M' : 'L'}${xFor(i)},${rY(r)}`).join(' ')} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        {radii.map((r, i) => (
          <circle key={`r-${elements[i]}`} cx={xFor(i)} cy={rY(r)} r="3.4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        ))}

        <line x1="44" y1="88" x2="438" y2="88" className="stroke-current opacity-15" strokeDasharray="3 3" />

        <text x="48" y="102" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[9.5px] font-semibold">Melting point (°C) — peak at Si (giant covalent)</text>
        <path d={mps.map((m, i) => `${i === 0 ? 'M' : 'L'}${xFor(i)},${mpY(m)}`).join(' ')} fill="none" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="2" />
        {mps.map((m, i) => (
          <g key={`m-${elements[i]}`}>
            <circle cx={xFor(i)} cy={mpY(m)} r="3.4" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
            <text x={xFor(i)} y="182" textAnchor="middle" className="fill-current text-[10px] font-semibold">{elements[i]}</text>
          </g>
        ))}
        <text x={xFor(3)} y={mpY(1410) - 6} textAnchor="middle" className="fill-[#B45309] dark:fill-[#FF9F0A] text-[8px] font-mono">Si (giant)</text>
        <text x={xFor(5)} y={mpY(119) - 6} textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[7.5px] font-mono">S₈ &gt; P₄</text>
      </svg>
    </DiagramFrame>
  );
}

function IsomerismTypesDiagram() {
  return (
    <DiagramFrame
      title="Stereoisomerism: cis/trans Alkenes & 3D Enantiomers (p. 79 Convention)"
      caption="cis/trans requires restricted rotation around C=C AND two different groups on each carbon. Optical isomers (enantiomers) are non-superimposable mirror images around a chiral centre (4 different groups)."
    >
      <svg viewBox="0 0 460 150" className="w-full h-auto" role="img" aria-label="cis and trans but-2-ene isomers and 3D mirror image optical isomers">
        {/* cis / trans */}
        <g transform="translate(0,0)">
          <text x="108" y="15" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">Geometrical (cis / trans)</text>
          {/* cis */}
          <g transform="translate(56,66)">
            <line x1="-14" y1="-2" x2="14" y2="-2" className="stroke-current" strokeWidth="1.8" />
            <line x1="-14" y1="2" x2="14" y2="2" className="stroke-current" strokeWidth="1.8" />
            <line x1="-14" y1="0" x2="-26" y2="-16" className="stroke-current" strokeWidth="1.4" />
            <line x1="14" y1="0" x2="26" y2="-16" className="stroke-current" strokeWidth="1.4" />
            <line x1="-14" y1="0" x2="-26" y2="16" className="stroke-current" strokeWidth="1.4" />
            <line x1="14" y1="0" x2="26" y2="16" className="stroke-current" strokeWidth="1.4" />
            <text x="-31" y="-19" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">CH₃</text>
            <text x="31" y="-19" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">CH₃</text>
            <text x="-31" y="25" textAnchor="middle" className="fill-current text-[8.5px]">H</text>
            <text x="31" y="25" textAnchor="middle" className="fill-current text-[8.5px]">H</text>
            <text x="0" y="48" textAnchor="middle" className="fill-current text-[9px] font-semibold">cis-but-2-ene</text>
          </g>
          {/* trans */}
          <g transform="translate(160,66)">
            <line x1="-14" y1="-2" x2="14" y2="-2" className="stroke-current" strokeWidth="1.8" />
            <line x1="-14" y1="2" x2="14" y2="2" className="stroke-current" strokeWidth="1.8" />
            <line x1="-14" y1="0" x2="-26" y2="-16" className="stroke-current" strokeWidth="1.4" />
            <line x1="14" y1="0" x2="26" y2="-16" className="stroke-current" strokeWidth="1.4" />
            <line x1="-14" y1="0" x2="-26" y2="16" className="stroke-current" strokeWidth="1.4" />
            <line x1="14" y1="0" x2="26" y2="16" className="stroke-current" strokeWidth="1.4" />
            <text x="-31" y="-19" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">CH₃</text>
            <text x="31" y="-19" textAnchor="middle" className="fill-current text-[8.5px]">H</text>
            <text x="-31" y="25" textAnchor="middle" className="fill-current text-[8.5px]">H</text>
            <text x="31" y="25" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">CH₃</text>
            <text x="0" y="48" textAnchor="middle" className="fill-current text-[9px] font-semibold">trans-but-2-ene</text>
          </g>
        </g>

        <line x1="226" y1="16" x2="226" y2="132" className="stroke-current opacity-15" strokeDasharray="3 3" />

        {/* Optical enantiomers */}
        <g transform="translate(230,0)">
          <text x="114" y="15" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-semibold">Optical Isomers (Enantiomers)</text>
          <line x1="114" y1="26" x2="114" y2="116" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2] opacity-60" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="114" y="130" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">mirror plane</text>
          {/* Left enantiomer */}
          <g transform="translate(62,72)">
            <text x="0" y="4" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[10px] font-bold">C</text>
            <line x1="0" y1="-8" x2="0" y2="-28" className="stroke-current" strokeWidth="1.4" />
            <text x="0" y="-32" textAnchor="middle" className="fill-current text-[8px]">CH₃</text>
            <line x1="6" y1="6" x2="18" y2="20" className="stroke-current" strokeWidth="1.4" />
            <text x="24" y="29" textAnchor="middle" className="fill-current text-[8px]">COOH</text>
            <polygon points="-6,4 -24,14 -21,18" className="fill-current" />
            <text x="-33" y="20" textAnchor="middle" className="fill-current text-[8px]">HO</text>
            <line x1="8" y1="1" x2="22" y2="8" className="stroke-current opacity-60" strokeWidth="2.2" strokeDasharray="2 2" />
            <text x="29" y="10" textAnchor="middle" className="fill-current text-[8px]">H</text>
          </g>
          {/* Right enantiomer */}
          <g transform="translate(166,72)">
            <text x="0" y="4" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[10px] font-bold">C</text>
            <line x1="0" y1="-8" x2="0" y2="-28" className="stroke-current" strokeWidth="1.4" />
            <text x="0" y="-32" textAnchor="middle" className="fill-current text-[8px]">CH₃</text>
            <line x1="-6" y1="6" x2="-18" y2="20" className="stroke-current" strokeWidth="1.4" />
            <text x="-24" y="29" textAnchor="middle" className="fill-current text-[8px]">COOH</text>
            <polygon points="6,4 24,14 21,18" className="fill-current" />
            <text x="33" y="20" textAnchor="middle" className="fill-current text-[8px]">OH</text>
            <line x1="-8" y1="1" x2="-22" y2="8" className="stroke-current opacity-60" strokeWidth="2.2" strokeDasharray="2 2" />
            <text x="-29" y="10" textAnchor="middle" className="fill-current text-[8px]">H</text>
          </g>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function ElectrophilicAdditionDiagram() {
  return (
    <DiagramFrame
      title="Electrophilic Addition Mechanism: Ethene + Br₂ (14.2)"
      caption="Dipoles δ⁺/δ⁻ are induced in Br₂ by the electron-rich π bond. Curly arrows MUST start at the C=C bond (to Brδ⁺), the Br–Br bond (to Brδ⁻), and the lone pair on :Br⁻ (to C⁺)."
    >
      <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label="Curly arrow mechanism for electrophilic addition of bromine to ethene">
        <defs>
          <marker id="ea-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="ea-step" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current" />
          </marker>
        </defs>
        {/* Step 1: Ethene + Br2 */}
        <g transform="translate(66,46)">
          <text x="-22" y="4" textAnchor="middle" className="fill-current text-[10px] font-semibold">H₂C</text>
          <line x1="-8" y1="-2" x2="10" y2="-2" className="stroke-current" strokeWidth="1.8" />
          <line x1="-8" y1="2" x2="10" y2="2" className="stroke-current" strokeWidth="1.8" />
          <text x="24" y="4" textAnchor="middle" className="fill-current text-[10px] font-semibold">CH₂</text>
          {/* Br2 */}
          <text x="0" y="34" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">Br<tspan dy="-4" fontSize="7">δ+</tspan></text>
          <line x1="0" y1="38" x2="0" y2="54" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="66" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">Br<tspan dy="-4" fontSize="7">δ−</tspan></text>
          {/* Curly arrow C=C -> Br */}
          <path d="M2,4 Q-22,12 -9,26" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#ea-arr)" />
          {/* Curly arrow Br-Br -> Br */}
          <path d="M2,45 Q18,48 12,60" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#ea-arr)" />
        </g>

        <line x1="126" y1="54" x2="162" y2="54" className="stroke-current opacity-60" strokeWidth="1.5" markerEnd="url(#ea-step)" />

        {/* Step 2: Carbocation intermediate */}
        <g transform="translate(232,46)">
          <text x="-28" y="4" textAnchor="middle" className="fill-current text-[10px] font-semibold">H₂C(Br)</text>
          <line x1="-2" y1="0" x2="16" y2="0" className="stroke-current" strokeWidth="1.6" />
          <text x="30" y="4" textAnchor="middle" className="fill-current text-[10px] font-semibold">CH₂<tspan dy="-5" fontSize="8" className="fill-[#DC2626] dark:fill-[#FF6961]">+</tspan></text>
          <text x="30" y="54" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">:Br⁻</text>
          {/* Curly arrow :Br- -> C+ */}
          <path d="M24,42 Q6,26 22,10" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#ea-arr)" />
          <text x="0" y="76" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[8px]">carbocation intermediate</text>
        </g>

        <line x1="296" y1="54" x2="330" y2="54" className="stroke-current opacity-60" strokeWidth="1.5" markerEnd="url(#ea-step)" />

        {/* Product */}
        <g transform="translate(394,46)">
          <text x="0" y="4" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">CH₂Br–CH₂Br</text>
          <text x="0" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[8.5px]">1,2-dibromoethane</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function Sn1Sn2Diagram() {
  return (
    <DiagramFrame
      title="Nucleophilic Substitution: Sₙ2 (1°) vs Sₙ1 (3°) Mechanisms (15.1 & p. 79)"
      caption="Sₙ2 is concerted (one step via transition state; primary R–X). Sₙ1 is two steps via a planar carbocation stabilised by the positive inductive effect of 3 alkyl groups (tertiary R–X). Secondary R–X reacts by both."
    >
      <svg viewBox="0 0 460 198" className="w-full h-auto" role="img" aria-label="SN2 one-step mechanism and SN1 two-step carbocation mechanism">
        <defs>
          <marker id="sn-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="sn-step" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current" />
          </marker>
        </defs>

        {/* SN2 row */}
        <text x="14" y="18" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">Sₙ2 (primary, 1-step)</text>
        {/* Lone pair + OH- */}
        <text x="14" y="57" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">HO<tspan dy="-4" fontSize="7">−</tspan></text>
        <circle cx="34" cy="51.5" r="1.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="34" cy="55.5" r="1.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />

        {/* C (CH3CH2, H, H) — Br */}
        <text x="84" y="34" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">(CH₃CH₂, H, H)</text>
        <line x1="84" y1="38" x2="84" y2="45" className="stroke-current opacity-45" strokeWidth="1.2" />
        <text x="84" y="57" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">C<tspan dy="-4.5" fontSize="6.8" className="fill-[#0071E3] dark:fill-[#0A84FF]">δ+</tspan></text>
        <line x1="96" y1="53" x2="122" y2="53" className="stroke-current" strokeWidth="1.6" />
        <text x="135" y="57" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">Br<tspan dy="-4.5" fontSize="6.8" className="fill-[#DC2626] dark:fill-[#FF6961]">δ−</tspan></text>

        {/* Curly arrow 1: lone pair on O -> Cδ+ (cleanly underneath) */}
        <path d="M38,57 Q56,76 78,61" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.45" markerEnd="url(#sn-arr)" />
        {/* Curly arrow 2: midpoint of C–Br bond -> Brδ− (cleanly above) */}
        <path d="M109,52 Q119,34 130,44" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.45" markerEnd="url(#sn-arr)" />

        {/* Reaction arrow 1 */}
        <line x1="158" y1="53" x2="184" y2="53" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#sn-step)" />

        {/* Transition state */}
        <text x="248" y="57" textAnchor="middle" className="fill-current text-[9.5px] font-mono">[HO···C···Br]⁻</text>
        <text x="248" y="72" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">transition state</text>

        {/* Reaction arrow 2 */}
        <line x1="308" y1="53" x2="334" y2="53" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#sn-step)" />

        {/* Product */}
        <text x="394" y="57" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">RCH₂OH + Br⁻</text>

        <line x1="14" y1="92" x2="446" y2="92" className="stroke-current opacity-15" strokeDasharray="3 3" />

        {/* SN1 row */}
        <text x="14" y="112" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[10px] font-bold">Sₙ1 (tertiary, 2-step)</text>

        {/* (CH3)3C — Br */}
        <text x="48" y="150" textAnchor="end" className="fill-current text-[10px] font-semibold">(CH₃)₃</text>
        <text x="58" y="150" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">C<tspan dy="-4.5" fontSize="6.8" className="fill-[#0071E3] dark:fill-[#0A84FF]">δ+</tspan></text>
        <line x1="70" y1="146" x2="96" y2="146" className="stroke-current" strokeWidth="1.6" />
        <text x="109" y="150" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">Br<tspan dy="-4.5" fontSize="6.8" className="fill-[#DC2626] dark:fill-[#FF6961]">δ−</tspan></text>

        {/* Curly arrow 1: midpoint of C–Br bond -> Brδ− */}
        <path d="M83,145 Q93,127 104,137" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.45" markerEnd="url(#sn-arr)" />

        {/* Slow step reaction arrow */}
        <line x1="130" y1="146" x2="162" y2="146" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#sn-step)" />
        <text x="146" y="139" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">slow</text>
        <text x="146" y="160" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">− Br⁻</text>

        {/* Carbocation intermediate */}
        <text x="206" y="150" textAnchor="middle" className="fill-current text-[10px] font-semibold">(CH₃)₃C<tspan dy="-4.5" fontSize="8" className="fill-[#DC2626] dark:fill-[#FF6961]">+</tspan></text>
        <text x="206" y="128" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">planar carbocation</text>

        {/* :OH- attacking C+ cleanly from below-right */}
        <circle cx="256" cy="176" r="1.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="260" cy="176" r="1.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="264" y="180" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">OH⁻</text>
        <path d="M254,175 Q228,176 221,156" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.45" markerEnd="url(#sn-arr)" />

        {/* Fast step reaction arrow */}
        <line x1="256" y1="146" x2="296" y2="146" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#sn-step)" />
        <text x="276" y="139" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">fast</text>

        {/* Product */}
        <text x="374" y="150" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">(CH₃)₃C–OH + Br⁻</text>
      </svg>
    </DiagramFrame>
  );
}

function NucleophilicAdditionDiagram() {
  return (
    <DiagramFrame
      title="Nucleophilic Addition Mechanism: Carbonyl + HCN (KCN catalyst, 17.1)"
      caption="Curly arrow starts from the lone pair on the CARBON of :CN⁻ (never N) to Cδ⁺; second arrow moves π pair of C=O to Oδ⁻; alkoxide O⁻ captures H⁺ from HCN, regenerating :CN⁻."
    >
      <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label="Nucleophilic addition mechanism of HCN with a carbonyl compound">
        <defs>
          <marker id="na-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="na-step" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current" />
          </marker>
        </defs>
        {/* Step 1 */}
        <g transform="translate(62,54)">
          <text x="-20" y="10" className="fill-current text-[9px]">R</text>
          <text x="-18" y="-12" className="fill-current text-[9px]">H/R′</text>
          <line x1="-10" y1="6" x2="0" y2="0" className="stroke-current" strokeWidth="1.2" />
          <line x1="-10" y1="-8" x2="0" y2="-2" className="stroke-current" strokeWidth="1.2" />
          <text x="6" y="3" textAnchor="middle" className="fill-current text-[10px] font-semibold">C<tspan dy="-5" fontSize="7" className="fill-[#0071E3] dark:fill-[#0A84FF]">δ+</tspan></text>
          <line x1="5" y1="-8" x2="5" y2="-24" className="stroke-current" strokeWidth="1.4" />
          <line x1="9" y1="-8" x2="9" y2="-24" className="stroke-current" strokeWidth="1.4" />
          <text x="7" y="-29" textAnchor="middle" className="fill-current text-[10px] font-semibold">O<tspan dy="-5" fontSize="7" className="fill-[#DC2626] dark:fill-[#FF6961]">δ−</tspan></text>
          <text x="12" y="42" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">:CN⁻</text>
          <path d="M6,30 Q-10,18 2,9" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd="url(#na-arr)" />
          <path d="M12,-14 Q28,-18 18,-31" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd="url(#na-arr)" />
        </g>

        <line x1="118" y1="54" x2="150" y2="54" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#na-step)" />

        {/* Intermediate */}
        <g transform="translate(220,54)">
          <text x="0" y="3" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">R(H/R′)C–CN</text>
          <line x1="2" y1="-8" x2="2" y2="-24" className="stroke-current" strokeWidth="1.4" />
          <text x="4" y="-30" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">:O⁻</text>
          <text x="42" y="-28" className="fill-current text-[9.5px] font-semibold">H—CN</text>
          <path d="M14,-36 Q28,-48 42,-36" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" markerEnd="url(#na-arr)" />
          <path d="M52,-25 Q60,-18 66,-24" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" markerEnd="url(#na-arr)" />
          <text x="8" y="28" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[7.5px]">alkoxide intermediate</text>
        </g>

        <line x1="306" y1="54" x2="334" y2="54" className="stroke-current opacity-55" strokeWidth="1.4" markerEnd="url(#na-step)" />

        {/* Product */}
        <g transform="translate(396,54)">
          <text x="0" y="2" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">RCH(OH)CN</text>
          <text x="0" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[8px]">hydroxynitrile + CN⁻</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function OrganicSynthesisMapDiagram() {
  return (
    <DiagramFrame
      title="AS Level Organic Synthesis Interconversion Map (Topics 14–21)"
      caption="AS pathways only (zero A2 arenes/acyl chlorides/amides). State both reagent AND condition on every arrow in exams (e.g., aqueous vs ethanolic, distillation vs reflux)."
    >
      <svg viewBox="0 0 460 218" className="w-full h-auto min-w-[340px]" role="img" aria-label="AS Level organic functional group synthesis flowchart">
        <defs>
          <marker id="os-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>
        {/* Boxes */}
        {[
          { x: 14, y: 18, w: 80, h: 28, t: 'Alkane' },
          { x: 14, y: 92, w: 80, h: 28, t: 'Alkene' },
          { x: 140, y: 18, w: 102, h: 28, t: 'Halogenoalkane' },
          { x: 140, y: 92, w: 102, h: 28, t: 'Alcohol' },
          { x: 14, y: 168, w: 94, h: 28, t: 'Poly(alkene)' },
          { x: 288, y: 18, w: 72, h: 28, t: '1° Amine' },
          { x: 378, y: 18, w: 68, h: 28, t: 'Nitrile' },
          { x: 288, y: 92, w: 82, h: 28, t: 'Aldehyde / Ket.' },
          { x: 288, y: 168, w: 84, h: 28, t: 'Carboxylic Acid' },
          { x: 392, y: 168, w: 56, h: 28, t: 'Ester' },
        ].map((b) => (
          <g key={b.t}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="7" className="fill-white dark:fill-zinc-900 stroke-[#0071E3]/60 dark:stroke-[#0A84FF]/70" strokeWidth="1.3" />
            <text x={b.x + b.w / 2} y={b.y + 17.5} textAnchor="middle" className="fill-current text-[8.8px] font-semibold">{b.t}</text>
          </g>
        ))}

        {/* Arrows */}
        {/* Alkane <-> Halogenoalkane */}
        <line x1="94" y1="32" x2="138" y2="32" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="116" y="26" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.8px]">X₂, UV</text>
        {/* Alkene -> Alkane */}
        <line x1="54" y1="92" x2="54" y2="48" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="58" y="72" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.5px]">H₂/Ni</text>
        {/* Alkene -> Poly */}
        <line x1="54" y1="120" x2="54" y2="166" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="58" y="146" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.5px]">addition</text>
        {/* Alkene <-> Halogenoalkane */}
        <line x1="88" y1="92" x2="146" y2="48" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="110" y="64" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.3px]">HX / X₂</text>
        {/* Alkene <-> Alcohol */}
        <line x1="94" y1="102" x2="138" y2="102" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="116" y="98" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">H₂O(g)/H₃PO₄</text>
        <line x1="138" y1="112" x2="96" y2="112" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="116" y="122" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">Al₂O₃ / H₂SO₄</text>
        {/* Halogenoalkane <-> Alcohol */}
        <line x1="184" y1="46" x2="184" y2="90" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="180" y="71" textAnchor="end" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">NaOH(aq)</text>
        <line x1="196" y1="92" x2="196" y2="48" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="200" y="71" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">SOCl₂/PCl₅/HX</text>
        {/* R-X -> Amine / Nitrile */}
        <line x1="242" y1="32" x2="286" y2="32" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="264" y="26" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">NH₃/EtOH</text>
        <path d="M242,22 Q310,4 378,22" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.1" markerEnd="url(#os-arr)" />
        <text x="312" y="10" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">KCN/EtOH (+1 C)</text>
        {/* Alcohol <-> Carbonyl */}
        <line x1="242" y1="102" x2="286" y2="102" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="264" y="96" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6px]">[O] distil</text>
        <line x1="288" y1="112" x2="244" y2="112" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="264" y="122" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6px]">NaBH₄</text>
        {/* Carbonyl -> Carboxylic acid */}
        <line x1="329" y1="120" x2="329" y2="166" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="334" y="146" className="fill-[#6E6E73] dark:text-[#98989D] text-[6.2px]">[O] reflux</text>
        {/* Alcohol -> Carboxylic acid */}
        <path d="M210,120 Q232,162 286,178" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.1" markerEnd="url(#os-arr)" />
        <text x="234" y="164" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6px]">K₂Cr₂O₇/H⁺ reflux</text>
        {/* Nitrile -> Carboxylic acid */}
        <path d="M412,46 Q414,124 374,174" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.1" markerEnd="url(#os-arr)" />
        <text x="415" y="114" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[6px]">H₂O/H⁺</text>
        {/* Carboxylic Acid <-> Ester */}
        <line x1="372" y1="182" x2="390" y2="182" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" markerEnd="url(#os-arr)" />
        <text x="382" y="162" textAnchor="middle" className="fill-[#6E6E73] dark:text-[#98989D] text-[5.9px]">ROH/H₂SO₄</text>
      </svg>
    </DiagramFrame>
  );
}

function IrMassSpecDiagram() {
  const bands = [
    { label: 'O–H (hydroxy)', from: 3200, to: 3600, y: 24, cls: 'fill-[#0071E3]/65 dark:fill-[#0A84FF]/70' },
    { label: 'N–H (amine)', from: 3300, to: 3500, y: 40, cls: 'fill-[#7C3AED]/65 dark:fill-[#BF5AF2]/70' },
    { label: 'O–H (carboxyl)', from: 2500, to: 3000, y: 56, cls: 'fill-[#0071E3]/45 dark:fill-[#0A84FF]/50' },
    { label: 'C–H (alkane)', from: 2850, to: 2950, y: 72, cls: 'fill-[#6E6E73]/55 dark:fill-[#A1A1A6]/60' },
    { label: 'C≡N (nitrile)', from: 2200, to: 2250, y: 88, cls: 'fill-[#248A3D]/70 dark:fill-[#30D158]/70' },
    { label: 'C=O (carb./ester)', from: 1670, to: 1750, y: 104, cls: 'fill-[#DC2626]/70 dark:fill-[#FF6961]/75' },
    { label: 'C=C (alkene)', from: 1500, to: 1680, y: 120, cls: 'fill-[#D97706]/70 dark:fill-[#FF9F0A]/75' },
    { label: 'C–O (OH/ester)', from: 1040, to: 1300, y: 136, cls: 'fill-[#0891B2]/65 dark:fill-[#22D3EE]/70' },
  ];
  const xFor = (wn: number) => 114 + ((4000 - wn) / 3000) * 320;

  return (
    <DiagramFrame
      title="AS IR Absorption Bands (p. 90) & Mass Spec [M+2]⁺ Halogen Ratios"
      caption="IR bands cover AS functional groups only. Mass spec: n(C) = (100 × [M+1]⁺) / (1.1 × [M]⁺). Cl gives 3:1 M⁺ : [M+2]⁺ (³⁵Cl:³⁷Cl); Br gives 1:1 (⁷⁹Br:⁸¹Br)."
    >
      <div className="space-y-3">
        <svg viewBox="0 0 460 166" className="w-full h-auto" role="img" aria-label="Characteristic infrared absorption wavenumber ranges for AS Chemistry bonds">
          <line x1="114" y1="150" x2="434" y2="150" className="stroke-current opacity-50" strokeWidth="1.2" />
          {[4000, 3500, 3000, 2500, 2000, 1500, 1000].map((wn) => (
            <g key={wn}>
              <line x1={xFor(wn)} y1="18" x2={xFor(wn)} y2="150" className="stroke-current opacity-10" strokeDasharray="2 2" />
              <text x={xFor(wn)} y="162" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px] font-mono">{wn}</text>
            </g>
          ))}
          <text x="274" y="13" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px] font-semibold">Wavenumber / cm⁻¹ (AS bonds only)</text>
          {bands.map((b) => {
            const x1 = xFor(b.to);
            const w = Math.max(8, xFor(b.from) - x1);
            return (
              <g key={b.label}>
                <text x="108" y={b.y + 8} textAnchor="end" className="fill-current text-[8.2px] font-medium">{b.label}</text>
                <rect x={x1} y={b.y} width={w} height="10" rx="3" className={b.cls} />
              </g>
            );
          })}
        </svg>

        <svg viewBox="0 0 460 88" className="w-full h-auto" role="img" aria-label="Mass spectrometry M and M+2 peak height ratios for chlorine and bromine">
          {/* Chlorine 3:1 */}
          <g transform="translate(0,0)">
            <text x="115" y="13" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">1 Cl atom → 3 : 1 (³⁵Cl : ³⁷Cl)</text>
            <line x1="48" y1="68" x2="188" y2="68" className="stroke-current opacity-50" strokeWidth="1.2" />
            <rect x="86" y="24" width="16" height="44" rx="2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
            <rect x="130" y="53" width="16" height="15" rx="2" className="fill-[#0071E3]/60 dark:fill-[#0A84FF]/65" />
            <text x="94" y="81" textAnchor="middle" className="fill-current text-[8.5px] font-mono">M⁺</text>
            <text x="138" y="81" textAnchor="middle" className="fill-current text-[8.5px] font-mono">[M+2]⁺</text>
          </g>
          {/* Bromine 1:1 */}
          <g transform="translate(230,0)">
            <text x="115" y="13" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">1 Br atom → 1 : 1 (⁷⁹Br : ⁸¹Br)</text>
            <line x1="48" y1="68" x2="188" y2="68" className="stroke-current opacity-50" strokeWidth="1.2" />
            <rect x="86" y="30" width="16" height="38" rx="2" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
            <rect x="130" y="30" width="16" height="38" rx="2" className="fill-[#D97706]/65 dark:fill-[#FF9F0A]/70" />
            <text x="94" y="81" textAnchor="middle" className="fill-current text-[8.5px] font-mono">M⁺</text>
            <text x="138" y="81" textAnchor="middle" className="fill-current text-[8.5px] font-mono">[M+2]⁺</text>
          </g>
        </svg>
      </div>
    </DiagramFrame>
  );
}

function BornHaberCycleDiagram() {
  return (
    <DiagramFrame
      title="Born–Haber Cycle (Example: MgCl₂(s))"
      caption="By Hess's law: ΔH_f°(MgCl₂) = ΔH_at(Mg) + 1st IE + 2nd IE + 2ΔH_at(Cl) + 2ΔEA₁(Cl) + ΔH_latt°. Arrows up are endothermic (+); arrows down are exothermic (−)."
    >
      <svg viewBox="0 0 540 310" className="w-full h-auto" role="img" aria-label="Born-Haber energy cycle diagram for magnesium chloride">
        <defs>
          <marker id="bh-up" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="bh-down" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id="bh-blue" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Energy axis */}
        <line x1="28" y1="285" x2="28" y2="24" className="stroke-current/40" strokeWidth="1.3" markerEnd="url(#bh-blue)" />
        <text x="16" y="155" transform="rotate(-90 16 155)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Enthalpy, H / kJ mol⁻¹</text>

        {/* Horizontal energy levels */}
        {/* Bottom: MgCl2(s) */}
        <line x1="58" y1="274" x2="495" y2="274" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="276" y="292" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-semibold">MgCl₂(s)</text>

        {/* Elements: Mg(s) + Cl2(g) */}
        <line x1="58" y1="205" x2="245" y2="205" className="stroke-current/60" strokeWidth="1.8" />
        <text x="150" y="198" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Mg(s) + Cl₂(g)</text>

        {/* Atomisation Mg: Mg(g) + Cl2(g) */}
        <line x1="58" y1="162" x2="245" y2="162" className="stroke-current/50" strokeWidth="1.4" strokeDasharray="4,3" />
        <text x="150" y="155" textAnchor="middle" className="fill-current text-[9px]">Mg(g) + Cl₂(g)</text>

        {/* Atomisation Cl: Mg(g) + 2Cl(g) */}
        <line x1="58" y1="114" x2="245" y2="114" className="stroke-current/50" strokeWidth="1.4" strokeDasharray="4,3" />
        <text x="150" y="107" textAnchor="middle" className="fill-current text-[9px]">Mg(g) + 2Cl(g)</text>

        {/* Top: Mg2+(g) + 2e- + 2Cl(g) */}
        <line x1="58" y1="36" x2="495" y2="36" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
        <text x="276" y="26" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[10px] font-semibold">Mg²⁺(g) + 2e⁻ + 2Cl(g)</text>

        {/* After 2x EA1: Mg2+(g) + 2Cl-(g) */}
        <line x1="290" y1="106" x2="495" y2="106" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
        <text x="390" y="99" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Mg²⁺(g) + 2Cl⁻(g)</text>

        {/* Left arrows going UP */}
        {/* ΔH_at(Mg) */}
        <line x1="72" y1="205" x2="72" y2="165" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#bh-up)" />
        <text x="80" y="187" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">+ΔH_at(Mg)</text>

        {/* 2 × ΔH_at(Cl) */}
        <line x1="72" y1="162" x2="72" y2="117" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#bh-up)" />
        <text x="80" y="142" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">+2ΔH_at(Cl)</text>

        {/* 1st IE + 2nd IE */}
        <line x1="72" y1="114" x2="72" y2="39" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#bh-up)" />
        <text x="80" y="74" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">+1st IE(Mg)</text>
        <text x="80" y="86" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">+2nd IE(Mg)</text>

        {/* ΔH_f° going DOWN from elements to solid */}
        <line x1="150" y1="205" x2="150" y2="270" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd="url(#bh-blue)" />
        <text x="159" y="241" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">ΔH_f°(MgCl₂)</text>
        <text x="159" y="253" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">(exothermic)</text>

        {/* Right arrows going DOWN */}
        {/* 2 × EA1(Cl) */}
        <line x1="400" y1="36" x2="400" y2="102" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" markerEnd="url(#bh-down)" />
        <text x="410" y="67" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-semibold">2 × EA₁(Cl)</text>
        <text x="410" y="79" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">(exothermic)</text>

        {/* ΔH_latt° */}
        <line x1="400" y1="106" x2="400" y2="270" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd="url(#bh-down)" />
        <text x="410" y="185" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">ΔH_latt°</text>
        <text x="410" y="198" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">gas ions → solid</text>
      </svg>
    </DiagramFrame>
  );
}

function SolutionHydrationCycleDiagram() {
  return (
    <DiagramFrame
      title="Enthalpy of Solution, Lattice Energy & Hydration Cycle"
      caption="ΔH_sol° = −ΔH_latt° + ΣΔH_hyd°(cations + anions). For ionic solids, lattice energy is defined as gas ions → solid lattice (exothermic)."
    >
      <svg viewBox="0 0 500 205" className="w-full h-auto" role="img" aria-label="Energy cycle linking enthalpy of solution, lattice energy and enthalpy of hydration">
        <defs>
          <marker id="sh-blue" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="sh-green" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id="sh-purple" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#7C3AED] dark:fill-[#BF5AF2]" />
          </marker>
        </defs>

        {/* Top-left box: MX(s) */}
        <rect x="26" y="34" width="150" height="46" rx="10" className="fill-[#0071E3]/10 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" />
        <text x="101" y="55" textAnchor="middle" className="fill-current text-[11px] font-semibold">MX₂(s) + aq</text>
        <text x="101" y="70" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">solid ionic lattice</text>

        {/* Top-right box: aqueous ions */}
        <rect x="320" y="34" width="156" height="46" rx="10" className="fill-[#248A3D]/10 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
        <text x="398" y="55" textAnchor="middle" className="fill-current text-[11px] font-semibold">M²⁺(aq) + 2X⁻(aq)</text>
        <text x="398" y="70" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">hydrated ions</text>

        {/* Bottom box: gaseous ions */}
        <rect x="172" y="138" width="156" height="46" rx="10" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.5" />
        <text x="250" y="159" textAnchor="middle" className="fill-current text-[11px] font-semibold">M²⁺(g) + 2X⁻(g)</text>
        <text x="250" y="174" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">separated gaseous ions</text>

        {/* Arrow MX(s) -> aqueous ions (ΔH_sol°) */}
        <line x1="180" y1="57" x2="314" y2="57" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd="url(#sh-blue)" />
        <text x="247" y="47" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-semibold">ΔH_sol°</text>
        <text x="247" y="72" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">(can be + or −)</text>

        {/* Arrow gaseous ions -> MX(s) (ΔH_latt°) */}
        <line x1="205" y1="136" x2="122" y2="84" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" markerEnd="url(#sh-purple)" />
        <text x="122" y="120" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-semibold">ΔH_latt°</text>
        <text x="122" y="132" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">(exothermic)</text>

        {/* Arrow gaseous ions -> aqueous ions (ΣΔH_hyd°) */}
        <line x1="295" y1="136" x2="378" y2="84" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd="url(#sh-green)" />
        <text x="380" y="120" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">ΣΔH_hyd°</text>
        <text x="380" y="132" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">M²⁺ + 2 × X⁻ (−)</text>
      </svg>
    </DiagramFrame>
  );
}

function ElectrochemicalCellDiagram() {
  return (
    <DiagramFrame
      title="Standard Electrochemical Cell (Zn | Zn²⁺ ‖ Cu²⁺ | Cu)"
      caption="Electrons flow in the external wire from the more negative E° electrode (Zn, −0.76 V, oxidised) to the more positive E° electrode (Cu, +0.34 V, reduced). E°_cell = +0.34 − (−0.76) = +1.10 V."
    >
      <svg viewBox="0 0 520 245" className="w-full h-auto" role="img" aria-label="Galvanic cell diagram showing zinc and copper half-cells with voltmeter and salt bridge">
        <defs>
          <marker id="ec-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Voltmeter */}
        <circle cx="260" cy="36" r="20" className="fill-white dark:fill-zinc-900 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="260" y="34" textAnchor="middle" className="fill-current text-[11px] font-bold">V</text>
        <text x="260" y="46" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-semibold">1.10 V</text>

        {/* External wires */}
        <polyline points="118,125 118,36 240,36" fill="none" className="stroke-current/70" strokeWidth="2" />
        <polyline points="280,36 402,36 402,125" fill="none" className="stroke-current/70" strokeWidth="2" />

        {/* Electron flow arrow */}
        <line x1="152" y1="26" x2="210" y2="26" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#ec-arrow)" />
        <text x="181" y="19" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">e⁻ flow</text>

        <line x1="310" y1="26" x2="368" y2="26" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#ec-arrow)" />
        <text x="339" y="19" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">e⁻ flow</text>

        {/* Left beaker: Zn / Zn2+ */}
        <rect x="64" y="116" width="136" height="94" rx="4" className="fill-[#0071E3]/10 stroke-current/60" strokeWidth="1.5" />
        <rect x="64" y="102" width="136" height="16" fill="none" className="stroke-current/30" strokeWidth="1" />
        <line x1="64" y1="102" x2="64" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        <line x1="200" y1="102" x2="200" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        <line x1="64" y1="210" x2="200" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        {/* Zn electrode */}
        <rect x="106" y="92" width="24" height="90" rx="2" className="fill-[#6E6E73]/40 stroke-current/80" strokeWidth="1.3" />
        <text x="118" y="142" textAnchor="middle" className="fill-current text-[9.5px] font-bold">Zn</text>
        <text x="86" y="96" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">(−)</text>
        <text x="132" y="199" textAnchor="middle" className="fill-current text-[8.5px]">1.00 mol dm⁻³ Zn²⁺(aq)</text>
        <text x="132" y="226" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">Oxidation: Zn → Zn²⁺ + 2e⁻</text>
        <text x="132" y="238" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">E° = −0.76 V</text>

        {/* Right beaker: Cu / Cu2+ */}
        <rect x="320" y="116" width="136" height="94" rx="4" className="fill-[#0A84FF]/15 stroke-current/60" strokeWidth="1.5" />
        <line x1="320" y1="102" x2="320" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        <line x1="456" y1="102" x2="456" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        <line x1="320" y1="210" x2="456" y2="210" className="stroke-current/70" strokeWidth="1.8" />
        {/* Cu electrode */}
        <rect x="390" y="92" width="24" height="90" rx="2" className="fill-[#D97706]/45 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.3" />
        <text x="402" y="142" textAnchor="middle" className="fill-current text-[9.5px] font-bold">Cu</text>
        <text x="432" y="96" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">(+)</text>
        <text x="388" y="199" textAnchor="middle" className="fill-current text-[8.5px]">1.00 mol dm⁻³ Cu²⁺(aq)</text>
        <text x="388" y="226" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-semibold">Reduction: Cu²⁺ + 2e⁻ → Cu</text>
        <text x="388" y="238" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">E° = +0.34 V</text>

        {/* Salt bridge */}
        <path d="M170,152 L170,96 Q170,84 182,84 L338,84 Q350,84 350,96 L350,152" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="10" strokeLinecap="round" opacity="0.22" />
        <path d="M170,152 L170,96 Q170,84 182,84 L338,84 Q350,84 350,96 L350,152" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
        <text x="260" y="76" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.5px] font-semibold">Salt bridge (KNO₃(aq) / filter paper)</text>
        <text x="260" y="100" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">298 K, 101 kPa</text>
      </svg>
    </DiagramFrame>
  );
}

function KineticsOrderGraphsDiagram() {
  return (
    <DiagramFrame
      title="Concentration–Time & Rate–Concentration Graphs (Orders 0, 1, 2)"
      caption="Zero order: straight decreasing [A] vs t and flat rate. First order: constant half-life t₁/₂ and linear rate vs [A]. Second order: steeper curved [A] vs t and parabolic rate ∝ [A]²."
    >
      <svg viewBox="0 0 540 230" className="w-full h-auto" role="img" aria-label="Concentration versus time and rate versus concentration graphs for zero, first and second order reactions">
        {/* Top Row: [A] vs t */}
        {/* Panel 1: Zero order */}
        <g transform="translate(18, 14)">
          <text x="80" y="10" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Zero Order</text>
          <line x1="24" y1="90" x2="144" y2="90" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="90" x2="24" y2="20" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="26" x2="132" y2="90" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
          <text x="15" y="55" transform="rotate(-90 15 55)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
          <text x="84" y="102" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">time, t</text>
        </g>

        {/* Panel 2: First order */}
        <g transform="translate(190, 14)">
          <text x="80" y="10" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">First Order (const. t₁/₂)</text>
          <line x1="24" y1="90" x2="144" y2="90" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="90" x2="24" y2="20" className="stroke-current/60" strokeWidth="1.2" />
          <path d="M24,26 C42,58 72,78 140,87" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
          {/* Half-life guides */}
          <line x1="24" y1="58" x2="48" y2="58" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" strokeDasharray="3,2" />
          <line x1="48" y1="58" x2="48" y2="90" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" strokeDasharray="3,2" />
          <line x1="24" y1="74" x2="72" y2="74" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" strokeDasharray="3,2" />
          <line x1="72" y1="74" x2="72" y2="90" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" strokeDasharray="3,2" />
          <text x="36" y="86" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[7px] font-semibold">t₁/₂</text>
          <text x="60" y="86" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[7px] font-semibold">t₁/₂</text>
          <text x="15" y="55" transform="rotate(-90 15 55)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
          <text x="84" y="102" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">time, t</text>
        </g>

        {/* Panel 3: Second order */}
        <g transform="translate(362, 14)">
          <text x="80" y="10" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Second Order</text>
          <line x1="24" y1="90" x2="144" y2="90" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="90" x2="24" y2="20" className="stroke-current/60" strokeWidth="1.2" />
          <path d="M24,26 C31,66 56,82 140,88" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
          <text x="15" y="55" transform="rotate(-90 15 55)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
          <text x="84" y="102" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">time, t (t₁/₂ doubles)</text>
        </g>

        {/* Bottom Row: Rate vs [A] */}
        <g transform="translate(18, 128)">
          <line x1="24" y1="74" x2="144" y2="74" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="74" x2="24" y2="10" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="36" x2="136" y2="36" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
          <text x="80" y="29" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-mono">rate = k</text>
          <text x="15" y="42" transform="rotate(-90 15 42)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">rate</text>
          <text x="84" y="88" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
        </g>

        <g transform="translate(190, 128)">
          <line x1="24" y1="74" x2="144" y2="74" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="74" x2="24" y2="10" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="74" x2="136" y2="18" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
          <text x="82" y="24" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-mono">rate = k[A]</text>
          <text x="15" y="42" transform="rotate(-90 15 42)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">rate</text>
          <text x="84" y="88" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
        </g>

        <g transform="translate(362, 128)">
          <line x1="24" y1="74" x2="144" y2="74" className="stroke-current/60" strokeWidth="1.2" />
          <line x1="24" y1="74" x2="24" y2="10" className="stroke-current/60" strokeWidth="1.2" />
          <path d="M24,74 Q82,70 136,14" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
          <text x="72" y="24" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.5px] font-mono">rate = k[A]²</text>
          <text x="15" y="42" transform="rotate(-90 15 42)" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">rate</text>
          <text x="84" y="88" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">[A]</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function DOrbitalShapesDiagram() {
  return (
    <DiagramFrame
      title="Shapes of the 3d_xy and 3d_z² Atomic Orbitals"
      caption="3d_xy has four lobes lying between the x- and y-axes (in the xy-plane). 3d_z² has two lobes along the z-axis plus a doughnut-shaped torus ring in the xy-plane."
    >
      <svg viewBox="0 0 460 195" className="w-full h-auto" role="img" aria-label="Shapes of 3dxy and 3dz2 orbitals">
        {/* 3d_xy */}
        <g transform="translate(115, 96)">
          <line x1="-80" y1="0" x2="80" y2="0" className="stroke-current/45" strokeWidth="1.1" />
          <line x1="0" y1="-72" x2="0" y2="72" className="stroke-current/45" strokeWidth="1.1" />
          <text x="86" y="4" className="fill-[#6E6E73] dark:fill-[#98989D] text-[10px] font-semibold">x</text>
          <text x="0" y="-77" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[10px] font-semibold">y</text>

          {/* 4 lobes rotated 45 deg */}
          <ellipse cx="30" cy="-30" rx="28" ry="12" transform="rotate(-45 30 -30)" className="fill-[#0071E3]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          <ellipse cx="-30" cy="30" rx="28" ry="12" transform="rotate(-45 -30 30)" className="fill-[#0071E3]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          <ellipse cx="-30" cy="-30" rx="28" ry="12" transform="rotate(45 -30 -30)" className="fill-[#7C3AED]/20 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          <ellipse cx="30" cy="30" rx="28" ry="12" transform="rotate(45 30 30)" className="fill-[#7C3AED]/20 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="2.8" className="fill-current" />
          <text x="0" y="88" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">3d_xy orbital</text>
        </g>

        {/* 3d_z² */}
        <g transform="translate(345, 96)">
          <line x1="-80" y1="0" x2="80" y2="0" className="stroke-current/45" strokeWidth="1.1" />
          <line x1="0" y1="-72" x2="0" y2="72" className="stroke-current/45" strokeWidth="1.1" />
          <text x="86" y="4" className="fill-[#6E6E73] dark:fill-[#98989D] text-[10px] font-semibold">x / y</text>
          <text x="0" y="-77" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[10px] font-semibold">z</text>

          {/* Torus ring */}
          <ellipse cx="0" cy="0" rx="44" ry="13" className="fill-[#7C3AED]/25 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
          {/* Inner hole hint */}
          <ellipse cx="0" cy="0" rx="18" ry="5" className="fill-[#FAFAFC] dark:fill-zinc-950 stroke-[#7C3AED]/50 dark:stroke-[#BF5AF2]/60" strokeWidth="1" />
          {/* Two vertical lobes along z */}
          <ellipse cx="0" cy="-36" rx="14" ry="30" className="fill-[#0071E3]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          <ellipse cx="0" cy="36" rx="14" ry="30" className="fill-[#0071E3]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="2.8" className="fill-current" />
          <text x="0" y="88" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">3d_z² orbital (ring in xy-plane)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function DOrbitalSplittingDiagram() {
  return (
    <DiagramFrame
      title="Crystal Field Splitting of Degenerate 3d Orbitals (ΔE)"
      caption="Ligand lone pairs repel d electrons unevenly. Octahedral: 2 higher / 3 lower. Tetrahedral: 3 higher / 2 lower. Absorbed photon energy ΔE = hν determines the complementary colour observed."
    >
      <svg viewBox="0 0 520 205" className="w-full h-auto" role="img" aria-label="Splitting of degenerate d orbitals in octahedral and tetrahedral transition metal complexes">
        <defs>
          <marker id="ds-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#D97706] dark:fill-[#FF9F0A]" />
          </marker>
        </defs>

        {/* Left: Octahedral */}
        <text x="130" y="20" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">Octahedral Complex (e.g. [Cu(H₂O)₆]²⁺)</text>
        {/* 5 degenerate */}
        <text x="64" y="86" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">5 degenerate</text>
        <text x="64" y="96" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">3d orbitals</text>
        <g className="stroke-current/70" strokeWidth="2">
          <line x1="22" y1="108" x2="36" y2="108" />
          <line x1="40" y1="108" x2="54" y2="108" />
          <line x1="58" y1="108" x2="72" y2="108" />
          <line x1="76" y1="108" x2="90" y2="108" />
          <line x1="94" y1="108" x2="108" y2="108" />
        </g>
        {/* Dashed connectors */}
        <line x1="112" y1="108" x2="146" y2="62" className="stroke-current/30" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="112" y1="108" x2="146" y2="146" className="stroke-current/30" strokeWidth="1" strokeDasharray="3,3" />
        {/* 2 higher */}
        <line x1="150" y1="62" x2="180" y2="62" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <line x1="190" y1="62" x2="220" y2="62" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <text x="185" y="51" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">2 higher (d_x²−y², d_z²)</text>
        {/* 3 lower */}
        <line x1="142" y1="146" x2="168" y2="146" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <line x1="175" y1="146" x2="201" y2="146" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <line x1="208" y1="146" x2="234" y2="146" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <text x="188" y="164" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">3 lower (d_xy, d_xz, d_yz)</text>
        {/* ΔE arrow */}
        <line x1="185" y1="141" x2="185" y2="67" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.6" markerEnd="url(#ds-arrow)" />
        <text x="193" y="107" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[9px] font-semibold">ΔE_oct = hν</text>

        {/* Divider */}
        <line x1="262" y1="24" x2="262" y2="185" className="stroke-current/15" strokeWidth="1.2" strokeDasharray="4,4" />

        {/* Right: Tetrahedral */}
        <text x="392" y="20" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">Tetrahedral Complex (e.g. [CoCl₄]²⁻)</text>
        <text x="326" y="86" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">5 degenerate</text>
        <text x="326" y="96" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">3d orbitals</text>
        <g className="stroke-current/70" strokeWidth="2">
          <line x1="284" y1="108" x2="298" y2="108" />
          <line x1="302" y1="108" x2="316" y2="108" />
          <line x1="320" y1="108" x2="334" y2="108" />
          <line x1="338" y1="108" x2="352" y2="108" />
          <line x1="356" y1="108" x2="370" y2="108" />
        </g>
        <line x1="374" y1="108" x2="404" y2="74" className="stroke-current/30" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="374" y1="108" x2="404" y2="138" className="stroke-current/30" strokeWidth="1" strokeDasharray="3,3" />
        {/* 3 higher */}
        <line x1="406" y1="74" x2="432" y2="74" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <line x1="439" y1="74" x2="465" y2="74" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <line x1="472" y1="74" x2="498" y2="74" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <text x="452" y="63" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">3 higher</text>
        {/* 2 lower */}
        <line x1="416" y1="138" x2="446" y2="138" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <line x1="456" y1="138" x2="486" y2="138" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <text x="451" y="156" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">2 lower</text>
        {/* ΔE arrow */}
        <line x1="451" y1="133" x2="451" y2="79" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.6" markerEnd="url(#ds-arrow)" />
        <text x="459" y="109" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[9px] font-semibold">ΔE_tet</text>
        <text x="260" y="190" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">Note: Different ligands alter ΔE → different frequency of light absorbed → different observed colour.</text>
      </svg>
    </DiagramFrame>
  );
}

function ComplexStereoisomersDiagram() {
  return (
    <DiagramFrame
      title="Stereoisomerism in Transition Element Complexes"
      caption="Square planar [Pt(NH₃)₂Cl₂] exhibits cis/trans isomerism (cis is polar; trans is non-polar). Octahedral [Ni(en)₃]²⁺ exhibits non-superimposable optical isomers (enantiomers)."
    >
      <svg viewBox="0 0 540 210" className="w-full h-auto" role="img" aria-label="Geometrical cis and trans isomers of Pt(NH3)2Cl2 and optical isomers of Ni(en)3 2+">
        {/* Left: cis-[Pt(NH3)2Cl2] */}
        <g transform="translate(76, 98)">
          <text x="0" y="-74" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">cis-[Pt(NH₃)₂Cl₂]</text>
          <text x="0" y="-62" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">(polar)</text>
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[11px] font-bold">Pt</text>
          <line x1="-12" y1="-10" x2="-34" y2="-30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="12" y1="-10" x2="34" y2="-30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="-12" y1="10" x2="-34" y2="30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="12" y1="10" x2="34" y2="30" className="stroke-current/70" strokeWidth="1.6" />
          <text x="-44" y="-34" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">NH₃</text>
          <text x="44" y="-34" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">NH₃</text>
          <text x="-44" y="40" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Cl</text>
          <text x="44" y="40" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Cl</text>
          <text x="0" y="64" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">90° between identical ligands</text>
        </g>

        {/* Middle-left: trans-[Pt(NH3)2Cl2] */}
        <g transform="translate(200, 98)">
          <text x="0" y="-74" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">trans-[Pt(NH₃)₂Cl₂]</text>
          <text x="0" y="-62" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">(non-polar)</text>
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[11px] font-bold">Pt</text>
          <line x1="-12" y1="-10" x2="-34" y2="-30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="12" y1="-10" x2="34" y2="-30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="-12" y1="10" x2="-34" y2="30" className="stroke-current/70" strokeWidth="1.6" />
          <line x1="12" y1="10" x2="34" y2="30" className="stroke-current/70" strokeWidth="1.6" />
          <text x="-44" y="-34" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">NH₃</text>
          <text x="44" y="-34" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Cl</text>
          <text x="-44" y="40" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Cl</text>
          <text x="44" y="40" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">NH₃</text>
          <text x="0" y="64" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">180° — dipoles cancel</text>
        </g>

        {/* Divider */}
        <line x1="274" y1="24" x2="274" y2="188" className="stroke-current/15" strokeWidth="1.2" strokeDasharray="4,4" />

        {/* Right: Optical isomers of [Ni(en)3]2+ */}
        <text x="406" y="28" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Optical Isomers of [Ni(en)₃]²⁺</text>

        {/* Mirror plane */}
        <line x1="406" y1="42" x2="406" y2="162" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.3" strokeDasharray="4,3" />
        <text x="406" y="176" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8px] font-semibold">mirror plane</text>

        {/* Enantiomer 1 */}
        <g transform="translate(342, 102)">
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[11px] font-bold">Ni</text>
          {/* Bonds */}
          <line x1="0" y1="-10" x2="0" y2="-40" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="0" y1="10" x2="0" y2="40" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="12" y1="-5" x2="34" y2="-18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="12" y1="5" x2="34" y2="18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="-12" y1="-5" x2="-34" y2="-18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="-12" y1="5" x2="-34" y2="18" className="stroke-current/70" strokeWidth="1.5" />
          {/* bidentate arcs */}
          <path d="M0,-40 Q-44,-44 -34,-18" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
          <path d="M34,-18 Q52,0 34,18" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
          <path d="M0,40 Q-44,44 -34,18" fill="none" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.8" />
          <text x="-38" y="-36" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-semibold">en</text>
          <text x="45" y="3" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-semibold">en</text>
          <text x="-38" y="42" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[8px] font-semibold">en</text>
          <text x="26" y="-42" className="fill-current text-[8.5px] font-semibold">2+</text>
        </g>

        {/* Enantiomer 2 (mirror image) */}
        <g transform="translate(470, 102)">
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[11px] font-bold">Ni</text>
          <line x1="0" y1="-10" x2="0" y2="-40" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="0" y1="10" x2="0" y2="40" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="12" y1="-5" x2="34" y2="-18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="12" y1="5" x2="34" y2="18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="-12" y1="-5" x2="-34" y2="-18" className="stroke-current/70" strokeWidth="1.5" />
          <line x1="-12" y1="5" x2="-34" y2="18" className="stroke-current/70" strokeWidth="1.5" />
          <path d="M0,-40 Q44,-44 34,-18" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
          <path d="M-34,-18 Q-52,0 -34,18" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
          <path d="M0,40 Q44,44 34,18" fill="none" className="stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.8" />
          <text x="30" y="-36" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-semibold">en</text>
          <text x="-53" y="3" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-semibold">en</text>
          <text x="30" y="42" className="fill-[#D97706] dark:fill-[#FF9F0A] text-[8px] font-semibold">en</text>
          <text x="26" y="-42" className="fill-current text-[8.5px] font-semibold">2+</text>
        </g>

        <text x="406" y="196" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">en = H₂NCH₂CH₂NH₂ (bidentate); non-superimposable mirror images</text>
      </svg>
    </DiagramFrame>
  );
}

function BenzeneElectrophilicSubDiagram() {
  return (
    <DiagramFrame
      title="Electrophilic Substitution Mechanism: Nitration of Benzene"
      caption="The partly delocalised horseshoe arc in the intermediate must NOT extend to the sp³ carbon bonded to H and NO₂. Losing H⁺ restores aromatic delocalisation (substitution preferred over addition)."
    >
      <svg viewBox="0 0 560 198" className="w-full h-auto" role="img" aria-label="Electrophilic substitution mechanism for nitration of benzene">
        <defs>
          <marker id="bs-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current" />
          </marker>
          <marker id="bs-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Step 0 header */}
        <text x="280" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[9px] font-semibold">Electrophile generation: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻ (25–60 °C)</text>

        {/* Stage 1: Benzene + NO2+ */}
        <g transform="translate(88, 102)">
          <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" className="stroke-current" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="18" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
          <text x="58" y="-12" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[11px] font-bold">NO₂⁺</text>
          {/* Curly arrow from delocalised circle to NO2+ */}
          <path d="M18,-6 Q38,-14 46,-14" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#bs-red)" />
          <text x="0" y="54" textAnchor="middle" className="fill-current text-[8.5px] font-medium">Benzene</text>
        </g>

        {/* Reaction arrow 1 */}
        <line x1="176" y1="102" x2="210" y2="102" className="stroke-current" strokeWidth="1.6" markerEnd="url(#bs-arr)" />
        <text x="193" y="92" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">slow</text>

        {/* Stage 2: Carbocation intermediate (horseshoe!) */}
        <g transform="translate(278, 102)">
          <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" className="stroke-current" strokeWidth="1.8" />
          {/* Open horseshoe leaving top-right vertex (sp3 carbon) open */}
          <path d="M16,9 A18,18 0 1,1 0,-18" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.8" />
          <text x="-3" y="4" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[13px] font-bold">+</text>
          {/* C-H and C-NO2 at top-right vertex (28, -16) */}
          <line x1="28" y1="-16" x2="54" y2="-30" className="stroke-current" strokeWidth="1.5" />
          <text x="64" y="-30" className="fill-current text-[10px] font-semibold">NO₂</text>
          <line x1="28" y1="-16" x2="52" y2="-4" className="stroke-current" strokeWidth="1.5" />
          <text x="58" y="0" className="fill-current text-[10px] font-semibold">H</text>
          {/* Curly arrow from C-H bond INTO the ring */}
          <path d="M40,-10 Q30,2 14,2" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#bs-red)" />
          <text x="10" y="54" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.5px] font-medium">Wheland intermediate</text>
          <text x="10" y="66" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">sp³ C outside arc</text>
        </g>

        {/* Reaction arrow 2 */}
        <line x1="364" y1="102" x2="398" y2="102" className="stroke-current" strokeWidth="1.6" markerEnd="url(#bs-arr)" />
        <text x="381" y="92" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">fast</text>

        {/* Stage 3: Nitrobenzene + H+ */}
        <g transform="translate(462, 102)">
          <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" className="stroke-current" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="18" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
          <line x1="28" y1="-16" x2="50" y2="-28" className="stroke-current" strokeWidth="1.5" />
          <text x="64" y="-27" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-semibold">NO₂</text>
          <text x="62" y="18" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">+ H⁺</text>
          <text x="8" y="54" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-medium">Nitrobenzene</text>
          <text x="8" y="66" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">(H⁺ + HSO₄⁻ → H₂SO₄)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function AcylChlorideAddElimDiagram() {
  return (
    <DiagramFrame
      title="Addition–Elimination Mechanism of Acyl Chlorides (r.t.)"
      caption="The carbonyl carbon is strongly δ+ (bonded to electronegative O and Cl). Step 1: nucleophilic addition breaks C=O. Step 2: elimination reforms C=O and expels Cl⁻, followed by loss of H⁺ to form HCl."
    >
      <svg viewBox="0 0 560 205" className="w-full h-auto" role="img" aria-label="Addition-elimination mechanism for acyl chloride with nucleophile">
        <defs>
          <marker id="ae-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current" />
          </marker>
          <marker id="ae-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Step 1: RCOCl + :OH2 */}
        <g transform="translate(86, 102)">
          <text x="-44" y="4" className="fill-current text-[11px] font-semibold">R</text>
          <line x1="-30" y1="0" x2="-10" y2="0" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[12px] font-bold">C</text>
          <text x="-13" y="-12" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">δ+</text>
          {/* C=O */}
          <line x1="-3" y1="-10" x2="-3" y2="-38" className="stroke-current" strokeWidth="1.5" />
          <line x1="3" y1="-10" x2="3" y2="-38" className="stroke-current" strokeWidth="1.5" />
          <text x="0" y="-44" textAnchor="middle" className="fill-current text-[11px] font-semibold">O</text>
          <text x="15" y="-44" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">δ−</text>
          {/* C-Cl */}
          <line x1="10" y1="4" x2="32" y2="18" className="stroke-current" strokeWidth="1.6" />
          <text x="42" y="25" textAnchor="middle" className="fill-current text-[11px] font-semibold">Cl</text>
          <text x="56" y="18" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">δ−</text>
          {/* Nucleophile */}
          <text x="-38" y="48" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-semibold">H₂O:</text>
          {/* Arrow Nu -> C */}
          <path d="M-20,40 Q-4,28 -2,12" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" markerEnd="url(#ae-red)" />
          {/* Arrow C=O -> O */}
          <path d="M4,-24 Q20,-28 10,-39" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd="url(#ae-red)" />
          <text x="0" y="76" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">1. Addition</text>
        </g>

        <line x1="158" y1="102" x2="188" y2="102" className="stroke-current" strokeWidth="1.6" markerEnd="url(#ae-arr)" />

        {/* Step 2: Tetrahedral intermediate */}
        <g transform="translate(278, 102)">
          <text x="-44" y="4" className="fill-current text-[11px] font-semibold">R</text>
          <line x1="-30" y1="0" x2="-10" y2="0" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[12px] font-bold">C</text>
          {/* C-O- */}
          <line x1="0" y1="-10" x2="0" y2="-36" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="-42" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[11px] font-bold">:O⁻</text>
          {/* C-Cl */}
          <line x1="10" y1="0" x2="36" y2="0" className="stroke-current" strokeWidth="1.6" />
          <text x="48" y="4" textAnchor="middle" className="fill-current text-[11px] font-semibold">Cl</text>
          {/* C-OH2+ */}
          <line x1="0" y1="10" x2="0" y2="36" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="49" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-semibold">⁺OH₂</text>
          {/* Arrow :O- -> C=O */}
          <path d="M-12,-42 Q-26,-24 -4,-18" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd="url(#ae-red)" />
          {/* Arrow C-Cl -> Cl */}
          <path d="M22,2 Q32,18 42,10" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd="url(#ae-red)" />
          <text x="0" y="76" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">2. Elimination (Cl⁻ leaves)</text>
        </g>

        <line x1="354" y1="102" x2="384" y2="102" className="stroke-current" strokeWidth="1.6" markerEnd="url(#ae-arr)" />

        {/* Step 3: Products */}
        <g transform="translate(468, 102)">
          <text x="-44" y="4" className="fill-current text-[11px] font-semibold">R</text>
          <line x1="-30" y1="0" x2="-10" y2="0" className="stroke-current" strokeWidth="1.6" />
          <text x="0" y="4" textAnchor="middle" className="fill-current text-[12px] font-bold">C</text>
          <line x1="-3" y1="-10" x2="-3" y2="-38" className="stroke-current" strokeWidth="1.5" />
          <line x1="3" y1="-10" x2="3" y2="-38" className="stroke-current" strokeWidth="1.5" />
          <text x="0" y="-44" textAnchor="middle" className="fill-current text-[11px] font-semibold">O</text>
          <line x1="10" y1="4" x2="32" y2="18" className="stroke-current" strokeWidth="1.6" />
          <text x="45" y="25" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[11px] font-semibold">OH</text>
          <text x="20" y="50" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-semibold">+ HCl(g)</text>
          <text x="0" y="76" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">(same for ROH, ArOH, NH₃, RNH₂)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function AminoAcidElectrophoresisDiagram() {
  return (
    <DiagramFrame
      title="Electrophoresis of Amino Acids at Different pH Values"
      caption="Movement depends on net charge relative to the isoelectric point (pI). At pH < pI the cation moves to the negative cathode (−); at pH = pI the zwitterion stays at the origin; at pH > pI the anion moves to the positive anode (+)."
    >
      <svg viewBox="0 0 520 198" className="w-full h-auto" role="img" aria-label="Electrophoresis gel strip showing amino acid migration at low, isoelectric and high pH">
        <defs>
          <marker id="el-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="el-blue" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Electrodes */}
        <rect x="24" y="34" width="38" height="120" rx="6" className="fill-[#DC2626]/15 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" />
        <text x="43" y="90" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[14px] font-bold">−</text>
        <text x="43" y="106" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[7.5px] font-semibold">cathode</text>

        <rect x="458" y="34" width="38" height="120" rx="6" className="fill-[#0071E3]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
        <text x="477" y="90" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[14px] font-bold">+</text>
        <text x="477" y="106" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.5px] font-semibold">anode</text>

        {/* Gel plate */}
        <rect x="68" y="34" width="384" height="120" rx="4" className="fill-current/[0.04] stroke-current/25" strokeWidth="1.2" />

        {/* Origin line */}
        <line x1="260" y1="34" x2="260" y2="154" className="stroke-current/45" strokeWidth="1.3" strokeDasharray="4,3" />
        <text x="260" y="24" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[9px] font-semibold">Origin (sample applied)</text>

        {/* Lane 1: pH < pI (cation -> cathode) */}
        <circle cx="132" cy="58" r="10" className="fill-[#DC2626]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" />
        <text x="132" y="61" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">+</text>
        <line x1="254" y1="58" x2="148" y2="58" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#el-red)" />
        <text x="200" y="51" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">pH &lt; pI : ⁺H₃N–CHR–COOH</text>

        {/* Lane 2: pH = pI (zwitterion stays at origin) */}
        <circle cx="260" cy="94" r="10" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
        <text x="260" y="97" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">±</text>
        <rect x="166" y="106" width="188" height="14" rx="3" className="fill-[#FAFAFC] dark:fill-zinc-950" />
        <text x="260" y="116" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-semibold">pH = pI (zwitterion): no net movement</text>

        {/* Lane 3: pH > pI (anion -> anode) */}
        <circle cx="388" cy="134" r="10" className="fill-[#0071E3]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
        <text x="388" y="137" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">−</text>
        <line x1="266" y1="134" x2="372" y2="134" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#el-blue)" />
        <text x="320" y="127" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">pH &gt; pI : H₂N–CHR–COO⁻</text>

        <text x="260" y="176" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8.5px]">Greater net charge or smaller mass (M_r) → migrates further in the same time.</text>
      </svg>
    </DiagramFrame>
  );
}

function A2OrganicSynthesisMapDiagram() {
  return (
    <DiagramFrame
      title="A2 Aromatic Organic Synthesis Map (9701 Topics 30–34)"
      caption="Key multi-step interconversions starting from benzene. Always pair every reagent with its required condition (catalyst, temperature, aqueous vs ethanolic, <10 °C vs warm)."
    >
      <svg viewBox="0 0 560 278" className="w-full h-auto" role="img" aria-label="A2 aromatic organic synthesis pathway map from benzene to nitrobenzene, phenylamine, diazonium salt, phenol, azo dye, chlorobenzene, benzoic acid and benzoyl chloride">
        <defs>
          <marker id="am-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Nodes */}
        {/* Benzene */}
        <rect x="20" y="114" width="96" height="40" rx="9" className="fill-[#0071E3]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.7" />
        <text x="68" y="138" textAnchor="middle" className="fill-current text-[10px] font-bold">Benzene</text>

        {/* Chlorobenzene (top left) */}
        <rect x="20" y="20" width="110" height="36" rx="8" className="fill-current/[0.04] stroke-current/35" strokeWidth="1.3" />
        <text x="75" y="42" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Chlorobenzene</text>

        {/* Cyclohexane (bottom left) */}
        <rect x="20" y="216" width="110" height="36" rx="8" className="fill-current/[0.04] stroke-current/35" strokeWidth="1.3" />
        <text x="75" y="238" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Cyclohexane</text>

        {/* Nitrobenzene */}
        <rect x="190" y="20" width="106" height="36" rx="8" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
        <text x="243" y="42" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Nitrobenzene</text>

        {/* Phenylamine */}
        <rect x="360" y="20" width="102" height="36" rx="8" className="fill-[#7C3AED]/10 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" />
        <text x="411" y="42" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Phenylamine</text>

        {/* Diazonium salt */}
        <rect x="348" y="114" width="126" height="40" rx="8" className="fill-[#D97706]/12 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1.4" />
        <text x="411" y="132" textAnchor="middle" className="fill-current text-[9px] font-semibold">Diazonium Salt</text>
        <text x="411" y="144" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px]">C₆H₅N₂⁺Cl⁻</text>

        {/* Phenol */}
        <rect x="210" y="116" width="84" height="36" rx="8" className="fill-[#248A3D]/12 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.4" />
        <text x="252" y="138" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Phenol</text>

        {/* Azo dye */}
        <rect x="444" y="216" width="98" height="36" rx="8" className="fill-[#DC2626]/12 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" />
        <text x="493" y="238" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Azo Dye (–N=N–)</text>

        {/* Methylbenzene */}
        <rect x="190" y="216" width="108" height="36" rx="8" className="fill-[#0071E3]/10 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
        <text x="244" y="238" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Methylbenzene</text>

        {/* Benzoic acid -> Acyl chloride */}
        <rect x="330" y="216" width="96" height="36" rx="8" className="fill-[#248A3D]/10 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.4" />
        <text x="378" y="238" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Benzoic acid</text>

        {/* Arrows & labels */}
        {/* Benzene -> Chlorobenzene */}
        <line x1="68" y1="112" x2="68" y2="60" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="64" y="88" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">Cl₂ / AlCl₃</text>

        {/* Benzene -> Cyclohexane */}
        <line x1="68" y1="156" x2="68" y2="212" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="64" y="187" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px]">H₂ / Pt, heat</text>

        {/* Benzene -> Nitrobenzene */}
        <line x1="116" y1="116" x2="188" y2="54" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="148" y="75" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">conc. HNO₃/H₂SO₄</text>
        <text x="148" y="84" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">25–60 °C</text>

        {/* Nitrobenzene -> Phenylamine */}
        <line x1="298" y1="38" x2="356" y2="38" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="327" y="24" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">Sn/conc. HCl, heat</text>
        <text x="327" y="33" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">then NaOH(aq)</text>

        {/* Phenylamine -> Diazonium */}
        <line x1="411" y1="58" x2="411" y2="110" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="417" y="82" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">NaNO₂/HCl</text>
        <text x="417" y="92" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">&lt; 10 °C</text>

        {/* Diazonium -> Phenol */}
        <line x1="346" y1="134" x2="298" y2="134" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="322" y="126" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">warm H₂O</text>

        {/* Diazonium -> Azo dye */}
        <line x1="436" y1="156" x2="478" y2="212" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="492" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">phenol in NaOH(aq)</text>
        <text x="492" y="191" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">&lt; 10 °C</text>

        {/* Benzene -> Methylbenzene */}
        <line x1="116" y1="152" x2="188" y2="214" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="160" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.2px]">CH₃Cl / AlCl₃</text>
        <text x="160" y="191" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7px]">heat</text>

        {/* Methylbenzene -> Benzoic acid */}
        <line x1="300" y1="234" x2="326" y2="234" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" markerEnd="url(#am-arr)" />
        <text x="313" y="203" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[6.8px]">hot alk. KMnO₄</text>
        <text x="313" y="211" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[6.8px]">then dil. acid</text>
      </svg>
    </DiagramFrame>
  );
}

function NmrChemicalShiftsDiagram() {
  return (
    <DiagramFrame
      title="Typical ¹H & ¹³C NMR Chemical Shift Ranges (δ / ppm, TMS = 0)"
      caption="Values strictly from the 2025–2027 9701 Data Section (PDF pp. 88–89). Note: O–H and N–H ¹H shifts vary with solvent/concentration and disappear upon D₂O shake."
    >
      <svg viewBox="0 0 560 250" className="w-full h-auto" role="img" aria-label="Reference scale charts for proton and carbon-13 NMR chemical shifts relative to TMS at 0 ppm">
        {/* TOP: 1H NMR (13 down to 0) */}
        <text x="20" y="18" className="fill-current text-[10px] font-bold">Proton (¹H) NMR — δ / ppm (scale 13 → 0)</text>
        {/* Axis */}
        <line x1="28" y1="108" x2="532" y2="108" className="stroke-current/70" strokeWidth="1.4" />
        {[13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((val) => {
          const x = 532 - (val / 13) * 504;
          return (
            <g key={`h-${val}`}>
              <line x1={x} y1="108" x2={x} y2="113" className="stroke-current/60" strokeWidth="1.1" />
              <text x={x} y="123" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px] font-mono">{val}</text>
            </g>
          );
        })}
        <text x="532" y="133" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[7.5px] font-semibold">TMS</text>

        {/* 1H Range bars */}
        {/* RCOOH 9.0–13.0 */}
        <rect x={532 - (13 / 13) * 504} y="28" width={(4 / 13) * 504} height="13" rx="3" className="fill-[#DC2626]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1" />
        <text x={532 - (11 / 13) * 504} y="37.5" textAnchor="middle" className="fill-current text-[8px] font-medium">RCOOH (9–13)</text>

        {/* HCOR 9.3–10.5 */}
        <rect x={532 - (10.5 / 13) * 504} y="46" width={(1.2 / 13) * 504} height="13" rx="3" className="fill-[#D97706]/30 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <text x={532 - (11.8 / 13) * 504} y="55.5" textAnchor="middle" className="fill-current text-[7.8px] font-medium">–CHO (9.3–10.5)</text>

        {/* H-Ar 6.0–9.0 */}
        <rect x={532 - (9.0 / 13) * 504} y="28" width={(3.0 / 13) * 504} height="13" rx="3" className="fill-[#7C3AED]/25 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1" />
        <text x={532 - (7.5 / 13) * 504} y="37.5" textAnchor="middle" className="fill-current text-[8px] font-medium">H–Ar (6.0–9.0)</text>

        {/* =CHR 4.5–6.0 */}
        <rect x={532 - (6.0 / 13) * 504} y="46" width={(1.5 / 13) * 504} height="13" rx="3" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1" />
        <text x={532 - (5.25 / 13) * 504} y="55.5" textAnchor="middle" className="fill-current text-[7.5px] font-medium">=CHR</text>

        {/* RCONHR 5.0–12.0 */}
        <rect x={532 - (12.0 / 13) * 504} y="64" width={(7.0 / 13) * 504} height="13" rx="3" className="fill-[#0071E3]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1" strokeDasharray="3,2" />
        <text x={532 - (8.5 / 13) * 504} y="73.5" textAnchor="middle" className="fill-current text-[8px] font-medium">RCONHR (5–12, D₂O)</text>

        {/* ROH 0.5–6.0 */}
        <rect x={532 - (6.0 / 13) * 504} y="82" width={(5.5 / 13) * 504} height="13" rx="3" className="fill-[#0071E3]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1" strokeDasharray="3,2" />
        <text x={532 - (3.25 / 13) * 504} y="91.5" textAnchor="middle" className="fill-current text-[8px] font-medium">ROH (0.5–6, D₂O)</text>

        {/* CH2-O/Cl 3.2–4.0 */}
        <rect x={532 - (4.0 / 13) * 504} y="46" width={(0.8 / 13) * 504} height="13" rx="2" className="fill-[#D97706]/30 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <text x={532 - (3.6 / 13) * 504} y="39" textAnchor="middle" className="fill-current text-[7.5px]">C–O/Cl</text>

        {/* next to C=O / Ar 2.2–3.0 */}
        <rect x={532 - (3.0 / 13) * 504} y="64" width={(0.8 / 13) * 504} height="13" rx="2" className="fill-[#7C3AED]/25 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1" />
        <text x={532 - (2.6 / 13) * 504} y="57" textAnchor="middle" className="fill-current text-[7.5px]">–C=O/Ar</text>

        {/* alkane 0.9–1.7 */}
        <rect x={532 - (1.7 / 13) * 504} y="46" width={(0.8 / 13) * 504} height="13" rx="2" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1" />
        <text x={532 - (1.25 / 13) * 504} y="39" textAnchor="middle" className="fill-current text-[7.5px]">Alkane</text>

        {/* BOTTOM: 13C NMR (220 down to 0) */}
        <text x="20" y="156" className="fill-current text-[10px] font-bold">Carbon-13 (¹³C) NMR — δ / ppm (scale 220 → 0)</text>
        <line x1="28" y1="224" x2="532" y2="224" className="stroke-current/70" strokeWidth="1.4" />
        {[220, 200, 180, 160, 140, 120, 100, 80, 60, 40, 20, 0].map((val) => {
          const x = 532 - (val / 220) * 504;
          return (
            <g key={`c-${val}`}>
              <line x1={x} y1="224" x2={x} y2="229" className="stroke-current/60" strokeWidth="1.1" />
              <text x={x} y="239" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#98989D] text-[8px] font-mono">{val}</text>
            </g>
          );
        })}

        {/* 13C Range bars */}
        {/* Carbonyl 190–220 */}
        <rect x={532 - (220 / 220) * 504} y="168" width={(30 / 220) * 504} height="14" rx="3" className="fill-[#DC2626]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1" />
        <text x={532 - (205 / 220) * 504} y="178" textAnchor="middle" className="fill-current text-[7.5px] font-medium">C=O (190–220)</text>

        {/* Carboxyl 160–185 */}
        <rect x={532 - (185 / 220) * 504} y="186" width={(25 / 220) * 504} height="14" rx="3" className="fill-[#D97706]/30 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <text x={532 - (172 / 220) * 504} y="196" textAnchor="middle" className="fill-current text-[7.2px] font-medium">COO (160–185)</text>

        {/* Alkene/Arene 110–160 */}
        <rect x={532 - (160 / 220) * 504} y="168" width={(50 / 220) * 504} height="14" rx="3" className="fill-[#7C3AED]/25 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1" />
        <text x={532 - (135 / 220) * 504} y="178" textAnchor="middle" className="fill-current text-[7.8px] font-medium">C=C / Arene (110–160)</text>

        {/* Nitrile 100–125 */}
        <rect x={532 - (125 / 220) * 504} y="186" width={(25 / 220) * 504} height="14" rx="3" className="fill-[#0071E3]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1" />
        <text x={532 - (112 / 220) * 504} y="196" textAnchor="middle" className="fill-current text-[7.2px] font-medium">C≡N (100–125)</text>

        {/* C-O 50–70 */}
        <rect x={532 - (70 / 220) * 504} y="168" width={(20 / 220) * 504} height="14" rx="3" className="fill-[#D97706]/30 stroke-[#D97706] dark:stroke-[#FF9F0A]" strokeWidth="1" />
        <text x={532 - (60 / 220) * 504} y="178" textAnchor="middle" className="fill-current text-[7.5px] font-medium">C–O</text>

        {/* Alkyl 0–50 */}
        <rect x={532 - (50 / 220) * 504} y="186" width={(50 / 220) * 504} height="14" rx="3" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1" />
        <text x={532 - (25 / 220) * 504} y="196" textAnchor="middle" className="fill-current text-[7.8px] font-medium">sp³ alkyl (0–50)</text>

        {/* C-X / C-COR 30–65 */}
        <rect x={532 - (65 / 220) * 504} y="204" width={(35 / 220) * 504} height="13" rx="3" className="fill-[#7C3AED]/15 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1" />
        <text x={532 - (47.5 / 220) * 504} y="213" textAnchor="middle" className="fill-current text-[7.2px]">C–X / C–COR (30–65)</text>
      </svg>
    </DiagramFrame>
  );
}

export function ChemistryDiagram({ id }: ChemistryDiagramProps) {
  switch (id) {
    case 'electric-deflection':
      return <ElectricDeflectionDiagram />;
    case 'atomic-orbitals':
      return <AtomicOrbitalsDiagram />;
    case 'ie-period3':
      return <IePeriod3Diagram />;
    case 'vsepr-shapes':
      return <VseprShapesDiagram />;
    case 'sigma-pi-overlap':
      return <SigmaPiOverlapDiagram />;
    case 'enthalpy-profile':
      return <EnthalpyProfileDiagram />;
    case 'hess-cycle':
      return <HessCycleDiagram />;
    case 'titration-curves':
      return <TitrationCurvesDiagram />;
    case 'boltzmann-distribution':
      return <BoltzmannDistributionDiagram />;
    case 'period3-trends':
      return <Period3TrendsDiagram />;
    case 'isomerism-types':
      return <IsomerismTypesDiagram />;
    case 'electrophilic-addition':
      return <ElectrophilicAdditionDiagram />;
    case 'sn1-sn2':
      return <Sn1Sn2Diagram />;
    case 'nucleophilic-addition':
      return <NucleophilicAdditionDiagram />;
    case 'organic-synthesis-map':
      return <OrganicSynthesisMapDiagram />;
    case 'ir-mass-spec':
      return <IrMassSpecDiagram />;
    case 'born-haber-cycle':
      return <BornHaberCycleDiagram />;
    case 'solution-hydration-cycle':
      return <SolutionHydrationCycleDiagram />;
    case 'electrochemical-cell':
      return <ElectrochemicalCellDiagram />;
    case 'kinetics-order-graphs':
      return <KineticsOrderGraphsDiagram />;
    case 'd-orbital-shapes':
      return <DOrbitalShapesDiagram />;
    case 'd-orbital-splitting':
      return <DOrbitalSplittingDiagram />;
    case 'complex-stereoisomers':
      return <ComplexStereoisomersDiagram />;
    case 'benzene-electrophilic-sub':
      return <BenzeneElectrophilicSubDiagram />;
    case 'acyl-chloride-add-elim':
      return <AcylChlorideAddElimDiagram />;
    case 'amino-acid-electrophoresis':
      return <AminoAcidElectrophoresisDiagram />;
    case 'a2-organic-synthesis-map':
      return <A2OrganicSynthesisMapDiagram />;
    case 'nmr-chemical-shifts':
      return <NmrChemicalShiftsDiagram />;
    default:
      return null;
  }
}
