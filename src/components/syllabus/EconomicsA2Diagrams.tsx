import { useId } from 'react';
import type { EconomicsDiagramId } from '../../types/caie';

export type EconomicsA2DiagramId = Extract<EconomicsDiagramId, `econ-a2-${string}`>;

interface EconomicsA2DiagramProps {
  id: EconomicsA2DiagramId;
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

/** 1. Indifference Curves & Budget Lines: Price Fall Decomposed into SE + IE */
function IndifferenceBudgetDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `ic-arr-${uid}`;

  return (
    <DiagramFrame
      title="Indifference Curves & Budget Lines: Substitution & Income Effects"
      caption="Left (Normal good X): price fall pivots BL₁→BL₂; imaginary parallel line BL* isolates substitution effect (X₁→Xₛ, always +) and income effect (Xₛ→X₂, also +). Right (Giffen good): negative IE outweighs positive SE, so Q falls (X₂ < X₁)."
    >
      <svg
        viewBox="0 0 560 250"
        className="w-full h-auto"
        role="img"
        aria-label="Indifference curves and budget lines showing substitution and income effects for a normal good and a Giffen good"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Normal good */}
        <text x="148" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Normal Good (Price of X Falls)
        </text>
        <line x1="52" y1="184" x2="254" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="52" y1="184" x2="52" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="152" y="236" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Good X</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[9.5px] font-medium">Good Y</text>

        {/* Budget lines */}
        <line x1="52" y1="48" x2="152" y2="184" className="stroke-current opacity-75" strokeWidth="1.8" />
        <line x1="52" y1="48" x2="238" y2="184" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        {/* Imaginary parallel BL* */}
        <line x1="52" y1="78" x2="196" y2="184" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.4" strokeDasharray="4 3" />

        {/* Indifference curves IC1 & IC2 */}
        <path d="M68,46 Q94,132 184,158" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <path d="M116,42 Q146,112 242,140" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />

        <text x="186" y="156" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.2px] font-bold">IC₁</text>
        <text x="242" y="136" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.2px] font-bold">IC₂</text>
        <text x="155" y="178" className="fill-current text-[7.3px] font-semibold">BL₁</text>
        <text x="200" y="178" className="fill-[#D97706] dark:fill-[#FFD60A] text-[7.3px] font-bold">BL*</text>
        <text x="241" y="178" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.3px] font-bold">BL₂</text>

        {/* Tangency dots */}
        <circle cx="98" cy="111" r="3" className="fill-current" />
        <circle cx="132" cy="137" r="3" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <circle cx="176" cy="138" r="3" className="fill-[#0071E3] dark:fill-[#0A84FF]" />

        {/* Vertical projections */}
        <line x1="98" y1="111" x2="98" y2="184" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="132" y1="137" x2="132" y2="184" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-60" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="176" y1="138" x2="176" y2="184" className="stroke-[#0071E3] dark:stroke-[#0A84FF] opacity-60" strokeWidth="1" strokeDasharray="2 3" />

        <text x="98" y="196" textAnchor="middle" className="fill-current text-[8px] font-semibold">X₁</text>
        <text x="132" y="196" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8px] font-bold">Xₛ</text>
        <text x="176" y="196" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-bold">X₂</text>

        {/* SE & IE brackets */}
        <line x1="99" y1="205" x2="131" y2="205" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.5" />
        <line x1="133" y1="205" x2="175" y2="205" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" />
        <text x="115" y="216" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[7.5px] font-bold">SE</text>
        <text x="154" y="216" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.5px] font-bold">IE</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="236" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Giffen good */}
        <text x="422" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Giffen Good (|−IE| &gt; +SE)
        </text>
        <line x1="322" y1="184" x2="532" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="322" y1="184" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="427" y="236" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Good X (staple)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[9.5px] font-medium">Good Y</text>

        <line x1="322" y1="48" x2="430" y2="184" className="stroke-current opacity-75" strokeWidth="1.8" />
        <line x1="322" y1="48" x2="516" y2="184" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <line x1="322" y1="78" x2="472" y2="184" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.4" strokeDasharray="4 3" />

        {/* IC1 and IC2 shifted far left */}
        <path d="M350,46 Q378,136 462,162" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <path d="M342,32 Q364,96 420,118" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" />

        <text x="466" y="160" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.2px] font-bold">IC₁</text>
        <text x="424" y="116" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-bold">IC₂</text>

        {/* Equilibrium points: X2 < X1 < Xs */}
        <circle cx="384" cy="126" r="3" className="fill-current" />
        <circle cx="416" cy="144" r="3" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <circle cx="358" cy="74" r="3" className="fill-[#DC2626] dark:fill-[#FF6961]" />

        <line x1="384" y1="126" x2="384" y2="184" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="416" y1="144" x2="416" y2="184" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-60" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="358" y1="74" x2="358" y2="184" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-60" strokeWidth="1" strokeDasharray="2 3" />

        <text x="358" y="196" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8px] font-bold">X₂</text>
        <text x="384" y="196" textAnchor="middle" className="fill-current text-[8px] font-semibold">X₁</text>
        <text x="416" y="196" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8px] font-bold">Xₛ</text>

        <text x="388" y="216" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[7.6px] font-bold">Net Qd falls (P↓ → Q↓)</text>
      </svg>
    </DiagramFrame>
  );
}

