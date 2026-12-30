import { useId } from 'react';
import type { MathsDiagramId } from '../../types/caie';

interface MathsDiagramProps {
  id: MathsDiagramId;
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

function samplePath(
  xStart: number,
  xEnd: number,
  steps: number,
  fn: (t: number) => [number, number]
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = xStart + ((xEnd - xStart) * i) / steps;
    const [x, y] = fn(t);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z);
}

/** 1.1 Quadratics: Discriminant Cases & Completed-Square Vertex */
function QuadraticDiscriminantDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `quad-arr-${uid}`;

  const p1 = samplePath(-1.85, 1.85, 36, (t) => [92 + t * 28, 146 - (t * t - 1.44) * 24]);
  const p2 = samplePath(-1.6, 1.6, 32, (t) => [295 + t * 28, 146 - t * t * 30]);
  const p3 = samplePath(-1.45, 1.45, 32, (t) => [495 + t * 28, 122 - t * t * 30]);

  return (
    <DiagramFrame
      title="Discriminant b² − 4ac, Real Roots & Parabola Inequality Intervals"
      caption="For a > 0: b² − 4ac > 0 gives two distinct roots (inner region f(x) < 0, outer tails f(x) > 0); b² − 4ac = 0 gives a tangent repeated root; b² − 4ac < 0 means the vertex sits above the x-axis with no real roots."
    >
      <svg
        viewBox="0 0 600 230"
        className="w-full h-auto"
        role="img"
        aria-label="Three quadratic parabolas showing b squared minus 4ac greater than zero, equal to zero, and less than zero"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Panel 1: Δ > 0 */}
        <text x="95" y="20" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">
          b² − 4ac &gt; 0 (2 distinct roots)
        </text>
        <line x1="22" y1="146" x2="174" y2="146" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="92" y1="194" x2="92" y2="44" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="3 3" />
        {/* Shaded inner interval α < x < β where f(x) < 0 */}
        <path
          d={`${samplePath(-1.2, 1.2, 24, (t) => [92 + t * 28, 146 - (t * t - 1.44) * 24])} L125.6,146 L58.4,146 Z`}
          className="fill-[#0071E3]/14 dark:fill-[#0A84FF]/20"
        />
        <path d={p1} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <circle cx="58.4" cy="146" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="125.6" cy="146" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="51" y="160" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">α</text>
        <text x="133" y="160" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">β</text>
        <circle cx="92" cy="180.6" r="3.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="92" y="195" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">Vertex (h, k)</text>
        <text x="92" y="214" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">f(x) &lt; 0 for α &lt; x &lt; β</text>

        <line x1="196" y1="16" x2="196" y2="215" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Panel 2: Δ = 0 */}
        <text x="295" y="20" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">
          b² − 4ac = 0 (repeated root)
        </text>
        <line x1="216" y1="146" x2="376" y2="146" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="295" y1="194" x2="295" y2="44" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="3 3" />
        <path d={p2} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.3" />
        <circle cx="295" cy="146" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="295" y="162" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">x = −b / (2a)</text>
        <text x="295" y="179" textAnchor="middle" className="fill-current opacity-75 text-[9px]">Tangent to x-axis</text>
        <text x="295" y="214" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">f(x) ≥ 0 for all real x</text>

        <line x1="396" y1="16" x2="396" y2="215" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Panel 3: Δ < 0 */}
        <text x="495" y="20" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">
          b² − 4ac &lt; 0 (no real roots)
        </text>
        <line x1="416" y1="146" x2="578" y2="146" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="495" y1="194" x2="495" y2="44" className="stroke-current opacity-25" strokeWidth="1" strokeDasharray="3 3" />
        <path d={p3} fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.3" />
        <circle cx="495" cy="122" r="3.4" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="495" y="137" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">k &gt; 0</text>
        <text x="495" y="164" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-semibold">Never meets x-axis</text>
        <text x="495" y="214" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">Positive definite (f(x) &gt; 0 ∀x)</text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.2 Functions: Inverse Reflection Across y = x & Composite Mapping */
function FunctionsInverseDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `fn-arr-${uid}`;
  const arrowB = `fn-arrb-${uid}`;

  // Plot f(x) = x^2 + 1 for x >= 0 and its inverse f^-1(x) = sqrt(x - 1) for x >= 1
  // Origin at (105, 175), scale: 1 unit = 28px
  const ox = 105;
  const oy = 175;
  const sc = 28;
  const fCurve = samplePath(0, 2.02, 28, (t) => [ox + t * sc, oy - (t * t + 1) * sc]);
  const invCurve = samplePath(0, 2.02, 28, (t) => [ox + (t * t + 1) * sc, oy - t * sc]);

  return (
    <DiagramFrame
      title="One-One Inverse Reflection in y = x & Composite Function Mapping fg(x)"
      caption="Left: Reflecting f(x) = x² + 1 (domain x ≥ 0) across y = x swaps (x, y) → (y, x), forcing Domain(f⁻¹) = Range(f) = [1, ∞). Right: fg exists only if Range(g) ⊆ Domain(f)."
    >
      <svg
        viewBox="0 0 600 235"
        className="w-full h-auto"
        role="img"
        aria-label="Graph of one-one function f and its inverse reflected across y equals x, plus composite function mapping diagram"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
          <marker id={arrowB} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Left panel: Reflection in y = x */}
        <text x="155" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Reflection Across Mirror Line y = x
        </text>
        <line x1="42" y1={oy} x2="290" y2={oy} className="stroke-current opacity-65" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />
        <line x1={ox} y1="210" x2={ox} y2="30" className="stroke-current opacity-65" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />
        <text x="295" y={oy + 3} className="fill-current text-[9.5px] font-semibold">x</text>
        <text x={ox + 8} y="36" className="fill-current text-[9.5px] font-semibold">y</text>

        {/* y = x mirror line */}
        <line x1="75" y1="205" x2="245" y2="35" className="stroke-current opacity-40" strokeWidth="1.3" strokeDasharray="5 3" />
        <text x="249" y="38" className="fill-current opacity-65 text-[9.5px] font-semibold">y = x</text>

        {/* Curve f(x) */}
        <path d={fCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <text x="176" y="42" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">f(x) = x² + 1 (x ≥ 0)</text>

        {/* Inverse f^-1(x) */}
        <path d={invCurve} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
        <text x="218" y="138" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">f⁻¹(x) = √(x − 1)</text>

        {/* Mirror point pair (1, 2) and (2, 1) */}
        <line x1={ox + 1 * sc} y1={oy - 2 * sc} x2={ox + 2 * sc} y2={oy - 1 * sc} className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx={ox} cy={oy - sc} r="3.2" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x={ox - 7} y={oy - sc + 3} textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.8px] font-semibold">(0, 1)</text>
        <circle cx={ox + sc} cy={oy} r="3.2" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x={ox + sc} y={oy + 13} textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-semibold">(1, 0)</text>
        <circle cx={ox + sc} cy={oy - 2 * sc} r="3.3" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x={ox + sc - 6} y={oy - 2 * sc - 4} textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">(1, 2)</text>
        <circle cx={ox + 2 * sc} cy={oy - sc} r="3.3" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x={ox + 2 * sc + 8} y={oy - sc + 3} className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-semibold">(2, 1)</text>

        {/* Divider */}
        <line x1="316" y1="16" x2="316" y2="220" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Composite fg(x) */}
        <text x="458" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Composite Function fg(x) = f(g(x))
        </text>
        <rect x="336" y="72" width="60" height="84" rx="16" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/18 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
        <text x="366" y="62" textAnchor="middle" className="fill-current text-[9px] font-semibold">Domain of g</text>
        <text x="366" y="118" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[12px] font-bold">x</text>

        <rect x="430" y="62" width="66" height="104" rx="18" className="fill-[#D97706]/10 dark:fill-[#FFD60A]/15 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.6" />
        <text x="463" y="52" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">Range(g) ⊆ Dom(f)</text>
        <text x="463" y="118" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[12px] font-bold">g(x)</text>

        <rect x="528" y="72" width="62" height="84" rx="16" className="fill-[#248A3D]/10 dark:fill-[#30D158]/18 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
        <text x="559" y="62" textAnchor="middle" className="fill-current text-[9px] font-semibold">Range of fg</text>
        <text x="559" y="118" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[11.5px] font-bold">f(g(x))</text>

        <path d="M396,105 Q413,92 428,105" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd={`url(#${arrowB})`} />
        <text x="412" y="90" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">g first</text>
        <path d="M496,105 Q512,92 526,105" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd={`url(#${arrowB})`} />
        <text x="511" y="90" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">f second</text>

        <path d="M366,162 Q463,196 557,162" fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.8" strokeDasharray="4 3" markerEnd={`url(#${arrowId})`} />
        <text x="463" y="196" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">
          Combined map fg: apply g FIRST, then f
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.2 Functions: Graph Transformations Reference */
function FunctionsTransformsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `tr-arr-${uid}`;

  // Base curve f(x) centered at x=0, peak at (0, 2)
  const baseL = (ox: number, oy: number) =>
    samplePath(-1.8, 1.8, 30, (t) => [ox + t * 34, oy - Math.exp(-t * t * 1.1) * 46]);
  const shiftUp = samplePath(-1.8, 1.8, 30, (t) => [145 + t * 34, 165 - (Math.exp(-t * t * 1.1) * 46 + 34)]);
  const shiftLeft = samplePath(-1.8, 1.8, 30, (t) => [145 + (t - 0.8) * 34, 165 - Math.exp(-t * t * 1.1) * 46]);
  const stretchY = samplePath(-1.8, 1.8, 30, (t) => [450 + t * 34, 175 - Math.exp(-t * t * 1.1) * 86]);
  const stretchX = samplePath(-1.8, 1.8, 30, (t) => [450 + (t / 2) * 34, 175 - Math.exp(-t * t * 1.1) * 46]);

  return (
    <DiagramFrame
      title="Graph Transformations: Vertical vs Horizontal (y vs x Intuition)"
      caption="Left: y = f(x) + a shifts UP by a; y = f(x + a) shifts LEFT by a (same output happens at x − a). Right: y = af(x) stretches vertically by factor a; y = f(ax) compresses horizontally by factor 1/a."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Graph transformations showing translations f(x)+a and f(x+a) alongside stretches a f(x) and f(ax)"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Translations */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Translations: f(x) + a vs f(x + a)
        </text>
        <line x1="35" y1="165" x2="265" y2="165" className="stroke-current opacity-60" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />
        <line x1="145" y1="192" x2="145" y2="34" className="stroke-current opacity-60" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />

        <path d={baseL(145, 165)} fill="none" className="stroke-current opacity-40" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="180" y="140" className="fill-current opacity-60 text-[9px] font-semibold">y = f(x)</text>

        <path d={shiftUp} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <text x="195" y="72" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">f(x) + a (↑ a)</text>

        <path d={shiftLeft} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.3" />
        <text x="82" y="102" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">f(x + a) (← a)</text>

        <text x="148" y="210" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">
          Inside brackets (x) moves OPPOSITE to the sign
        </text>

        <line x1="298" y1="16" x2="298" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Stretches */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Stretches: a f(x) vs f(ax) (for a = 2)
        </text>
        <line x1="335" y1="175" x2="570" y2="175" className="stroke-current opacity-60" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />
        <line x1="450" y1="196" x2="450" y2="34" className="stroke-current opacity-60" strokeWidth="1.3" markerEnd={`url(#${arrowId})`} />

        <path d={baseL(450, 175)} fill="none" className="stroke-current opacity-40" strokeWidth="1.8" strokeDasharray="4 3" />
        <path d={stretchY} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.3" />
        <text x="505" y="74" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">2f(x) (y × 2)</text>

        <path d={stretchX} fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2.3" />
        <text x="502" y="146" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">f(2x) (x × 1/2)</text>

        <text x="450" y="210" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">
          Reflections: −f(x) flips in x-axis; f(−x) flips in y-axis
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.3 Coordinate Geometry: Perpendicular Lines & Circle Tangent / Bisector */
function CoordinateCircleDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `cg-arr-${uid}`;

  return (
    <DiagramFrame
      title="Perpendicular Bisector & Circle Geometry: (x − a)² + (y − b)² = r²"
      caption="Left: The perpendicular bisector passes through midpoint M with gradient m₂ = −1/m₁. Right: Radius CT is perpendicular to the tangent at T, and the perpendicular from C to chord PQ bisects PQ."
    >
      <svg
        viewBox="0 0 600 235"
        className="w-full h-auto"
        role="img"
        aria-label="Perpendicular bisector through midpoint M and circle geometry showing radius perpendicular to tangent"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Line segment & perpendicular bisector */}
        <text x="145" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Gradient, Midpoint &amp; m₁m₂ = −1
        </text>
        <line x1="36" y1="188" x2="265" y2="188" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="48" y1="200" x2="48" y2="34" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* Segment AB from (78, 152) to (222, 80) */}
        <line x1="78" y1="152" x2="222" y2="80" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        {/* Right triangle showing Δx, Δy */}
        <line x1="78" y1="152" x2="222" y2="152" className="stroke-current opacity-35" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="222" y1="152" x2="222" y2="80" className="stroke-current opacity-35" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="150" y="164" textAnchor="middle" className="fill-current opacity-70 text-[9px]">Δx = x₂ − x₁</text>
        <text x="230" y="122" className="fill-current opacity-70 text-[9px]">Δy = y₂ − y₁</text>

        {/* Perpendicular bisector through M(150, 116), slope of AB = -0.5, perp slope = 2 (in screen coords dy/dx = 2 -> goes (112, 40) to (188, 192)) */}
        <line x1="112" y1="40" x2="182" y2="180" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        {/* Right angle box at M(150, 116) */}
        <path d="M158,112 L162,120 L154,124" fill="none" className="stroke-current opacity-75" strokeWidth="1.2" />

        <circle cx="78" cy="152" r="3.5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="69" y="165" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.2px] font-bold">A(x₁, y₁)</text>
        <circle cx="222" cy="80" r="3.5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="224" y="70" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.2px] font-bold">B(x₂, y₂)</text>
        <circle cx="150" cy="116" r="3.6" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="142" y="108" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">M</text>
        <text x="128" y="48" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">⊥ bisector (m₂ = −1/m₁)</text>

        <line x1="296" y1="16" x2="296" y2="215" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Circle centre (a, b), radius r, tangent */}
        <text x="452" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Circle: Centre C(a, b) &amp; Tangent ⊥ Radius
        </text>
        <circle cx="430" cy="118" r="64" className="fill-[#0071E3]/8 dark:fill-[#0A84FF]/12 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        {/* Centre C(430, 118) */}
        <circle cx="430" cy="118" r="3.6" className="fill-current" />
        <text x="422" y="129" textAnchor="end" className="fill-current text-[9.5px] font-bold">C(a, b)</text>

        {/* Point T on circle at 30 deg above horizontal: cos 30 = 0.866, sin 30 = 0.5 -> T = (485.4, 86) */}
        <line x1="430" y1="118" x2="485.4" y2="86" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="454" y="96" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">r</text>

        {/* Tangent at T: perpendicular to CT */}
        <line x1="454" y1="31.5" x2="520" y2="146" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <circle cx="485.4" cy="86" r="3.6" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="496" y="83" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">T</text>
        <text x="530" y="142" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">Tangent</text>

        {/* Right angle symbol at T */}
        <path d="M477,90.8 L482,99.5 L490.4,94.7" fill="none" className="stroke-current opacity-80" strokeWidth="1.2" />

        {/* Chord at bottom of circle */}
        <line x1="382" y1="160" x2="478" y2="160" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
        <line x1="430" y1="118" x2="430" y2="160" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.3" strokeDasharray="3 2" />
        <rect x="430" y="153" width="7" height="7" fill="none" className="stroke-current opacity-70" strokeWidth="1.1" />
        <text x="430" y="198" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-semibold">
          ⊥ from C bisects chord
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.4 Circular Measure: Radian, Arc, Sector & Segment */
function CircularMeasureDiagram() {
  // Circle sector centered at O(155, 165), r = 112, angle theta = 62 deg -> radians ~ 1.082
  const ox = 155;
  const oy = 170;
  const r = 112;
  const a1 = -62 * (Math.PI / 180);
  const p2x = ox + r * Math.cos(a1); // 155 + 52.6 = 207.6
  const p2y = oy + r * Math.sin(a1); // 170 - 98.9 = 71.1
  const p1x = ox + r; // 267
  const p1y = oy;

  return (
    <DiagramFrame
      title="Radian Definition, Arc Length s = rθ, Sector A = ½r²θ & Segment Area"
      caption="Left: 1 radian subtends an arc equal to radius r (so π rad = 180°). Right: Subtracting triangle OAB (area ½r² sin θ) from sector OAB (area ½r²θ) leaves the minor segment area ½r²(θ − sin θ) — always keep calculator in RAD mode."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Circle sector with radius r, angle theta in radians, arc length s equals r theta, and shaded minor segment"
      >
        {/* Left: Sector geometry */}
        <text x="155" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Sector OAB (θ in radians)
        </text>
        <path
          d={`M${ox},${oy} L${p1x},${p1y} A${r},${r} 0 0,0 ${p2x.toFixed(1)},${p2y.toFixed(1)} Z`}
          className="fill-[#0071E3]/12 dark:fill-[#0A84FF]/18 stroke-[#0071E3] dark:stroke-[#0A84FF]"
          strokeWidth="2.2"
        />
        {/* Angle arc */}
        <path
          d={`M${ox + 34},${oy} A34,34 0 0,0 ${(ox + 34 * Math.cos(a1)).toFixed(1)},${(oy + 34 * Math.sin(a1)).toFixed(1)}`}
          fill="none"
          className="stroke-[#D97706] dark:stroke-[#FFD60A]"
          strokeWidth="1.8"
        />
        <text x={ox + 42} y={oy - 14} className="fill-[#D97706] dark:fill-[#FFD60A] text-[11px] font-bold">θ rad</text>
        <text x={ox - 10} y={oy + 4} textAnchor="end" className="fill-current text-[10px] font-bold">O</text>
        <text x={p1x + 6} y={p1y + 4} className="fill-current text-[10px] font-bold">A</text>
        <text x={p2x - 4} y={p2y - 7} textAnchor="middle" className="fill-current text-[10px] font-bold">B</text>
        <text x={ox + r / 2} y={oy + 14} textAnchor="middle" className="fill-current text-[10px] font-semibold">r</text>
        <text x={(ox + p2x) / 2 - 12} y={(oy + p2y) / 2} className="fill-current text-[10px] font-semibold">r</text>
        <text x="255" y="106" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">Arc s = rθ</text>
        <text x="155" y="206" textAnchor="middle" className="fill-current opacity-80 text-[9.2px]">
          Sector Area = ½r²θ (fraction θ / 2π of πr²)
        </text>

        <line x1="312" y1="16" x2="312" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Sector - Triangle = Shaded Segment */}
        <text x="455" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Minor Segment = Sector − Triangle OAB
        </text>
        {(() => {
          const cx = 365;
          const cy = 170;
          const p2xR = cx + r * Math.cos(a1);
          const p2yR = cy + r * Math.sin(a1);
          const p1xR = cx + r;
          const p1yR = cy;
          return (
            <>
              {/* Triangle fill */}
              <polygon
                points={`${cx},${cy} ${p1xR},${p1yR} ${p2xR.toFixed(1)},${p2yR.toFixed(1)}`}
                className="fill-black/[0.04] dark:fill-white/[0.05] stroke-current opacity-70"
                strokeWidth="1.5"
              />
              {/* Shaded minor segment between chord AB and arc AB */}
              <path
                d={`M${p1xR},${p1yR} A${r},${r} 0 0,0 ${p2xR.toFixed(1)},${p2yR.toFixed(1)} L${p1xR},${p1yR} Z`}
                className="fill-[#248A3D]/25 dark:fill-[#30D158]/28 stroke-[#248A3D] dark:stroke-[#30D158]"
                strokeWidth="2.1"
              />
              <text x={cx + 38} y={cy - 14} className="fill-[#D97706] dark:fill-[#FFD60A] text-[10.5px] font-bold">θ</text>
              <text x={cx + 58} y={cy - 34} textAnchor="middle" className="fill-current opacity-85 text-[9.5px] font-semibold">
                Δ = ½r² sin θ
              </text>
              <text x={p1xR - 1} y={p2yR + 40} className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">
                Segment
              </text>
              <text x="455" y="206" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">
                A<tspan baselineShift="sub" fontSize="6.5">seg</tspan> = ½r²(θ − sin θ)
              </text>
            </>
          );
        })()}
      </svg>
    </DiagramFrame>
  );
}

