import { useId } from 'react';
import type { EconomicsDiagramId } from '../../types/caie';
import { EconomicsA2Diagram, type EconomicsA2DiagramId } from './EconomicsA2Diagrams';

interface EconomicsDiagramProps {
  id: EconomicsDiagramId;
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

/** 1. Production Possibility Curves: shape, points, shift & pivot */
function PpcShiftsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ppc-arr-${uid}`;
  const arrowG = `ppc-arrg-${uid}`;
  const arrowO = `ppc-arro-${uid}`;

  return (
    <DiagramFrame
      title="Production Possibility Curve (PPC): Efficiency, Outward Shift & Pivot"
      caption="Left: concave PPC shows increasing opportunity cost; point A is inefficient (spare capacity), B & C are productively efficient, D is unattainable. Right: parallel shift vs sector-specific pivot."
    >
      <svg
        viewBox="0 0 560 225"
        className="w-full h-auto"
        role="img"
        aria-label="Production possibility curve showing concave shape, points inside and outside the curve, outward shift, and pivot"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrowG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id={arrowO} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          </marker>
        </defs>

        {/* Left panel: concave PPC & points */}
        <text x="145" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Increasing Opportunity Cost & Points
        </text>
        <line x1="56" y1="185" x2="245" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="185" x2="56" y2="32" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="150" y="210" textAnchor="middle" className="fill-current text-[10px] font-medium">Consumer goods</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[10px] font-medium">Capital goods</text>
        <text x="48" y="196" className="fill-current text-[9.5px] opacity-60">0</text>

        {/* Concave PPC curve */}
        <path d="M56,55 Q175,58 212,185" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <text x="184" y="88" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">PPC₁</text>

        {/* Linear comparison dashed */}
        <line x1="56" y1="55" x2="212" y2="185" className="stroke-current opacity-30" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="64" y="114" className="fill-current opacity-55 text-[8.5px]">constant OC</text>

        {/* Points A (inside), B (on), C (on), D (outside) */}
        <circle cx="116" cy="148" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="123" y="152" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">A (inefficient)</text>

        <circle cx="122" cy="74" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="120" y="64" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">B</text>

        <circle cx="176" cy="122" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="184" y="125" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">C</text>

        {/* Movement arrow A -> B */}
        <line x1="118" y1="142" x2="121" y2="82" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.2" strokeDasharray="3 2" markerEnd={`url(#${arrowG})`} />

        <circle cx="212" cy="58" r="3.8" className="fill-[#7C3AED] dark:fill-[#BF5AF2]" />
        <text x="212" y="48" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">D (unattainable)</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="205" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: outward shift vs pivot */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Outward Shift vs Sector Pivot
        </text>
        <line x1="322" y1="185" x2="528" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="185" x2="322" y2="32" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="210" textAnchor="middle" className="fill-current text-[10px] font-medium">Consumer goods</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Capital goods</text>
        <text x="314" y="196" className="fill-current text-[9.5px] opacity-60">0</text>

        {/* Original PPC1 */}
        <path d="M322,82 Q405,86 432,185" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <text x="366" y="152" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">PPC₁</text>

        {/* Parallel outward shift PPC2 */}
        <path d="M322,46 Q455,50 492,185" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="466" y="76" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">PPC₂ (shift)</text>

        {/* Pivot PPC3 (consumer goods tech only) */}
        <path d="M322,82 Q435,88 468,185" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.9" strokeDasharray="5 3" />
        <text x="476" y="158" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">PPC₃ (pivot)</text>

        {/* Arrows showing shift & pivot */}
        <line x1="366" y1="84" x2="386" y2="59" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.4" markerEnd={`url(#${arrowG})`} />
        <line x1="432" y1="176" x2="465" y2="176" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.4" markerEnd={`url(#${arrowO})`} />
      </svg>
    </DiagramFrame>
  );
}