/** 2. Diminishing Returns (MP/AP) & SR/LR Cost Curves */
function CostsReturnsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `cr-arr-${uid}`;

  return (
    <DiagramFrame
      title="Short-Run Diminishing Returns (MP/AP) & Cost Curves (MC, AVC, ATC, LRAC)"
      caption="Left: marginal product (MP) cuts average product (AP) at AP’s maximum; beyond the turning point diminishing returns set in. Right: MC cuts BOTH AVC and ATC strictly at their minimum points; AFC shrinks as Q rises."
    >
      <svg
        viewBox="0 0 560 230"
        className="w-full h-auto"
        role="img"
        aria-label="Marginal and average product curves and short-run marginal, average variable, and average total cost curves"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: MP & AP */}
        <text x="148" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Short-Run Product Curves (MP & AP)
        </text>
        <line x1="52" y1="184" x2="252" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="52" y1="184" x2="52" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="152" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Units of Labour (L)</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[9.5px] font-medium">MP / AP</text>

        {/* MP curve peaks early then drops below 0 */}
        <path d="M62,152 Q100,42 132,76 T232,196" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        {/* AP curve peaks strictly on MP curve */}
        <path d="M62,166 Q120,90 156,110 T242,164" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />

        {/* Dot at MP=AP (max AP) */}
        <circle cx="152" cy="109" r="3.4" className="fill-current" />
        <line x1="152" y1="109" x2="152" y2="184" className="stroke-current opacity-30" strokeWidth="1" strokeDasharray="3 3" />
        <text x="108" y="54" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">MP</text>
        <text x="234" y="156" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">AP</text>
        <text x="152" y="197" textAnchor="middle" className="fill-current text-[7.8px] font-semibold">max AP</text>
        <text x="80" y="176" className="fill-current opacity-60 text-[7.2px]">diminishing returns →</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: SR Cost curves MC, AVC, ATC */}
        <text x="422" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          MC Cuts AVC & ATC at Minimums
        </text>
        <line x1="322" y1="184" x2="532" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="322" y1="184" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="427" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Output (Q)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[9.5px] font-medium">Unit Cost ($)</text>

        {/* ATC (upper U-curve, min around x=440, y=104) */}
        <path d="M342,50 Q405,116 440,104 Q480,92 518,48" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.1" />
        {/* AVC (lower U-curve, min around x=416, y=132) */}
        <path d="M338,118 Q390,148 416,132 Q462,108 518,76" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        {/* MC (J-curve crossing AVC at (416,132) and ATC at (440,104)) */}
        <path d="M342,148 Q376,174 416,132 Q434,114 440,104 Q462,68 478,38" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.3" />

        <circle cx="416" cy="132" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="440" cy="104" r="3.4" className="fill-[#7C3AED] dark:fill-[#BF5AF2]" />

        <text x="484" y="42" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">MC</text>
        <text x="522" y="51" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.5px] font-bold">ATC</text>
        <text x="522" y="79" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">AVC</text>

        {/* Bracket illustrating AFC = ATC - AVC */}
        <line x1="354" y1="62" x2="354" y2="128" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="349" y="98" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[7.5px] font-bold">AFC</text>
      </svg>
    </DiagramFrame>
  );
}