/** 1.5 Trigonometry: Unit Circle CAST Diagram & Special Triangles */
function TrigCastUnitDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `cast-arr-${uid}`;

  return (
    <DiagramFrame
      title="Unit Circle CAST Quadrants & Exact Special-Angle Triangles"
      caption="Left: All (Q1), Sine (Q2), Tangent (Q3), and Cosine (Q4) are positive by sign of (cos θ, sin θ) on the unit circle. Right: Exact surds from 45°–45°–90° and equilateral-half 30°–60°–90° triangles."
    >
      <svg
        viewBox="0 0 600 245"
        className="w-full h-auto"
        role="img"
        aria-label="Unit circle CAST quadrant diagram with angles and 30-60-90 and 45-45-90 exact value triangles"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Generous-margin unit circle CAST at center (162, 124), r=68 */}
        <line x1="56" y1="124" x2="272" y2="124" className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="162" y1="226" x2="162" y2="22" className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <circle cx="162" cy="124" r="68" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />

        {/* Terminal ray at alpha = 35 deg */}
        <line x1="162" y1="124" x2="217.7" y2="85" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <line x1="217.7" y1="85" x2="217.7" y2="124" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="217.7" cy="85" r="3.4" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="184" y="118" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">α</text>
        <text x="223" y="81" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-semibold">(cos α, sin α)</text>

        {/* Quadrant labels cleanly inside circle; angle rules cleanly outside circle */}
        <text x="184" y="88" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[12px] font-bold">A</text>
        <text x="184" y="100" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">All +</text>

        <text x="136" y="92" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[12px] font-bold">S</text>
        <text x="98" y="62" textAnchor="end" className="fill-current opacity-75 text-[8.2px] font-semibold">180° − α</text>

        <text x="136" y="158" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[12px] font-bold">T</text>
        <text x="98" y="194" textAnchor="end" className="fill-current opacity-75 text-[8.2px] font-semibold">180° + α</text>

        <text x="188" y="158" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[12px] font-bold">C</text>
        <text x="226" y="194" textAnchor="start" className="fill-current opacity-75 text-[8.2px] font-semibold">360° − α</text>

        {/* Outer axis degree/radian marks with generous margins */}
        <text x="162" y="14" textAnchor="middle" className="fill-current text-[9px] font-semibold">90° (π/2)</text>
        <text x="276" y="127" className="fill-current text-[9px] font-semibold">0° / 360°</text>
        <text x="50" y="127" textAnchor="end" className="fill-current text-[9px] font-semibold">180° (π)</text>
        <text x="162" y="239" textAnchor="middle" className="fill-current text-[9px] font-semibold">270° (3π/2)</text>

        <line x1="322" y1="16" x2="322" y2="230" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Two exact triangles */}
        <text x="462" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Exact Value Reference Triangles
        </text>

        {/* 45-45-90 triangle */}
        <polygon points="348,184 428,184 428,104" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <rect x="418" y="174" width="10" height="10" fill="none" className="stroke-current opacity-65" strokeWidth="1.2" />
        <text x="388" y="198" textAnchor="middle" className="fill-current text-[10px] font-bold">1</text>
        <text x="436" y="146" className="fill-current text-[10px] font-bold">1</text>
        <text x="378" y="138" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">√2</text>
        <text x="376" y="178" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">45°</text>
        <text x="424" y="136" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">45°</text>
        <text x="388" y="220" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">π/4 rad</text>

        {/* 30-60-90 triangle */}
        <polygon points="468,184 548,184 468,64" className="fill-[#248A3D]/10 dark:fill-[#30D158]/15 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <rect x="468" y="174" width="10" height="10" fill="none" className="stroke-current opacity-65" strokeWidth="1.2" />
        <text x="508" y="198" textAnchor="middle" className="fill-current text-[10px] font-bold">1</text>
        <text x="458" y="128" textAnchor="end" className="fill-current text-[10px] font-bold">√3</text>
        <text x="518" y="120" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">2</text>
        <text x="473" y="108" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">30°</text>
        <text x="524" y="178" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">60°</text>
        <text x="508" y="220" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">π/6 &amp; π/3 rad</text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.5 Trigonometry: sin x, cos x, tan x Graphs over [0, 2π] */
function TrigGraphsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `tg-arr-${uid}`;

  // Left: sin x and cos x from 0 to 2π mapped to x=[45..275], y0=120, amp=62
  const sinPath = samplePath(0, 2 * Math.PI, 60, (t) => [45 + (t / (2 * Math.PI)) * 230, 120 - Math.sin(t) * 62]);
  const cosPath = samplePath(0, 2 * Math.PI, 60, (t) => [45 + (t / (2 * Math.PI)) * 230, 120 - Math.cos(t) * 62]);

  // Right: tan x with vertical asymptotes at pi/2 and 3pi/2 mapped to x=[345..575], y0=120
  const tanScaleY = 26;
  const tanB1 = samplePath(0, Math.PI / 2 - 0.34, 24, (t) => [345 + (t / (2 * Math.PI)) * 230, 120 - Math.tan(t) * tanScaleY]);
  const tanB2 = samplePath(Math.PI / 2 + 0.34, (3 * Math.PI) / 2 - 0.34, 36, (t) => [345 + (t / (2 * Math.PI)) * 230, 120 - Math.tan(t) * tanScaleY]);
  const tanB3 = samplePath((3 * Math.PI) / 2 + 0.34, 2 * Math.PI, 24, (t) => [345 + (t / (2 * Math.PI)) * 230, 120 - Math.tan(t) * tanScaleY]);

  return (
    <DiagramFrame
      title="Sine, Cosine (Period 2π) & Tangent (Period π) Curves Over [0, 2π]"
      caption="Left: y = sin x (blue) and y = cos x (green) both lie in [−1, 1] with period 2π (360°), shifted by π/2. Right: y = tan x (purple) repeats every π (180°) with vertical asymptotes at π/2 and 3π/2."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Graphs of y equals sin x, y equals cos x, and y equals tan x from 0 to 2 pi"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: sin x & cos x */}
        <text x="160" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          y = sin x and y = cos x
        </text>
        <line x1="38" y1="120" x2="286" y2="120" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="45" y1="196" x2="45" y2="36" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="38" y="61" textAnchor="end" className="fill-current opacity-70 text-[9px]">1</text>
        <text x="38" y="184" textAnchor="end" className="fill-current opacity-70 text-[9px]">−1</text>
        <line x1="45" y1="58" x2="275" y2="58" className="stroke-current opacity-15" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="45" y1="182" x2="275" y2="182" className="stroke-current opacity-15" strokeWidth="1" strokeDasharray="3 3" />

        {/* Ticks pi/2, pi, 3pi/2, 2pi */}
        {[
          { frac: 0.25, label: 'π/2' },
          { frac: 0.5, label: 'π' },
          { frac: 0.75, label: '3π/2' },
          { frac: 1, label: '2π' },
        ].map((t) => {
          const tx = 45 + t.frac * 230;
          return (
            <g key={t.label}>
              <line x1={tx} y1="117" x2={tx} y2="123" className="stroke-current opacity-60" strokeWidth="1" />
              <text x={tx} y="207" textAnchor="middle" className="fill-current opacity-75 text-[9px]">{t.label}</text>
            </g>
          );
        })}

        <path d={sinPath} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <path d={cosPath} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" strokeDasharray="5 2.5" />
        <text x="108" y="47" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">sin x</text>
        <text x="235" y="47" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">cos x</text>

        <line x1="305" y1="16" x2="305" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: tan x */}
        <text x="460" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          y = tan x (Asymptotes at π/2, 3π/2)
        </text>
        <line x1="338" y1="120" x2="586" y2="120" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="345" y1="196" x2="345" y2="36" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* Asymptotes */}
        <line x1={345 + 0.25 * 230} y1="38" x2={345 + 0.25 * 230} y2="195" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-60" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={345 + 0.75 * 230} y1="38" x2={345 + 0.75 * 230} y2="195" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-60" strokeWidth="1.2" strokeDasharray="4 3" />

        {[
          { frac: 0.25, label: 'π/2' },
          { frac: 0.5, label: 'π' },
          { frac: 0.75, label: '3π/2' },
          { frac: 1, label: '2π' },
        ].map((t) => {
          const tx = 345 + t.frac * 230;
          return (
            <text key={t.label} x={tx} y="207" textAnchor="middle" className="fill-current opacity-75 text-[9px]">{t.label}</text>
          );
        })}

        <path d={tanB1} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.3" />
        <path d={tanB2} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.3" />
        <path d={tanB3} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.3" />
        <text x="488" y="55" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">tan x</text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.6 Series: AP Linear Steps vs Convergent GP Sum to Infinity */
function SeriesApGpDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `ser-arr-${uid}`;

  return (
    <DiagramFrame
      title="Arithmetic Progression (Constant Step +d) vs Convergent GP (|r| < 1)"
      caption="Left: Pairing first and last terms gives Gauss's AP sum ½n(a + l) because terms increase linearly by +d. Right: When |r| < 1, geometric blocks shrink exponentially (here r = ½) so the cumulative sum converges smoothly to a / (1 − r)."
    >
      <svg
        viewBox="0 0 600 220"
        className="w-full h-auto"
        role="img"
        aria-label="Arithmetic progression bar chart and geometric progression converging to sum to infinity"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: AP u_n = a + (n-1)d */}
        <text x="145" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Arithmetic: Constant Step +d
        </text>
        <line x1="40" y1="180" x2="265" y2="180" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="40" y1="180" x2="40" y2="38" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {[0, 1, 2, 3, 4].map((i) => {
          const h = 34 + i * 24;
          const x = 56 + i * 40;
          return (
            <g key={i}>
              <rect
                x={x}
                y={180 - h}
                width="26"
                height={h}
                rx="4"
                className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]"
                strokeWidth="1.5"
              />
              <text x={x + 13} y="194" textAnchor="middle" className="fill-current opacity-75 text-[9px]">
                u<tspan baselineShift="sub" fontSize="6.5">{i + 1}</tspan>
              </text>
            </g>
          );
        })}
        <line x1="58" y1="142" x2="232" y2="46" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="132" y="72" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">Slope = +d</text>

        <line x1="296" y1="16" x2="296" y2="208" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Convergent GP S_infinity */}
        <text x="452" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Convergent GP: |r| &lt; 1 → S∞ = a / (1 − r)
        </text>
        <line x1="336" y1="180" x2="572" y2="180" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="336" y1="180" x2="336" y2="38" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* Horizontal asymptote S_infinity at y = 52 */}
        <line x1="336" y1="52" x2="560" y2="52" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="331" y="55" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">S∞</text>

        {/* Cumulative bars approaching S_infinity (total height 128 -> a=64, r=0.5) */}
        {[1, 2, 3, 4, 5].map((n) => {
          const sumFrac = 1 - Math.pow(0.5, n);
          const h = 128 * sumFrac;
          const x = 354 + (n - 1) * 40;
          return (
            <g key={n}>
              <rect
                x={x}
                y={180 - h}
                width="26"
                height={h}
                rx="4"
                className="fill-[#248A3D]/20 dark:fill-[#30D158]/25 stroke-[#248A3D] dark:stroke-[#30D158]"
                strokeWidth="1.5"
              />
              <text x={x + 13} y="194" textAnchor="middle" className="fill-current opacity-75 text-[9px]">
                S<tspan baselineShift="sub" fontSize="6.5">{n}</tspan>
              </text>
            </g>
          );
        })}
        <text x="485" y="42" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-semibold">
          Terms arⁿ⁻¹ → 0 only if |r| &lt; 1
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.7 Differentiation: Tangent/Normal + Turning Points f''(x) */
function DiffTangentStatDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `df-arr-${uid}`;

  // Cubic f(x) = x^3 - 3x -> max at x = -1 (y = 2), min at x = 1 (y = -2)
  const ox = 445;
  const oy = 114;
  const cubicPath = samplePath(-2.05, 2.05, 50, (t) => [ox + t * 55, oy - (t * t * t - 3 * t) * 24]);

  // Tangent/normal parabola on left: y = 0.45 x^2 at x = 1.2 -> (145 + 48, 175 - 52)
  const pCurve = samplePath(-1.5, 2.2, 40, (t) => [105 + t * 52, 175 - t * t * 28]);

  return (
    <DiagramFrame
      title="Chord Limit → Tangent & Normal (Left) and Second Derivative Stationary Test (Right)"
      caption="Left: As chord gap h → 0, secant gradient approaches tangent m_T = dy/dx; normal has gradient m_N = −1/m_T. Right: Where dy/dx = 0, d²y/dx² < 0 curves downward (local maximum) and d²y/dx² > 0 curves upward (local minimum)."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Tangent and normal lines on a curve alongside local maximum and minimum stationary points"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Tangent & Normal */}
        <text x="145" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Tangent &amp; Normal at Point P
        </text>
        <line x1="36" y1="175" x2="265" y2="175" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="105" y1="196" x2="105" y2="32" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        <path d={pCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Point P at t = 1.4 -> x = 177.8, y = 120.1, dy/dx in screen = - (2*1.4*28)/52 = -1.508 */}
        {/* Tangent through (177.8, 120.1): slope -1.508 -> dx=-38..38 */}
        <line x1="138" y1="180" x2="220" y2="56.4" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        {/* Normal slope = +1/1.508 = 0.663 */}
        <line x1="126" y1="85.7" x2="236" y2="158.6" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.9" />
        <circle cx="177.8" cy="120.1" r="3.8" className="fill-current" />
        <text x="186" y="114" className="fill-current text-[10px] font-bold">P</text>
        <text x="220" y="50" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">
          Tangent (m<tspan baselineShift="sub" fontSize="6.5">T</tspan>)
        </text>
        <text x="228" y="168" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.2px] font-bold">
          Normal (m<tspan baselineShift="sub" fontSize="6.5">N</tspan> = −1/m<tspan baselineShift="sub" fontSize="6.5">T</tspan>)
        </text>

        <line x1="298" y1="16" x2="298" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Stationary points on cubic */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Stationary Points: f′(x) = 0
        </text>
        <line x1="322" y1={oy} x2="578" y2={oy} className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1={ox} y1="196" x2={ox} y2="34" className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        <path d={cubicPath} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.4" />

        {/* Local max at t = -1 -> (390, 66) */}
        <line x1="355" y1="66" x2="425" y2="66" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" />
        <circle cx="390" cy="66" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="390" y="54" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.2px] font-bold">Max: f″ &lt; 0</text>

        {/* Local min at t = +1 -> (500, 162) */}
        <line x1="465" y1="162" x2="535" y2="162" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />
        <circle cx="500" cy="162" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="500" y="178" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">Min: f″ &gt; 0</text>

        <text x="450" y="206" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">
          Horizontal tangents where gradient dy/dx = 0
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 1.8 Integration: Signed Areas & Volume of Revolution π∫y² dx */
function IntAreaVolumeDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `int-arr-${uid}`;

  // Left: Sine-like wave crossing axis at x = 155 -> positive A1 (55..155), negative A2 (155..255)
  const waveCurve = samplePath(0, 2, 48, (t) => [55 + t * 100, 122 - Math.sin(t * Math.PI) * 58]);
  const a1Fill = `${samplePath(0, 1, 24, (t) => [55 + t * 100, 122 - Math.sin(t * Math.PI) * 58])} L155,122 L55,122 Z`;
  const a2Fill = `${samplePath(1, 2, 24, (t) => [55 + t * 100, 122 - Math.sin(t * Math.PI) * 58])} L255,122 L155,122 Z`;

  // Right: Volume of revolution of y = sqrt(x) from x=0 to x=150 around x-axis y=122
  const topEdge = samplePath(0.15, 1.5, 30, (t) => [350 + t * 120, 122 - Math.sqrt(t) * 46]);
  const botEdge = samplePath(0.15, 1.5, 30, (t) => [350 + t * 120, 122 + Math.sqrt(t) * 46]);

  return (
    <DiagramFrame
      title="Signed Area Splitting (Left) & Volume of Revolution Disc π∫y² dx (Right)"
      caption="Left: Areas below the x-axis integrate to negative values, so ALWAYS split at roots and sum |A₁| + |A₂|. Right: Rotating y = f(x) 360° around the x-axis stacks circular discs of area πy² and thickness dx."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Positive and negative signed areas under a curve and 3D volume of revolution disc about the x-axis"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Signed area */}
        <text x="150" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Split Integrals at x-Intercepts
        </text>
        <path d={a1Fill} className="fill-[#248A3D]/20 dark:fill-[#30D158]/24" />
        <path d={a2Fill} className="fill-[#DC2626]/20 dark:fill-[#FF6961]/24" />

        <line x1="36" y1="122" x2="274" y2="122" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="55" y1="194" x2="55" y2="38" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        <path d={waveCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <text x="105" y="102" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">A₁ (+)</text>
        <text x="205" y="150" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">A₂ (−)</text>
        <circle cx="155" cy="122" r="3.4" className="fill-current" />
        <text x="155" y="113" textAnchor="middle" className="fill-current text-[9px] font-bold">c (root)</text>
        <text x="150" y="208" textAnchor="middle" className="fill-current opacity-80 text-[9px] font-semibold">
          Total Area = ∫<tspan baselineShift="sub" fontSize="6.5">a</tspan><tspan baselineShift="super" fontSize="6.5">c</tspan> f(x)dx + |∫<tspan baselineShift="sub" fontSize="6.5">c</tspan><tspan baselineShift="super" fontSize="6.5">b</tspan> f(x)dx|
        </text>

        <line x1="302" y1="16" x2="302" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Volume of revolution */}
        <text x="455" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          3D Solid of Revolution: V = π ∫ y² dx
        </text>
        <line x1="326" y1="122" x2="578" y2="122" className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="350" y1="192" x2="350" y2="38" className="stroke-current opacity-55" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        <path d={topEdge} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <path d={botEdge} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF] opacity-60" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Left & right end ellipses */}
        <ellipse cx="368" cy="122" rx="6" ry="17.8" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" />
        <ellipse cx="530" cy="122" rx="14" ry="56.3" className="fill-[#0071E3]/12 dark:fill-[#0A84FF]/18 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />

        {/* Highlighted disc slice at t=0.85 -> x=452, r=42.4 */}
        <ellipse cx="452" cy="122" rx="10" ry="42.4" className="fill-[#D97706]/22 dark:fill-[#FFD60A]/24 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <line x1="452" y1="122" x2="452" y2="79.6" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.8" />
        <text x="466" y="105" textAnchor="start" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">radius = y</text>
        <text x="452" y="186" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">disc slice dx</text>
        <text x="455" y="208" textAnchor="middle" className="fill-current opacity-80 text-[9px] font-semibold">
          Around y-axis: V = π ∫ x² dy (use y-limits!)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 5.1 Representation of Data: Box-and-Whisker + Ogive + Frequency Density Histogram */
function StatsPlotsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `st-arr-${uid}`;

  // Smooth S-shaped ogive from (48, 178) to (255, 76)
  const ogivePath = 'M48,178 C110,175 135,112 162,102 C192,90 215,79 255,76';

  return (
    <DiagramFrame
      title="Box-and-Whisker & Cumulative Frequency (Left) + Frequency Density Histogram (Right)"
      caption="Left: Aligning Box Plot quartiles (Q₁, Q₂, Q₃) above the cumulative frequency ogive (25%, 50%, 75% of n). Right: Histogram bar AREA equals frequency (Height = Frequency ÷ Class Width) — check real boundaries like 9.5–19.5!"
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Box-and-whisker plot aligned above a cumulative frequency curve, and a histogram with unequal class widths showing frequency density"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Box plot + Ogive */}
        <text x="152" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Box Plot &amp; Cumulative Frequency Ogive
        </text>
        {/* Box plot above (y=36..58): min=60, Q1=114, Q2=148, Q3=188, max=248 */}
        <line x1="60" y1="47" x2="114" y2="47" className="stroke-current opacity-75" strokeWidth="1.6" />
        <line x1="60" y1="39" x2="60" y2="55" className="stroke-current opacity-75" strokeWidth="1.6" />
        <rect x="114" y="35" width="74" height="24" rx="2" className="fill-[#0071E3]/16 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <line x1="148" y1="35" x2="148" y2="59" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
        <line x1="188" y1="47" x2="248" y2="47" className="stroke-current opacity-75" strokeWidth="1.6" />
        <line x1="248" y1="39" x2="248" y2="55" className="stroke-current opacity-75" strokeWidth="1.6" />

        <text x="60" y="30" textAnchor="middle" className="fill-current opacity-70 text-[8px]">min</text>
        <text x="114" y="30" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">Q₁</text>
        <text x="148" y="30" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">Q₂</text>
        <text x="188" y="30" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">Q₃</text>
        <text x="248" y="30" textAnchor="middle" className="fill-current opacity-70 text-[8px]">max</text>

        {/* Ogive below */}
        <line x1="48" y1="180" x2="268" y2="180" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="48" y1="180" x2="48" y2="68" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <path d={ogivePath} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.3" />

        {/* Dashed projection for Median Q2 (y=128) */}
        <line x1="48" y1="128" x2="148" y2="128" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-65" strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1="148" y1="59" x2="148" y2="180" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-55" strokeWidth="1.1" strokeDasharray="3 2" />
        <text x="42" y="131" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-bold">½n</text>
        <text x="42" y="80" textAnchor="end" className="fill-current opacity-70 text-[8.5px]">n</text>
        <text x="155" y="206" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">IQR = Q₃ − Q₁ (50% spread)</text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Unequal-width Histogram */}
        <text x="452" y="16" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Histogram: Frequency Density = Freq ÷ Width
        </text>
        <line x1="342" y1="176" x2="574" y2="176" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="342" y1="176" x2="342" y2="36" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="315" y="108" textAnchor="middle" transform="rotate(-90 315 108)" className="fill-current text-[9.2px] font-semibold">
          Freq. Density
        </text>

        {/* Bar 1: width 36, height 64 */}
        <rect x="356" y="112" width="36" height="64" className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
        {/* Bar 2: narrow width 28, tall height 110 */}
        <rect x="392" y="66" width="28" height="110" className="fill-[#248A3D]/22 dark:fill-[#30D158]/26 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
        {/* Bar 3: wide width 72, shorter height 52 */}
        <rect x="420" y="124" width="72" height="52" className="fill-[#D97706]/20 dark:fill-[#FFD60A]/22 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.6" />
        {/* Bar 4: width 54, height 30 */}
        <rect x="492" y="146" width="54" height="30" className="fill-[#7C3AED]/18 dark:fill-[#BF5AF2]/22 stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.6" />

        <text x="456" y="154" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">Area = Freq</text>
        <text x="356" y="189" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">9.5</text>
        <text x="392" y="189" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">19.5</text>
        <text x="420" y="189" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">24.5</text>
        <text x="492" y="189" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">39.5</text>
        <text x="546" y="189" textAnchor="middle" className="fill-current opacity-70 text-[8.2px]">49.5</text>
        <text x="454" y="208" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">
          Close discrete gaps (±0.5) before dividing by class width!
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 5.2 Permutations & Combinations: Bundling vs Gaps Method */
function PermGapsDiagram() {
  return (
    <DiagramFrame
      title="Restricted Arrangements: Bundling (Together) vs Gaps Method (Never Adjacent)"
      caption="Left: When 2 items MUST stay together, tie them into 1 super-block → (n − 1)! × 2!. Right: When 3 items MUST NOT be adjacent, arrange the other k items first (k!), then slot the restricted items into the (k + 1) gaps using ᵏ⁺¹P₃."
    >
      <svg
        viewBox="0 0 600 205"
        className="w-full h-auto"
        role="img"
        aria-label="Bundling method for adjacent items versus gaps method for separated items in permutations"
      >
        {/* Left: Together / Bundling */}
        <text x="148" y="20" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">
          Together: Bundle as 1 Block
        </text>
        <rect x="30" y="48" width="84" height="50" rx="10" className="fill-[#0071E3]/14 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" strokeDasharray="4 2" />
        <rect x="39" y="59" width="28" height="28" rx="6" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="53" y="77" textAnchor="middle" className="fill-white text-[11px] font-bold">A</text>
        <rect x="76" y="59" width="28" height="28" rx="6" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="90" y="77" textAnchor="middle" className="fill-white text-[11px] font-bold">B</text>
        <text x="72" y="114" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">2! internal swaps</text>

        {['C', 'D', 'E'].map((ch, idx) => (
          <g key={ch}>
            <rect x={128 + idx * 46} y="59" width="32" height="28" rx="6" className="fill-black/[0.06] dark:fill-white/[0.1] stroke-current opacity-50" strokeWidth="1.3" />
            <text x={144 + idx * 46} y="77" textAnchor="middle" className="fill-current text-[11px] font-semibold">{ch}</text>
          </g>
        ))}

        <text x="148" y="148" textAnchor="middle" className="fill-current text-[10px] font-semibold">
          4 blocks total → 4! × 2! = 48 ways
        </text>
        <text x="148" y="170" textAnchor="middle" className="fill-current opacity-70 text-[8.8px]">
          With repeats (e.g. NEEDLESS): divide by k! per repeated letter
        </text>

        <line x1="292" y1="16" x2="292" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Gaps Method */}
        <text x="448" y="20" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">
          Never Adjacent: Use Gaps Method
        </text>

        {/* 4 Gaps + 3 Base C, D, E */}
        {[0, 1, 2, 3].map((g) => {
          const gx = 326 + g * 68;
          return (
            <g key={g}>
              <rect x={gx} y="60" width="24" height="26" rx="5" className="fill-[#248A3D]/15 dark:fill-[#30D158]/22 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x={gx + 12} y="77" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">↑</text>
            </g>
          );
        })}

        {['C', 'D', 'E'].map((ch, idx) => {
          const cx = 358 + idx * 68;
          return (
            <g key={ch}>
              <rect x={cx} y="59" width="28" height="28" rx="6" className="fill-black/[0.06] dark:fill-white/[0.1] stroke-current opacity-55" strokeWidth="1.3" />
              <text x={cx + 14} y="77" textAnchor="middle" className="fill-current text-[11px] font-semibold">{ch}</text>
            </g>
          );
        })}

        <text x="448" y="114" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">
          Step 1: 3! ways for C, D, E · Step 2: pick 2 of 4 gaps (⁴P₂)
        </text>
        <text x="448" y="148" textAnchor="middle" className="fill-current text-[10px] font-semibold">
          Total = 3! × ⁴P₂ = 6 × 12 = 72 ways
        </text>
        <text x="448" y="170" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-semibold">
          Trap: Total − (3 together) FAILS when 3+ items must stay apart!
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 5.3 Probability: Venn Conditional P(A|B) & Tree Diagram Without Replacement */
function ProbTreeVennDiagram() {
  return (
    <DiagramFrame
      title="Conditional Probability Venn P(A | B) & Two-Stage Tree Diagram"
      caption="Left: Conditioning on B shrinks the sample space from 1 to circle B, so P(A | B) = P(A ∩ B) / P(B). Right: Without replacement changes second-branch denominators (n → n − 1); sum probabilities across all qualifying paths."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Venn diagram illustrating conditional probability alongside a two-stage probability tree without replacement"
      >
        {/* Left: Venn diagram */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Venn Diagram: Reduced Sample Space B
        </text>
        <rect x="30" y="34" width="236" height="148" rx="10" className="fill-black/[0.02] dark:fill-white/[0.02] stroke-current opacity-40" strokeWidth="1.4" />
        <text x="42" y="50" className="fill-current opacity-65 text-[9.5px] font-bold">S (Total = 1)</text>

        <circle cx="118" cy="110" r="52" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/16 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <circle cx="176" cy="110" r="52" className="fill-[#248A3D]/14 dark:fill-[#30D158]/20 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        <text x="88" y="114" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">A</text>
        <text x="208" y="114" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">B</text>
        <text x="147" y="108" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">A∩B</text>
        <text x="148" y="204" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">
          Independent iff P(A ∩ B) = P(A) × P(B)
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Tree diagram (e.g. 3R, 2B without replacement) */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Tree Without Replacement (3R, 2B Bag)
        </text>
        <circle cx="332" cy="112" r="3.5" className="fill-current" />

        {/* Stage 1 */}
        <line x1="335" y1="110" x2="416" y2="66" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" />
        <line x1="335" y1="114" x2="416" y2="158" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="368" y="80" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">3/5</text>
        <text x="368" y="148" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">2/5</text>
        <text x="424" y="70" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">R</text>
        <text x="424" y="162" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">B</text>

        {/* Stage 2 from R */}
        <line x1="433" y1="64" x2="508" y2="44" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.7" />
        <line x1="433" y1="68" x2="508" y2="88" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.7" />
        <text x="470" y="48" textAnchor="middle" className="fill-current opacity-85 text-[9px] font-semibold">2/4</text>
        <text x="470" y="88" textAnchor="middle" className="fill-current opacity-85 text-[9px] font-semibold">2/4</text>
        <text x="540" y="47" className="fill-current text-[9.5px] font-semibold">R → 6/20</text>
        <text x="540" y="91" className="fill-current text-[9.5px] font-semibold">B → 6/20</text>

        {/* Stage 2 from B */}
        <line x1="433" y1="156" x2="508" y2="136" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.7" />
        <line x1="433" y1="160" x2="508" y2="180" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.7" />
        <text x="470" y="140" textAnchor="middle" className="fill-current opacity-85 text-[9px] font-semibold">3/4</text>
        <text x="470" y="180" textAnchor="middle" className="fill-current opacity-85 text-[9px] font-semibold">1/4</text>
        <text x="540" y="139" className="fill-current text-[9.5px] font-semibold">R → 6/20</text>
        <text x="540" y="183" className="fill-current text-[9.5px] font-semibold">B → 2/20</text>

        <text x="450" y="206" textAnchor="middle" className="fill-current opacity-75 text-[8.8px]">
          Notice: 2nd stage branches sum to 1 (denominator drops 5 → 4)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 5.5 Normal Distribution: Bell Curve Shading + Continuity Correction ±0.5 */
function NormalBellDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `norm-arr-${uid}`;

  // Left: Bell curve center at x = 165, sigma = 40px, baseline y = 164, height = 104
  const cx = 165;
  const sig = 38;
  const base = 164;
  const peak = 102;
  const bellCurve = samplePath(-3.2, 3.2, 64, (z) => [cx + z * sig, base - normalPdf(z) * peak]);
  const shadeZ = 1.15;
  const shadeFill = `${samplePath(-3.2, shadeZ, 44, (z) => [cx + z * sig, base - normalPdf(z) * peak])} L${(cx + shadeZ * sig).toFixed(1)},${base} L${(cx - 3.2 * sig).toFixed(1)},${base} Z`;

  // Right: Binomial histogram bars centered at 7, 8, 9, 10, 11 with normal curve overlay
  // Center k = 9 at x = 460, bar width = 32
  const rCx = 460;
  const rBase = 164;
  const rSig = 46;
  const rBell = samplePath(-2.6, 2.6, 52, (z) => [rCx + z * rSig, rBase - normalPdf(z) * 96]);

  return (
    <DiagramFrame
      title="Standard Normal Φ(z) Symmetry (Left) & Binomial ±0.5 Continuity Correction (Right)"
      caption="Left: MF19 gives Φ(z) = P(Z ≤ z); for negative z, symmetry gives Φ(−z) = 1 − Φ(z). Right: Each integer bar k covers [k − 0.5, k + 0.5], so P(X ≥ 9) includes bar 9 (use Y > 8.5), while P(X > 9) excludes bar 9 (use Y > 9.5)."
    >
      <svg
        viewBox="0 0 600 235"
        className="w-full h-auto"
        role="img"
        aria-label="Normal distribution bell curve showing shaded Phi of z and symmetry alongside binomial continuity correction bars"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel: Normal bell curve with generous margins */}
        <text x="165" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Standard Normal Z ~ N(0, 1)
        </text>
        <path d={shadeFill} className="fill-[#0071E3]/18 dark:fill-[#0A84FF]/24" />
        <line x1="28" y1={base} x2="304" y2={base} className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1={cx} y1={base} x2={cx} y2={base - peak - 6} className="stroke-current opacity-40" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1={cx + shadeZ * sig} y1={base} x2={cx + shadeZ * sig} y2={base - normalPdf(shadeZ) * peak} className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <path d={bellCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />

        {/* Ticks with ample spacing */}
        {[-2, -1, 0, 1, 2].map((z) => {
          const tx = cx + z * sig;
          const lbl = z === 0 ? 'μ (0)' : z > 0 ? `+${z}σ` : `${z}σ`;
          return (
            <g key={z}>
              <line x1={tx} y1={base - 2} x2={tx} y2={base + 3} className="stroke-current opacity-60" strokeWidth="1" />
              <text x={tx} y={base + 14} textAnchor="middle" className="fill-current opacity-75 text-[8.2px]">{lbl}</text>
            </g>
          );
        })}
        <text x={cx + shadeZ * sig + 4} y={base + 27} textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">z</text>
        <text x={cx - 18} y="128" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">Φ(z)</text>
        <text x="165" y="216" textAnchor="middle" className="fill-current opacity-80 text-[8.8px]">
          68.3% within ±1σ · 95.4% within ±2σ · Φ(−z) = 1 − Φ(z)
        </text>

        <line x1="316" y1="16" x2="316" y2="218" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Continuity correction bars */}
        <text x="460" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Continuity Correction: B(n, p) → N(np, npq)
        </text>
        <line x1="334" y1={rBase} x2="588" y2={rBase} className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* 5 bars: k=7, 8, 9 (center), 10, 11, bar width = 32 -> x from 380..540 */}
        {[
          { k: 7, h: 42, hi: false },
          { k: 8, h: 74, hi: false },
          { k: 9, h: 94, hi: true },
          { k: 10, h: 74, hi: true },
          { k: 11, h: 42, hi: true },
        ].map((b, idx) => {
          const bx = 380 + idx * 32;
          return (
            <g key={b.k}>
              <rect
                x={bx}
                y={rBase - b.h}
                width="32"
                height={b.h}
                className={
                  b.hi
                    ? 'fill-[#248A3D]/20 dark:fill-[#30D158]/24 stroke-[#248A3D] dark:stroke-[#30D158]'
                    : 'fill-black/[0.04] dark:fill-white/[0.06] stroke-current opacity-40'
                }
                strokeWidth="1.4"
              />
              <text x={bx + 16} y={rBase + 13} textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
                {b.k}
              </text>
            </g>
          );
        })}

        {/* Normal overlay */}
        <path d={rBell} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />

        {/* 8.5 boundary line (x = 444) */}
        <line x1="444" y1="54" x2="444" y2={rBase + 4} className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="442" y="48" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">8.5 (≥ 9)</text>

        {/* 9.5 boundary line (x = 476) */}
        <line x1="476" y1="54" x2="476" y2={rBase + 4} className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="479" y="48" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">9.5 (&gt; 9)</text>

        <text x="460" y="216" textAnchor="middle" className="fill-current opacity-80 text-[8.8px]">
          Valid when BOTH np &gt; 5 AND nq &gt; 5
        </text>
      </svg>
    </DiagramFrame>
  );
}

const MATHS_DIAGRAM_MAP: Record<MathsDiagramId, () => React.ReactElement> = {
  'maths-quadratic-discriminant': QuadraticDiscriminantDiagram,
  'maths-functions-inverse': FunctionsInverseDiagram,
  'maths-functions-transforms': FunctionsTransformsDiagram,
  'maths-coordinate-circle': CoordinateCircleDiagram,
  'maths-circular-measure': CircularMeasureDiagram,
  'maths-trig-cast-unit': TrigCastUnitDiagram,
  'maths-trig-graphs': TrigGraphsDiagram,
  'maths-series-ap-gp': SeriesApGpDiagram,
  'maths-diff-tangent-stat': DiffTangentStatDiagram,
  'maths-int-area-volume': IntAreaVolumeDiagram,
  'maths-stats-plots': StatsPlotsDiagram,
  'maths-perm-gaps': PermGapsDiagram,
  'maths-prob-tree-venn': ProbTreeVennDiagram,
  'maths-normal-bell': NormalBellDiagram,
};

export function MathsDiagram({ id }: MathsDiagramProps) {
  const Component = MATHS_DIAGRAM_MAP[id];
  if (!Component) return null;
  return <Component />;
}