/** 2. Supply & Demand Equilibrium with Consumer & Producer Surplus */
function SdSurplusDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `sd-arr-${uid}`;
  const arrowG = `sd-arrg-${uid}`;

  return (
    <DiagramFrame
      title="Market Equilibrium, Consumer Surplus, Producer Surplus & Demand Shift"
      caption="Left: Consumer surplus (blue triangle below D, above Pₑ) and producer surplus (green triangle above S, below Pₑ) are maximised at equilibrium E. Right: rightward shift D₁→D₂ creates excess demand at P₁, bidding price up to P₂."
    >
      <svg
        viewBox="0 0 560 230"
        className="w-full h-auto"
        role="img"
        aria-label="Supply and demand equilibrium showing consumer surplus, producer surplus, and a rightward demand shift"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrowG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>

        {/* Left panel: Equilibrium & CS/PS */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Consumer & Producer Surplus at E
        </text>
        {/* Shaded CS & PS triangles */}
        <polygon points="56,42 152,115 56,115" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22" />
        <polygon points="56,115 152,115 56,184" className="fill-[#248A3D]/15 dark:fill-[#30D158]/22" />

        <line x1="56" y1="186" x2="248" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="186" x2="56" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="214" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="22" y="108" textAnchor="middle" transform="rotate(-90 22 108)" className="fill-current text-[10px] font-medium">Price (P)</text>

        {/* Curves */}
        <line x1="56" y1="42" x2="232" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <line x1="56" y1="184" x2="232" y2="57" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.3" />
        <text x="235" y="179" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">D</text>
        <text x="235" y="59" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">S</text>

        {/* Equilibrium projections */}
        <line x1="56" y1="115" x2="152" y2="115" className="stroke-current opacity-45" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="152" y1="115" x2="152" y2="186" className="stroke-current opacity-45" strokeWidth="1.1" strokeDasharray="4 3" />
        <circle cx="152" cy="115" r="3.6" className="fill-current" />
        <text x="160" y="114" className="fill-current text-[10px] font-bold">E</text>
        <text x="48" y="118" textAnchor="end" className="fill-current text-[10px] font-semibold">Pₑ</text>
        <text x="152" y="199" textAnchor="middle" className="fill-current text-[10px] font-semibold">Qₑ</text>

        <text x="86" y="96" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">CS</text>
        <text x="86" y="140" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">PS</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Shift vs Movement & excess demand */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Shift in D vs Extension Along S
        </text>
        <line x1="322" y1="186" x2="528" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="186" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="214" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price (P)</text>

        <line x1="322" y1="176" x2="508" y2="46" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
        <line x1="336" y1="54" x2="460" y2="178" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <line x1="388" y1="54" x2="512" y2="178" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />

        <text x="512" y="48" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">S</text>
        <text x="462" y="182" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">D₁</text>
        <text x="515" y="182" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">D₂</text>

        {/* Equilibrium 1 & 2 */}
        <line x1="322" y1="120" x2="454" y2="120" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="402" y1="120" x2="402" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="322" y1="99" x2="432" y2="99" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="432" y1="99" x2="432" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="402" cy="120" r="3.4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="432" cy="99" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />

        <text x="315" y="123" textAnchor="end" className="fill-current text-[9.5px] font-semibold">P₁</text>
        <text x="315" y="102" textAnchor="end" className="fill-current text-[9.5px] font-semibold">P₂</text>
        <text x="402" y="199" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Q₁</text>
        <text x="432" y="199" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Q₂</text>

        {/* Shift arrow */}
        <line x1="378" y1="74" x2="406" y2="74" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" markerEnd={`url(#${arrowG})`} />
        {/* Bracket for excess demand */}
        <line x1="402" y1="130" x2="454" y2="130" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.5" />
        <text x="444" y="143" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.3px] font-semibold">excess D at P₁</text>
      </svg>
    </DiagramFrame>
  );
}

/** 3. PED & PES Slope Comparisons + Straight-Line PED Variation */
function ElasticitySlopesDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `el-arr-${uid}`;

  return (
    <DiagramFrame
      title="PED Along a Linear Demand Curve & PES Slope Comparisons"
      caption="Left: on a straight-line demand curve, PED varies from ∞ at the P-intercept, through |PED| = 1 at the midpoint (TR max), to 0 at the Q-intercept. Right: PES steepness depends on spare capacity, stocks & time."
    >
      <svg
        viewBox="0 0 560 225"
        className="w-full h-auto"
        role="img"
        aria-label="Variation of price elasticity of demand along a straight line and comparison of price elasticity of supply curves"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Straight-line PED variation */}
        <text x="145" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Straight-Line Demand: PED Varies
        </text>
        <line x1="56" y1="185" x2="248" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="185" x2="56" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="150" y="210" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="22" y="108" textAnchor="middle" transform="rotate(-90 22 108)" className="fill-current text-[10px] font-medium">Price (P)</text>

        <line x1="56" y1="45" x2="226" y2="185" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Midpoint */}
        <circle cx="141" cy="115" r="4" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <line x1="56" y1="115" x2="141" y2="115" className="stroke-current opacity-30" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="141" y1="115" x2="141" y2="185" className="stroke-current opacity-30" strokeWidth="1" strokeDasharray="3 3" />

        <text x="64" y="45" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">|PED| = ∞</text>
        <text x="108" y="75" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">|PED| &gt; 1 (elastic)</text>
        <text x="150" y="111" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">|PED| = 1 (TR max)</text>
        <text x="194" y="144" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">|PED| &lt; 1</text>
        <text x="194" y="155" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px]">(inelastic)</text>
        <text x="226" y="198" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">0</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="205" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: PES curves */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          PES Extremes & Unit-Elastic Ray
        </text>
        <line x1="322" y1="185" x2="528" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="185" x2="322" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="210" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity (Q)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price (P)</text>

        {/* Perfectly inelastic vertical */}
        <line x1="364" y1="42" x2="364" y2="185" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <text x="364" y="38" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">PES = 0</text>

        {/* Perfectly elastic horizontal */}
        <line x1="322" y1="74" x2="510" y2="74" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.1" />
        <text x="510" y="68" textAnchor="end" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.8px] font-bold">PES = ∞</text>

        {/* Unitary elastic through origin */}
        <line x1="322" y1="185" x2="462" y2="45" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" strokeDasharray="4 3" />
        <text x="470" y="48" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">PES = 1</text>

        {/* Elastic (cuts P axis) */}
        <line x1="322" y1="138" x2="510" y2="96" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="512" y="102" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">PES &gt; 1</text>

        {/* Inelastic (cuts Q axis) */}
        <line x1="402" y1="185" x2="496" y2="122" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <text x="500" y="128" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">PES &lt; 1</text>
      </svg>
    </DiagramFrame>
  );
}