/** 3. Perfect Competition: Short-Run Supernormal Profit vs Long-Run Normal Profit */
function PerfCompDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `pc2-arr-${uid}`;

  return (
    <DiagramFrame
      title="Perfect Competition: Industry Price Determination & Firm SR → LR Equilibrium"
      caption="Left: industry supply & demand fix market price P₁; free entry shifts S₁→S₂ until price drops to P₂. Right: individual firm is a price taker (P = AR = MR = D); LR equilibrium achieves BOTH allocative (P = MC) & productive (P = min ATC) efficiency."
    >
      <svg
        viewBox="0 0 560 232"
        className="w-full h-auto"
        role="img"
        aria-label="Perfect competition market and firm diagrams showing short-run supernormal profit eroded to long-run normal profit"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Industry */}
        <text x="148" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Industry (Market Entry S₁ → S₂)
        </text>
        <line x1="52" y1="186" x2="248" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="52" y1="186" x2="52" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="150" y="212" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Market Quantity (Q)</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[9.5px] font-medium">Price ($)</text>

        <line x1="68" y1="42" x2="226" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <line x1="64" y1="164" x2="184" y2="42" className="stroke-current opacity-75" strokeWidth="1.9" />
        <line x1="108" y1="178" x2="228" y2="56" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />

        <text x="229" y="178" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">D</text>
        <text x="188" y="45" className="fill-current text-[8.5px] font-bold">S₁</text>
        <text x="231" y="59" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">S₂</text>

        {/* P1 and P2 horizontal transfer lines */}
        <line x1="52" y1="96" x2="262" y2="96" className="stroke-[#0071E3]/60 dark:stroke-[#0A84FF]/60" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="52" y1="122" x2="262" y2="122" className="stroke-[#248A3D]/60 dark:stroke-[#30D158]/60" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="45" y="99" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">P₁</text>
        <text x="45" y="125" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">P₂</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Individual firm */}
        <text x="422" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Individual Firm (Price Taker)
        </text>
        {/* SR supernormal profit box */}
        <rect x="322" y="96" width="134" height="28" className="fill-[#0071E3]/16 dark:fill-[#0A84FF]/22" />

        <line x1="322" y1="186" x2="532" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="322" y1="186" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="427" y="212" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Firm Output (q)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[9.5px] font-medium">Price / Cost</text>

        {/* Horizontal AR1/MR1 & AR2/MR2 */}
        <line x1="322" y1="96" x2="516" y2="96" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <line x1="322" y1="122" x2="516" y2="122" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <text x="518" y="99" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.6px] font-bold">AR₁=MR₁</text>
        <text x="518" y="125" className="fill-[#248A3D] dark:fill-[#30D158] text-[7.6px] font-bold">AR₂=MR₂</text>

        {/* ATC min at (434, 122), MC crosses (434, 122) and (456, 96) */}
        <path d="M352,66 Q400,130 434,122 Q472,114 504,70" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
        <path d="M366,158 Q402,162 434,122 Q450,104 456,96 Q470,74 480,44" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />

        <text x="484" y="46" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">MC</text>
        <text x="506" y="70" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.2px] font-bold">ATC</text>

        <circle cx="456" cy="96" r="3.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="434" cy="122" r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <line x1="456" y1="96" x2="456" y2="186" className="stroke-[#0071E3] dark:stroke-[#0A84FF] opacity-45" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="434" y1="122" x2="434" y2="186" className="stroke-[#248A3D] dark:stroke-[#30D158] opacity-45" strokeWidth="1" strokeDasharray="3 3" />

        <text x="434" y="198" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-bold">qLR</text>
        <text x="459" y="198" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-bold">qSR</text>
        <text x="358" y="112" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.8px] font-bold">SR Profit</text>
      </svg>
    </DiagramFrame>
  );
}