/** 4. Maximum & Minimum Price Controls */
function PriceControlsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `pc-arr-${uid}`;

  return (
    <DiagramFrame
      title="Binding Maximum Price (Ceiling) & Minimum Price (Floor)"
      caption="Left: a binding maximum price (Pₘₐₓ < Pₑ) causes excess demand (shortage = Qd − Qs). Right: a binding minimum price (Pₘᵢₙ > Pₑ) causes excess supply (surplus = Qs − Qd)."
    >
      <svg
        viewBox="0 0 560 225"
        className="w-full h-auto"
        role="img"
        aria-label="Maximum price ceiling causing shortage and minimum price floor causing surplus"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Max price */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Maximum Price (Binding Ceiling)
        </text>
        <line x1="56" y1="185" x2="248" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="185" x2="56" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="212" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="22" y="108" textAnchor="middle" transform="rotate(-90 22 108)" className="fill-current text-[10px] font-medium">Price</text>

        <line x1="70" y1="45" x2="225" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <line x1="70" y1="176" x2="225" y2="45" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="229" y="178" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">D</text>
        <text x="229" y="48" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">S</text>

        {/* Equilibrium */}
        <line x1="56" y1="110" x2="147" y2="110" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="49" y="113" textAnchor="end" className="fill-current text-[9.5px] opacity-70">Pₑ</text>

        {/* Max price line below Pe */}
        <line x1="56" y1="142" x2="235" y2="142" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" />
        <text x="49" y="145" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">Pₘₐₓ</text>

        {/* Qs and Qd markers */}
        <line x1="110" y1="142" x2="110" y2="185" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="185" y1="142" x2="185" y2="185" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="110" y="198" textAnchor="middle" className="fill-current text-[9px] font-semibold">Qs</text>
        <text x="185" y="198" textAnchor="middle" className="fill-current text-[9px] font-semibold">Qd</text>

        {/* Shortage bracket */}
        <line x1="110" y1="154" x2="185" y2="154" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" />
        <text x="147" y="167" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">Shortage</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="205" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Min price */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Minimum Price (Binding Floor)
        </text>
        <line x1="322" y1="185" x2="528" y2="185" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="185" x2="322" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="212" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price</text>

        <line x1="338" y1="45" x2="502" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <line x1="338" y1="176" x2="502" y2="45" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="506" y="178" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">D</text>
        <text x="506" y="48" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">S</text>

        {/* Equilibrium */}
        <line x1="322" y1="110" x2="420" y2="110" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="315" y="113" textAnchor="end" className="fill-current text-[9.5px] opacity-70">Pₑ</text>

        {/* Min price line above Pe */}
        <line x1="322" y1="78" x2="510" y2="78" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="315" y="81" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">Pₘᵢₙ</text>

        {/* Qd and Qs markers */}
        <line x1="379" y1="78" x2="379" y2="185" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="461" y1="78" x2="461" y2="185" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="379" y="198" textAnchor="middle" className="fill-current text-[9px] font-semibold">Qd</text>
        <text x="461" y="198" textAnchor="middle" className="fill-current text-[9px] font-semibold">Qs</text>

        {/* Surplus bracket */}
        <line x1="379" y1="67" x2="461" y2="67" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.6" />
        <text x="420" y="59" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">Surplus</text>
      </svg>
    </DiagramFrame>
  );
}

/** 5. Specific Indirect Tax & Subsidy Incidence */
function TaxSubsidyDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ts-arr-${uid}`;

  return (
    <DiagramFrame
      title="Specific Indirect Tax & Unit Subsidy: Incidence & Government Budget"
      caption="Left: vertical shift S₁→S₁+tax; inelastic D means consumers pay the larger burden (blue) vs producers (amber). Right: downward shift S₁→S₁−subsidy lowers price to P₂; total cost = subsidy × Q₂."
    >
      <svg
        viewBox="0 0 560 232"
        className="w-full h-auto"
        role="img"
        aria-label="Specific indirect tax showing consumer and producer incidence and unit subsidy showing cost and benefit sharing"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Specific Indirect Tax */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Specific Indirect Tax (Inelastic D)
        </text>
        {/* Incidence rectangles (x: 56..135) */}
        <rect x="56" y="75" width="79" height="40" className="fill-[#0071E3]/18 dark:fill-[#0A84FF]/24" />
        <rect x="56" y="115" width="79" height="19" className="fill-[#D97706]/20 dark:fill-[#FFD60A]/24" />
        {/* DWL triangle */}
        <polygon points="135,75 135,134 156,115" className="fill-[#DC2626]/20 dark:fill-[#FF6961]/26" />

        <line x1="56" y1="188" x2="248" y2="188" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="188" x2="56" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="216" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[10px] font-medium">Price</text>

        {/* Steep inelastic D */}
        <line x1="112" y1="36" x2="195" y2="184" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="199" y="182" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">D</text>

        {/* S1 and S1 + tax */}
        <line x1="68" y1="185" x2="225" y2="62" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <line x1="68" y1="126" x2="198" y2="27" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <text x="228" y="65" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">S₁</text>
        <text x="202" y="34" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">S₁+tax</text>

        {/* Q2 & Q1 dashed */}
        <line x1="135" y1="75" x2="135" y2="188" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="156" y1="115" x2="156" y2="188" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="132" y="200" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">Q₂</text>
        <text x="159" y="200" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">Q₁</text>

        {/* Price labels */}
        <text x="50" y="79" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-semibold">P₂</text>
        <text x="50" y="118" textAnchor="end" className="fill-current text-[8.8px] font-semibold">P₁</text>
        <text x="50" y="138" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-semibold">Pᵣ</text>

        <text x="95" y="99" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">Consumer</text>
        <text x="95" y="128" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8px] font-bold">Producer</text>
        <text x="152" y="102" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8px] font-bold">DWL</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Unit Subsidy */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Unit Subsidy (Vertical Shift Down)
        </text>
        {/* Producer gain (amber) & Consumer gain (green) */}
        <rect x="322" y="84" width="124" height="24" className="fill-[#D97706]/18 dark:fill-[#FFD60A]/22" />
        <rect x="322" y="108" width="124" height="28" className="fill-[#248A3D]/18 dark:fill-[#30D158]/22" />

        <line x1="322" y1="188" x2="528" y2="188" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="188" x2="322" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="216" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price</text>

        {/* D, S1, S1-sub */}
        <line x1="336" y1="44" x2="508" y2="182" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <line x1="334" y1="176" x2="495" y2="42" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" />
        <line x1="384" y1="186" x2="514" y2="79" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />

        <text x="511" y="183" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">D</text>
        <text x="498" y="44" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">S₁</text>
        <text x="516" y="81" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">S−sub</text>

        {/* Vertical projections at Q1 and Q2 */}
        <line x1="416" y1="108" x2="416" y2="188" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="446" y1="84" x2="446" y2="188" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="413" y="200" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">Q₁</text>
        <text x="448" y="200" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">Q₂</text>

        <text x="315" y="87" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-semibold">Pₚ</text>
        <text x="315" y="111" textAnchor="end" className="fill-current text-[8.8px] font-semibold">P₁</text>
        <text x="315" y="139" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-semibold">P₂</text>

        <text x="372" y="100" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.2px] font-bold">Producer gain</text>
        <text x="372" y="126" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.2px] font-bold">Consumer gain</text>
      </svg>
    </DiagramFrame>
  );
}

/** 6. Positive & Negative Consumption Externalities with DWL Triangles */
function ExternalitiesDwlDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ext-arr-${uid}`;

  return (
    <DiagramFrame
      title="Welfare Loss Illustration: Merit (Under-Consumption) & Demerit (Over-Consumption)"
      caption="Visual extension preview of deadweight welfare loss (DWL) caused by imperfect information in merit/demerit goods. Note: formal MSC/MSB/MEC/MEB externality theory is formally examined at A2 Level (Topic 7.4)."
    >
      <svg
        viewBox="0 0 560 232"
        className="w-full h-auto"
        role="img"
        aria-label="Positive consumption externality showing under-consumption deadweight loss and negative consumption externality showing over-consumption deadweight loss"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Positive externality / Merit good under-consumption */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Merit Good / Under-Consumption (DWL)
        </text>
        {/* DWL triangle: (Qm=136, y=126) -> (Qm on MSB=136, y=82) -> (Q*=162, y=104) */}
        <polygon points="136,126 136,82 162,104" className="fill-[#248A3D]/25 dark:fill-[#30D158]/30" />

        <line x1="56" y1="186" x2="248" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="186" x2="56" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[10px] font-medium">Costs / Benefits</text>

        {/* Supply (MPC=MSC), MPB, MSB */}
        <line x1="68" y1="182" x2="232" y2="48" className="stroke-current opacity-85" strokeWidth="2" />
        <line x1="68" y1="68" x2="210" y2="186" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <line x1="100" y1="52" x2="238" y2="167" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />

        <text x="234" y="49" className="fill-current text-[8.5px] font-bold">S</text>
        <text x="208" y="198" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.2px] font-bold">MPB</text>
        <text x="239" y="178" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.2px] font-bold">MSB</text>

        {/* Qm and Q* */}
        <line x1="136" y1="82" x2="136" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="162" y1="104" x2="162" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="134" y="199" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Qₘ</text>
        <text x="164" y="199" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">Q*</text>
        <text x="150" y="83" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">DWL</text>
        <text x="112" y="174" textAnchor="middle" className="fill-current opacity-65 text-[8px]">Under-consumed</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Negative externality / Demerit good over-consumption */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Demerit Good / Over-Consumption (DWL)
        </text>
        {/* DWL triangle: (Q*=402, y=126) -> (Qm=428, y=104) -> (Qm on MSB=428, y=148) */}
        <polygon points="402,126 428,104 428,148" className="fill-[#DC2626]/24 dark:fill-[#FF6961]/30" />

        <line x1="322" y1="186" x2="528" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="186" x2="322" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Costs / Benefits</text>

        {/* Supply (MPC=MSC), MPB, MSB */}
        <line x1="334" y1="182" x2="500" y2="45" className="stroke-current opacity-85" strokeWidth="2" />
        <line x1="364" y1="52" x2="504" y2="168" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <line x1="332" y1="68" x2="474" y2="186" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />

        <text x="502" y="46" className="fill-current text-[8.5px] font-bold">S</text>
        <text x="506" y="176" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.2px] font-bold">MPB</text>
        <text x="472" y="198" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.2px] font-bold">MSB</text>

        {/* Q* and Qm */}
        <line x1="402" y1="126" x2="402" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="428" y1="104" x2="428" y2="186" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 3" />
        <text x="400" y="199" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">Q*</text>
        <text x="430" y="199" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">Qₘ</text>
        <text x="438" y="135" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">DWL</text>
        <text x="380" y="174" textAnchor="middle" className="fill-current opacity-65 text-[8px]">Over-consumed</text>
      </svg>
    </DiagramFrame>
  );
}