/** 4. Monopoly: Supernormal Profit & Deadweight Welfare Loss */
function MonopolyDwlDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `mon-arr-${uid}`;

  return (
    <DiagramFrame
      title="Monopoly Equilibrium: Supernormal Profit & Deadweight Welfare Loss (DWL)"
      caption="Monopolist produces where MR = MC (Qₘ) and charges Pₘ off the AR (demand) curve. Pₘ > MC signals allocative inefficiency; shaded red triangle (between Qₘ and Q𝒸 where AR = MC) is the deadweight welfare loss."
    >
      <svg
        viewBox="0 0 560 236"
        className="w-full h-auto"
        role="img"
        aria-label="Monopoly equilibrium showing MR equals MC output, price on AR curve, supernormal profit rectangle, and deadweight welfare loss triangle"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Centered roomy diagram + legend callout box on right */}
        {/* Profit box: x=76..196, y=72..124 */}
        <rect x="76" y="72" width="120" height="52" className="fill-[#248A3D]/18 dark:fill-[#30D158]/24" />
        {/* DWL triangle: (Qm=196, Pm=72) -> (Qm=196, MC=146) -> (Qc=256, P=108) */}
        <polygon points="196,72 196,146 256,108" className="fill-[#DC2626]/22 dark:fill-[#FF6961]/28" />

        <line x1="76" y1="194" x2="364" y2="194" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <line x1="76" y1="194" x2="76" y2="24" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <text x="220" y="220" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="36" y="108" textAnchor="middle" transform="rotate(-90 36 108)" className="fill-current text-[10px] font-medium">Price / Cost ($)</text>

        {/* AR (D) and MR (twice as steep) */}
        <line x1="118" y1="26" x2="346" y2="162" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <line x1="118" y1="26" x2="226" y2="194" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
        <text x="348" y="166" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">AR = D</text>
        <text x="226" y="186" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.8px] font-bold">MR</text>

        {/* MC crossing MR at (196,146), ATC min at (226,127), and AR at (256,108) */}
        <path d="M98,176 Q146,178 196,146 Q212,136 226,127 Q242,117 256,108 Q282,86 306,52" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.3" />
        <text x="310" y="54" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">MC</text>

        {/* Smooth U-shaped ATC passing (196,124) with single exact minimum at (226,127) where MC=ATC */}
        <path d="M106,78 Q164,127 226,127 Q272,127 308,84" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <circle cx="226" cy="127" r="2.7" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="313" y="84" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.6px] font-bold">ATC</text>

        {/* Dashed guide lines */}
        <line x1="196" y1="72" x2="196" y2="194" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="256" y1="108" x2="256" y2="194" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="76" y1="72" x2="196" y2="72" className="stroke-[#0071E3]/60 dark:stroke-[#0A84FF]/60" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="76" y1="124" x2="196" y2="124" className="stroke-[#D97706]/60 dark:stroke-[#FFD60A]/60" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="76" y1="108" x2="256" y2="108" className="stroke-current opacity-30" strokeWidth="1" strokeDasharray="2 3" />

        <text x="69" y="75" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">Pₘ</text>
        <text x="69" y="111" textAnchor="end" className="fill-current text-[8.2px] opacity-75">P𝒸</text>
        <text x="69" y="128" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">C₁</text>
        <text x="196" y="206" textAnchor="middle" className="fill-current text-[8.8px] font-bold">Qₘ</text>
        <text x="256" y="206" textAnchor="middle" className="fill-current text-[8.2px] opacity-75">Q𝒸</text>

        <text x="150" y="88" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.3px] font-bold">Supernormal</text>
        <text x="150" y="99" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.1px] font-bold">Profit</text>
        <text x="214" y="102" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-bold">DWL</text>

        {/* Key panel on right */}
        <rect x="388" y="42" width="154" height="140" rx="10" className="fill-current/[0.03] stroke-current/15" strokeWidth="1" />
        <text x="400" y="62" className="fill-current text-[9px] font-bold">Key Conditions</text>
        <text x="400" y="80" className="fill-current opacity-85 text-[8.2px]">• Profit max: MR = MC at Qₘ</text>
        <text x="400" y="96" className="fill-current opacity-85 text-[8.2px]">• Price set off AR curve (Pₘ)</text>
        <text x="400" y="112" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.2px] font-semibold">• Profit = (Pₘ − C₁) × Qₘ</text>
        <text x="400" y="128" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-semibold">• Pₘ &gt; MC → allocatively</text>
        <text x="408" y="139" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-semibold">inefficient (DWL triangle)</text>
        <text x="400" y="156" className="fill-current opacity-80 text-[8.2px]">• Barriers preserve profit</text>
        <text x="408" y="167" className="fill-current opacity-80 text-[8.2px]">into the long run</text>
      </svg>
    </DiagramFrame>
  );
}