/** 7. Open-Economy Circular Flow of Income */
function CircularFlowDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowB = `cf-b-${uid}`;
  const arrowG = `cf-g-${uid}`;
  const arrowR = `cf-r-${uid}`;

  return (
    <DiagramFrame
      title="Open-Economy Circular Flow of Income (Injections & Leakages)"
      caption="Macroeconomic equilibrium occurs when planned injections (J = I + G + X) equal planned leakages/withdrawals (W = S + T + M). Note: the multiplier is NOT required at AS Level."
    >
      <svg
        viewBox="0 0 560 230"
        className="w-full h-auto"
        role="img"
        aria-label="Open economy circular flow of income with households, firms, injections, and leakages"
      >
        <defs>
          <marker id={arrowB} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id={arrowG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id={arrowR} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Core boxes: Households (left) & Firms (right) */}
        <rect x="44" y="84" width="130" height="58" rx="10" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/18 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <text x="109" y="109" textAnchor="middle" className="fill-current text-[11px] font-bold">Households</text>
        <text x="109" y="125" textAnchor="middle" className="fill-current opacity-65 text-[8.5px]">Factor owners</text>

        <rect x="386" y="84" width="130" height="58" rx="10" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/18 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <text x="451" y="109" textAnchor="middle" className="fill-current text-[11px] font-bold">Firms</text>
        <text x="451" y="125" textAnchor="middle" className="fill-current opacity-65 text-[8.5px]">Producers</text>

        {/* Inner core arrows */}
        <path d="M174,98 L382,98" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.9" markerEnd={`url(#${arrowB})`} />
        <text x="280" y="90" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.2px] font-semibold">
          Consumer spending (C) on goods & services
        </text>

        <path d="M386,128 L178,128" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.9" markerEnd={`url(#${arrowB})`} />
        <text x="280" y="143" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.2px] font-semibold">
          Factor incomes (wages, rent, interest, profit)
        </text>

        {/* Leakages (bottom, red) */}
        <rect x="172" y="176" width="216" height="36" rx="8" className="fill-[#DC2626]/10 dark:fill-[#FF6961]/15 stroke-[#DC2626]/70 dark:stroke-[#FF6961]/70" strokeWidth="1.4" />
        <text x="280" y="191" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.2px] font-bold">
          Leakages / Withdrawals (W)
        </text>
        <text x="280" y="204" textAnchor="middle" className="fill-current text-[8.6px]">
          Savings (S) · Taxation (T) · Imports (M)
        </text>
        <path d="M109,142 L109,194 L168,194" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.7" markerEnd={`url(#${arrowR})`} />

        {/* Injections (top, green) */}
        <rect x="172" y="16" width="216" height="36" rx="8" className="fill-[#248A3D]/10 dark:fill-[#30D158]/15 stroke-[#248A3D]/70 dark:stroke-[#30D158]/70" strokeWidth="1.4" />
        <text x="280" y="31" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">
          Injections (J)
        </text>
        <text x="280" y="44" textAnchor="middle" className="fill-current text-[8.6px]">
          Investment (I) · Gov. spending (G) · Exports (X)
        </text>
        <path d="M388,34 L451,34 L451,80" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.7" markerEnd={`url(#${arrowG})`} />

        {/* Equilibrium badge */}
        <text x="280" y="116" textAnchor="middle" className="fill-current opacity-80 text-[8.8px] font-semibold">
          Equilibrium: I + G + X = S + T + M
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 8. AD/AS Model: Keynesian 3-Section LRAS & Classical Supply-Side Shift */
function AdAsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ad-arr-${uid}`;
  const arrowG = `ad-arrg-${uid}`;

  return (
    <DiagramFrame
      title="AD/AS Equilibrium: Keynesian 3-Section AS & Long-Run Supply-Side Shift"
      caption="Left: in the elastic spare-capacity range (AD₁→AD₂), real GDP rises with little inflation; near full capacity (AD₂→AD₃), inflation accelerates. Right: supply-side policy shifts LRAS rightward, raising Yfe and lowering price level."
    >
      <svg
        viewBox="0 0 560 232"
        className="w-full h-auto"
        role="img"
        aria-label="Keynesian three-section LRAS curve with aggregate demand shifts and classical vertical LRAS shift"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrowG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>

        {/* Left panel: Keynesian 3-section AS */}
        <text x="148" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Keynesian LRAS & AD Shifts
        </text>
        <line x1="56" y1="186" x2="248" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="186" x2="56" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Real GDP (Y)</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[10px] font-medium">Price Level (PL)</text>

        {/* 3-section Keynesian LRAS */}
        <path d="M62,150 L146,150 Q196,150 208,108 L208,46" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        <text x="212" y="52" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">LRAS</text>

        {/* AD1, AD2, AD3 */}
        <line x1="78" y1="100" x2="146" y2="180" className="stroke-[#0071E3]/75 dark:stroke-[#0A84FF]/75" strokeWidth="1.9" />
        <text x="74" y="96" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.3px] font-bold">AD₁</text>

        <line x1="128" y1="68" x2="222" y2="178" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="128" y="62" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.3px] font-bold">AD₂</text>

        <line x1="170" y1="44" x2="246" y2="132" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
        <text x="168" y="39" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.3px] font-bold">AD₃</text>

        {/* Yfe label */}
        <line x1="208" y1="108" x2="208" y2="186" className="stroke-current opacity-30" strokeWidth="1" strokeDasharray="3 3" />
        <text x="208" y="199" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">Yfe</text>
        <text x="98" y="164" textAnchor="middle" className="fill-current opacity-60 text-[7.8px]">spare capacity</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Classical vertical LRAS + Supply-side shift */}
        <text x="422" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Supply-Side Policy (LRAS Shift)
        </text>
        <line x1="322" y1="186" x2="528" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="186" x2="322" y2="28" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Real GDP (Y)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price Level (PL)</text>

        {/* LRAS1 & LRAS2 */}
        <line x1="406" y1="46" x2="406" y2="186" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <line x1="458" y1="46" x2="458" y2="186" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <text x="406" y="41" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">LRAS₁</text>
        <text x="458" y="41" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">LRAS₂</text>

        {/* AD */}
        <line x1="342" y1="48" x2="508" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <text x="512" y="179" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">AD</text>

        {/* Equilibrium projections */}
        <line x1="322" y1="97" x2="406" y2="97" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="322" y1="138" x2="458" y2="138" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="406" cy="97" r="3.4" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <circle cx="458" cy="138" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />

        <text x="315" y="100" textAnchor="end" className="fill-current text-[8.8px] font-semibold">PL₁</text>
        <text x="315" y="141" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-semibold">PL₂</text>
        <text x="406" y="199" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">Y₁</text>
        <text x="458" y="199" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">Y₂</text>

        {/* Shift arrow */}
        <line x1="414" y1="62" x2="451" y2="62" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" markerEnd={`url(#${arrowG})`} />
      </svg>
    </DiagramFrame>
  );
}

/** 9. Import Tariff & Import Quota */
function TariffQuotaDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `tq-arr-${uid}`;

  return (
    <DiagramFrame
      title="Protectionism: Import Tariff vs Import Quota"
      caption="Left: tariff raises world price Sw→Sw+t, cutting imports from Q₄−Q₁ to Q₃−Q₂, raising government revenue (blue), and creating two DWL triangles (red). Right: quota fixes import volume, shifting effective supply rightwards without guaranteed government revenue."
    >
      <svg
        viewBox="0 0 560 232"
        className="w-full h-auto"
        role="img"
        aria-label="Import tariff showing government revenue and deadweight loss triangles compared to an import quota"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left: Tariff */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Import Tariff
        </text>
        {/* Tariff revenue rectangle & two DWL triangles */}
        <rect x="116" y="114" width="60" height="28" className="fill-[#0071E3]/22 dark:fill-[#0A84FF]/28" />
        <polygon points="88,142 116,142 116,114" className="fill-[#DC2626]/24 dark:fill-[#FF6961]/30" />
        <polygon points="176,142 204,142 176,114" className="fill-[#DC2626]/24 dark:fill-[#FF6961]/30" />

        <line x1="56" y1="186" x2="248" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="56" y1="186" x2="56" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="152" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[10px] font-medium">Price</text>

        {/* Sdom and Ddom */}
        <line x1="62" y1="168" x2="182" y2="48" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <line x1="110" y1="48" x2="230" y2="168" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="184" y="49" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">Sdom</text>
        <text x="232" y="170" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">D</text>

        {/* World supply lines */}
        <line x1="56" y1="142" x2="235" y2="142" className="stroke-current opacity-70" strokeWidth="1.7" />
        <line x1="56" y1="114" x2="235" y2="114" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.9" />
        <text x="50" y="145" textAnchor="end" className="fill-current text-[8.5px] font-semibold">Pw</text>
        <text x="50" y="117" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8px] font-bold">Pw+t</text>

        {/* Q1 Q2 Q3 Q4 */}
        <line x1="88" y1="142" x2="88" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="116" y1="114" x2="116" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="176" y1="114" x2="176" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="204" y1="142" x2="204" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="88" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₁</text>
        <text x="116" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₂</text>
        <text x="176" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₃</text>
        <text x="204" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₄</text>

        <text x="146" y="131" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8px] font-bold">Tax Rev</text>
        <text x="103" y="153" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[7px] font-bold">DWL</text>
        <text x="189" y="153" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[7px] font-bold">DWL</text>

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Quota */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Import Quota (Fixed Volume)
        </text>
        <rect x="386" y="114" width="58" height="28" className="fill-[#D97706]/20 dark:fill-[#FFD60A]/26" />

        <line x1="322" y1="186" x2="528" y2="186" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="322" y1="186" x2="322" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="425" y="213" textAnchor="middle" className="fill-current text-[10px] font-medium">Quantity</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[10px] font-medium">Price</text>

        <line x1="330" y1="168" x2="450" y2="48" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        {/* Sdom + quota parallel shifted right */}
        <line x1="358" y1="142" x2="416" y2="142" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.9" strokeDasharray="4 2" />
        <line x1="416" y1="142" x2="508" y2="50" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" />
        <line x1="378" y1="48" x2="498" y2="168" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />

        <text x="452" y="49" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">Sdom</text>
        <text x="488" y="44" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8px] font-bold">S+quota</text>
        <text x="500" y="170" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">D</text>

        <line x1="322" y1="142" x2="505" y2="142" className="stroke-current opacity-45" strokeWidth="1.2" />
        <line x1="322" y1="114" x2="444" y2="114" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.4" strokeDasharray="4 2" />
        <text x="315" y="145" textAnchor="end" className="fill-current text-[8.5px] font-semibold">Pw</text>
        <text x="315" y="117" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">Pq</text>

        <line x1="386" y1="114" x2="386" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="444" y1="114" x2="444" y2="186" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="386" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₂</text>
        <text x="444" y="198" textAnchor="middle" className="fill-current text-[8px]">Q₃</text>

        <rect x="394" y="121" width="42" height="12" rx="3" className="fill-[#FAFAFC]/90 dark:fill-zinc-950/90" />
        <text x="415" y="130" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[7.5px] font-bold">Quota Rent</text>
      </svg>
    </DiagramFrame>
  );
}