/** 5. Kinked Oligopoly Demand Curve & Discontinuous MR Gap */
function KinkedOligopolyDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `ko-arr-${uid}`;

  return (
    <DiagramFrame
      title="Kinked Oligopoly Demand Curve: Price Rigidity & Discontinuous MR Gap"
      caption="Above P* demand is elastic (rivals ignore price hikes); below P* demand is inelastic (rivals match price cuts). The vertical discontinuity in MR explains why MC can shift (MC₁→MC₂) without changing price P* or output Q*."
    >
      <svg
        viewBox="0 0 560 228"
        className="w-full h-auto"
        role="img"
        aria-label="Kinked oligopoly demand curve with discontinuous marginal revenue gap showing sticky price when MC shifts"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        <line x1="82" y1="186" x2="356" y2="186" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <line x1="82" y1="186" x2="82" y2="24" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <text x="219" y="212" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="38" y="106" textAnchor="middle" transform="rotate(-90 38 106)" className="fill-current text-[10px] font-medium">Price / Cost ($)</text>

        {/* Kinked D = AR curve */}
        <polyline points="82,58 206,86 296,176" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />
        <text x="300" y="178" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">AR = D</text>

        {/* MR with vertical discontinuous gap at Q=206 */}
        <line x1="82" y1="58" x2="206" y2="112" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.1" />
        <line x1="206" y1="112" x2="206" y2="150" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="206" y1="150" x2="244" y2="186" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.1" />
        <text x="249" y="182" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.8px] font-bold">MR</text>

        {/* MC1 & MC2 both passing inside vertical gap (y=112..150) */}
        <path d="M116,154 Q170,152 206,138 Q250,118 286,74" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <path d="M116,134 Q170,132 206,118 Q248,98 280,54" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" />
        <text x="290" y="76" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">MC₁</text>
        <text x="284" y="56" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">MC₂</text>

        {/* Projections at kink (206,86) */}
        <line x1="82" y1="86" x2="206" y2="86" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="206" y1="86" x2="206" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="206" cy="86" r="3.6" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="74" y="89" textAnchor="end" className="fill-current text-[9px] font-bold">P*</text>
        <text x="206" y="199" textAnchor="middle" className="fill-current text-[9px] font-bold">Q*</text>

        {/* Annotations */}
        <text x="148" y="61" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-semibold">Elastic (rivals hold P)</text>
        <text x="266" y="128" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[7.8px] font-semibold">Inelastic (rivals match)</text>

        {/* Callout card */}
        <rect x="388" y="42" width="154" height="136" rx="10" className="fill-current/[0.03] stroke-current/15" strokeWidth="1" />
        <text x="400" y="62" className="fill-current text-[9px] font-bold">Sticky Price Logic</text>
        <text x="400" y="80" className="fill-current opacity-85 text-[8.2px]">• Raise P &gt; P*: lose share</text>
        <text x="400" y="96" className="fill-current opacity-85 text-[8.2px]">• Cut P &lt; P*: price war</text>
        <text x="400" y="114" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.2px] font-semibold">• MR gap absorbs MC</text>
        <text x="408" y="125" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.2px] font-semibold">shifts (MC₁ → MC₂)</text>
        <text x="400" y="144" className="fill-current opacity-80 text-[8.2px]">• Non-price competition</text>
        <text x="408" y="155" className="fill-current opacity-80 text-[8.2px]">dominates (ads, R&D)</text>
      </svg>
    </DiagramFrame>
  );
}