/** 10. Floating Exchange Rate: Appreciation & Depreciation */
function FloatingFxDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `fx-arr-${uid}`;
  const arrowG = `fx-arrg-${uid}`;
  const arrowR = `fx-arrr-${uid}`;

  return (
    <DiagramFrame
      title="Floating Exchange Rate Determination: Appreciation & Depreciation"
      caption="Left: higher demand for domestic currency (exports, FDI, interest rates) shifts D₁→D₂ causing appreciation (ER₁→ER₂). Right: higher supply (imports, capital outflow) shifts S₁→S₂ causing depreciation (ER₁→ER₂)."
    >
      <svg
        viewBox="0 0 560 225"
        className="w-full h-auto"
        role="img"
        aria-label="Floating exchange rate diagram showing appreciation from demand shift and depreciation from supply shift"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrowG} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id={arrowR} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: Appreciation */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Appreciation (Rise in Demand)
        </text>
        <line x1="62" y1="184" x2="248" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="62" y1="184" x2="62" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="155" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Quantity of Currency ($)</text>
        <text x="20" y="108" textAnchor="middle" transform="rotate(-90 20 108)" className="fill-current text-[9.5px] font-medium">Price of $ in €</text>

        <line x1="76" y1="176" x2="225" y2="45" className="stroke-current opacity-75" strokeWidth="2" />
        <line x1="78" y1="60" x2="188" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <line x1="126" y1="60" x2="236" y2="176" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="228" y="48" className="fill-current text-[9px] font-bold">S</text>
        <text x="191" y="177" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-bold">D₁</text>
        <text x="240" y="177" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">D₂</text>

        <line x1="62" y1="118" x2="138" y2="118" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="62" y1="96" x2="163" y2="96" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="54" y="121" textAnchor="end" className="fill-current text-[9px]">ER₁</text>
        <text x="54" y="99" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">ER₂</text>
        <line x1="116" y1="74" x2="144" y2="74" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" markerEnd={`url(#${arrowG})`} />

        {/* Divider */}
        <line x1="278" y1="22" x2="278" y2="205" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Depreciation */}
        <text x="422" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Depreciation (Rise in Supply)
        </text>
        <line x1="330" y1="184" x2="528" y2="184" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <line x1="330" y1="184" x2="330" y2="30" className="stroke-current opacity-70" strokeWidth="1.4" markerEnd={`url(#${arrowId})`} />
        <text x="429" y="210" textAnchor="middle" className="fill-current text-[9.5px] font-medium">Quantity of Currency ($)</text>
        <text x="296" y="108" textAnchor="middle" transform="rotate(-90 296 108)" className="fill-current text-[9.5px] font-medium">Price of $ in €</text>

        <line x1="348" y1="48" x2="498" y2="176" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <line x1="338" y1="158" x2="462" y2="42" className="stroke-current opacity-75" strokeWidth="2" />
        <line x1="388" y1="172" x2="514" y2="54" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <text x="502" y="179" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">D</text>
        <text x="464" y="44" className="fill-current text-[8.8px] font-bold">S₁</text>
        <text x="516" y="56" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">S₂</text>

        <line x1="330" y1="100" x2="404" y2="100" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="330" y1="126" x2="436" y2="126" className="stroke-current opacity-35" strokeWidth="1" strokeDasharray="3 3" />
        <text x="322" y="103" textAnchor="end" className="fill-current text-[9px]">ER₁</text>
        <text x="322" y="129" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">ER₂</text>
        <line x1="428" y1="74" x2="458" y2="74" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" markerEnd={`url(#${arrowR})`} />
      </svg>
    </DiagramFrame>
  );
}

export function EconomicsDiagram({ id }: EconomicsDiagramProps) {
  if (id.startsWith('econ-a2-')) {
    return <EconomicsA2Diagram id={id as EconomicsA2DiagramId} />;
  }
  switch (id) {
    case 'econ-ppc-shifts':
      return <PpcShiftsDiagram />;
    case 'econ-sd-surplus':
      return <SdSurplusDiagram />;
    case 'econ-elasticity-slopes':
      return <ElasticitySlopesDiagram />;
    case 'econ-price-controls':
      return <PriceControlsDiagram />;
    case 'econ-tax-subsidy':
      return <TaxSubsidyDiagram />;
    case 'econ-externalities-dwl':
      return <ExternalitiesDwlDiagram />;
    case 'econ-circular-flow':
      return <CircularFlowDiagram />;
    case 'econ-ad-as':
      return <AdAsDiagram />;
    case 'econ-tariff-quota':
      return <TariffQuotaDiagram />;
    case 'econ-floating-fx':
      return <FloatingFxDiagram />;
  }
}