/** 6. Marginal Revenue Product of Labour: Perfect Labour Market vs Monopsony */
function MrpLabourDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `mrp-arr-${uid}`;

  return (
    <DiagramFrame
      title="Labour Market: Marginal Revenue Product (MRP_L) & Monopsony Employer"
      caption="Left: competitive firm hires until MRP_L = MCL (= Wₑ), taking the market wage Wₑ. Right: monopsonist faces rising AC_L and steeper MC_L; it hires Lₘ where MRP_L = MC_L and pays lower wage Wₘ off AC_L (below MRP_L)."
    >
      <svg
        viewBox="0 0 560 228"
        className="w-full h-auto"
        role="img"
        aria-label="Labour market diagrams comparing competitive wage determination and monopsony employer hiring below marginal revenue product"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Competitive firm */}
        <text x="148" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Perfect Labour Market (Firm)
        </text>
        <line x1="56" y1="184" x2="248" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="56" y1="184" x2="56" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="152" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Labour (L)</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[9.5px] font-medium">Wage / MRP</text>

        {/* MRP downward sloping */}
        <path d="M74,46 Q130,118 228,166" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="231" y="169" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.2px] font-bold">MRPₗ = Dₗ</text>

        {/* Horizontal S = AC = MC = W */}
        <line x1="56" y1="114" x2="236" y2="114" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <text x="238" y="110" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[7.6px] font-bold">ACₗ = MCₗ = Sₗ</text>

        <circle cx="143" cy="114" r="3.4" className="fill-current" />
        <line x1="143" y1="114" x2="143" y2="184" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="48" y="117" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">Wₑ</text>
        <text x="143" y="197" textAnchor="middle" className="fill-current text-[8.5px] font-bold">Lₑ</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Monopsony */}
        <text x="422" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Monopsony Employer
        </text>
        <line x1="322" y1="184" x2="532" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <line x1="322" y1="184" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arr})`} />
        <text x="427" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Labour (L)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[9.5px] font-medium">Wage / Cost</text>

        {/* MRP = D */}
        <line x1="342" y1="48" x2="512" y2="168" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="515" y="170" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.3px] font-bold">MRPₗ</text>

        {/* AC_L = S_L */}
        <line x1="336" y1="168" x2="508" y2="70" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <text x="510" y="72" className="fill-[#248A3D] dark:fill-[#30D158] text-[7.8px] font-bold">ACₗ = Sₗ</text>

        {/* MC_L twice as steep */}
        <line x1="336" y1="168" x2="438" y2="42" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <text x="441" y="45" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-bold">MCₗ</text>

        {/* Monopsony hire where MC_L = MRP_L ≈ (398, 88) */}
        <line x1="398" y1="88" x2="398" y2="184" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="322" y1="133" x2="398" y2="133" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="398" cy="88" r="3.2" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <circle cx="398" cy="133" r="3.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />

        {/* Competitive ref intersection ≈ (438, 114) */}
        <circle cx="438" cy="114" r="2.8" className="fill-current opacity-55" />
        <line x1="438" y1="114" x2="438" y2="184" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="2 3" />

        <text x="316" y="136" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">Wₘ</text>
        <text x="398" y="197" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.2px] font-bold">Lₘ</text>
        <text x="438" y="197" textAnchor="middle" className="fill-current opacity-75 text-[8.2px] font-semibold">Lc</text>
        <text x="376" y="102" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[7.3px] font-bold">MRP &gt; Wₘ</text>
      </svg>
    </DiagramFrame>
  );
}

/** 7. Expectations-Augmented Short-Run & Long-Run Phillips Curve */
function PhillipsCurveDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `ph-arr-${uid}`;
  const arrG = `ph-arrg-${uid}`;
  const arrR = `ph-arrr-${uid}`;

  return (
    <DiagramFrame
      title="Expectations-Augmented Phillips Curve: SRPC Shifts & Vertical LRPC (NAIRU)"
      caption="Expansionary demand moves A→B along SRPC₁ (lower U, higher π). As workers adapt inflation expectations upward, SRPC₁ shifts to SRPC₂, returning unemployment to the natural rate (Uₙ = NAIRU) at permanently higher inflation (point C)."
    >
      <svg
        viewBox="0 0 560 228"
        className="w-full h-auto"
        role="img"
        aria-label="Short-run and vertical long-run expectations-augmented Phillips curve showing A to B to C movement"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id={arrR} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        <line x1="82" y1="184" x2="352" y2="184" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <line x1="82" y1="184" x2="82" y2="24" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <text x="217" y="212" textAnchor="middle" className="fill-current text-[10px] font-medium">Unemployment Rate (U %)</text>
        <text x="38" y="106" textAnchor="middle" transform="rotate(-90 38 106)" className="fill-current text-[10px] font-medium">Inflation Rate (π %)</text>

        {/* Vertical LRPC at U_n = 212 */}
        <line x1="212" y1="30" x2="212" y2="184" className="stroke-current opacity-85" strokeWidth="2.3" />
        <text x="212" y="24" textAnchor="middle" className="fill-current text-[9px] font-bold">LRPC (NAIRU)</text>
        <text x="212" y="198" textAnchor="middle" className="fill-current text-[9px] font-bold">Uₙ</text>

        {/* SRPC1 (lower expectations) */}
        <path d="M126,64 Q168,140 212,152 Q272,168 326,174" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="328" y="176" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">SRPC₁</text>

        {/* SRPC2 (higher expectations) */}
        <path d="M150,36 Q182,82 212,92 Q272,110 326,118" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
        <text x="328" y="120" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">SRPC₂</text>

        {/* Points A (212,152), B (152,110), C (212,92) */}
        <circle cx="212" cy="152" r="3.8" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="152" cy="110" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="212" cy="92" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />

        <text x="220" y="150" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">A</text>
        <text x="143" y="106" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">B</text>
        <text x="220" y="88" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">C</text>

        {/* Arrows A->B and B->C */}
        <line x1="205" y1="147" x2="160" y2="115" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.4" strokeDasharray="3 2" markerEnd={`url(#${arrG})`} />
        <line x1="160" y1="107" x2="204" y2="94" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" strokeDasharray="3 2" markerEnd={`url(#${arrR})`} />

        {/* Inflation levels */}
        <line x1="82" y1="152" x2="212" y2="152" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="82" y1="92" x2="212" y2="92" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="3 3" />
        <text x="74" y="155" textAnchor="end" className="fill-current text-[8.5px]">π₁</text>
        <text x="74" y="95" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">π₂</text>

        {/* Legend card */}
        <rect x="384" y="38" width="158" height="142" rx="10" className="fill-current/[0.03] stroke-current/15" strokeWidth="1" />
        <text x="396" y="58" className="fill-current text-[9px] font-bold">Transmission Path</text>
        <text x="396" y="76" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.1px] font-semibold">A → B (Short Run):</text>
        <text x="396" y="88" className="fill-current opacity-80 text-[7.8px]">↑AD cuts U below Uₙ; π rises</text>
        <text x="396" y="108" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.1px] font-semibold">B → C (Adaptive Exp.):</text>
        <text x="396" y="120" className="fill-current opacity-80 text-[7.8px]">Workers demand higher wages;</text>
        <text x="396" y="131" className="fill-current opacity-80 text-[7.8px]">SRPC shifts up; U returns to Uₙ</text>
        <text x="396" y="151" className="fill-current text-[7.8px] font-semibold">Only supply-side policy</text>
        <text x="396" y="162" className="fill-current opacity-80 text-[7.8px]">shifts LRPC leftward!</text>
      </svg>
    </DiagramFrame>
  );
}

/** 8. Laffer Curve: Tax Rate vs Total Tax Revenue */
function LafferCurveDiagram() {
  const uid = useId().replace(/:/g, '');
  const arr = `lf-arr-${uid}`;

  return (
    <DiagramFrame
      title="Laffer Curve: Tax Rate vs Government Tax Revenue"
      caption="Revenue is zero at 0% and 100% tax rates, peaking at optimal rate t*. Beyond t* (prohibitive zone), cutting tax rates can raise revenue by boosting work incentives and curbing tax avoidance/evasion."
    >
      <svg
        viewBox="0 0 560 220"
        className="w-full h-auto"
        role="img"
        aria-label="Laffer curve showing tax revenue rising to an optimum tax rate t star then falling in the prohibitive zone"
      >
        <defs>
          <marker id={arr} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Prohibitive zone shading (x: 214..346) */}
        <rect x="214" y="34" width="132" height="148" className="fill-[#DC2626]/[0.07] dark:fill-[#FF6961]/[0.1]" />
        <text x="280" y="50" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-bold">Prohibitive Zone</text>

        <line x1="82" y1="182" x2="366" y2="182" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <line x1="82" y1="182" x2="82" y2="24" className="stroke-current opacity-70" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
        <text x="224" y="209" textAnchor="middle" className="fill-current text-[10px] font-medium">Average Tax Rate (%)</text>
        <text x="38" y="104" textAnchor="middle" transform="rotate(-90 38 104)" className="fill-current text-[10px] font-medium">Tax Revenue ($)</text>

        {/* Inverted-U Laffer curve */}
        <path d="M82,182 Q132,56 214,56 Q296,56 346,182" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />

        {/* Peak t* */}
        <line x1="214" y1="56" x2="214" y2="182" className="stroke-current opacity-40" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="82" y1="56" x2="214" y2="56" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="214" cy="56" r="4" className="fill-[#248A3D] dark:fill-[#30D158]" />

        <text x="82" y="195" textAnchor="middle" className="fill-current text-[8.5px]">0%</text>
        <text x="214" y="195" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">t*</text>
        <text x="346" y="195" textAnchor="middle" className="fill-current text-[8.5px]">100%</text>
        <text x="74" y="60" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">Rₘₐₓ</text>

        <text x="148" y="138" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8px] font-semibold">Normal zone</text>

        {/* Evaluation note card */}
        <rect x="388" y="42" width="154" height="128" rx="10" className="fill-current/[0.03] stroke-current/15" strokeWidth="1" />
        <text x="400" y="62" className="fill-current text-[9px] font-bold">Exam Evaluation</text>
        <text x="400" y="80" className="fill-current opacity-85 text-[8.1px]">• Exact position of t* is</text>
        <text x="408" y="91" className="fill-current opacity-85 text-[8.1px]">empirically uncertain</text>
        <text x="400" y="109" className="fill-current opacity-85 text-[8.1px]">• If country is &lt; t*, cutting</text>
        <text x="408" y="120" className="fill-current opacity-85 text-[8.1px]">taxes LOWERS revenue</text>
        <text x="400" y="138" className="fill-current opacity-85 text-[8.1px]">• Distributional equity:</text>
        <text x="408" y="149" className="fill-current opacity-85 text-[8.1px]">top-rate cuts raise Gini</text>
      </svg>
    </DiagramFrame>
  );
}

export function EconomicsA2Diagram({ id }: EconomicsA2DiagramProps) {
  switch (id) {
    case 'econ-a2-indifference-budget':
      return <IndifferenceBudgetDiagram />;
    case 'econ-a2-costs-returns':
      return <CostsReturnsDiagram />;
    case 'econ-a2-perf-comp':
      return <PerfCompDiagram />;
    case 'econ-a2-monopoly-dwl':
      return <MonopolyDwlDiagram />;
    case 'econ-a2-kinked-oligopoly':
      return <KinkedOligopolyDiagram />;
    case 'econ-a2-mrp-labour':
      return <MrpLabourDiagram />;
    case 'econ-a2-phillips':
      return <PhillipsCurveDiagram />;
    case 'econ-a2-laffer':
      return <LafferCurveDiagram />;
  }
}
