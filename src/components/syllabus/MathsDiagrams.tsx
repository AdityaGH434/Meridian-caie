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

/** 3.1 Algebra: Modulus Graphs y = |ax + b| & Solving |f(x)| = |g(x)| */
function A2ModulusGraphsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-mod-arr-${uid}`;

  // Left: y = |2x - 2| vertex at (1, 0), slope ±2 -> screen x = 40 + (x+1)*55, y = 166 - y*22
  // Let x in [-1, 3] -> screen x from 40 to 260 (55px/unit), origin at x=95 (x=0), vertex at (150, 166) (x=1)
  // At x=-1 -> y=4 -> sy = 166 - 88 = 78; x=3 -> y=4 -> sy = 78
  // Right: |x - 1| vs |0.5x + 0.5| -> solve |2x - 2| = |x + 1|: roots x = 1/3 (y=4/3), x = 3 (y=4)
  return (
    <DiagramFrame
      title="Modulus Graph y = |ax + b| (Left) & Graphical Solution of |ax + b| = |cx + d| (Right)"
      caption="Left: y = |ax + b| reflects the negative portion of y = ax + b across the x-axis at the vertex x = −b/a. Right: Checking intersections graphically confirms which squared-equation roots actually satisfy |ax + b| = g(x)."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Modulus V-shaped graph reflected across the x-axis alongside two intersecting modulus lines"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Reflection Across x-axis: y = |ax + b|
        </text>
        <line x1="28" y1="146" x2="274" y2="146" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="94" y1="196" x2="94" y2="34" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="278" y="149" className="fill-current opacity-70 text-[9px] font-semibold">x</text>
        <text x="98" y="34" className="fill-current opacity-70 text-[9px] font-semibold">y</text>

        {/* Dashed negative tail y = ax + b below x-axis */}
        <line x1="154" y1="146" x2="66" y2="196" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-65" strokeWidth="1.6" strokeDasharray="4 3" />
        {/* V-shape y = |ax + b| */}
        <polyline points="66,54 154,146 248,54" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="154" cy="146" r="4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx="94" cy="83" r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />

        <text x="154" y="162" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">(−b/a, 0)</text>
        <text x="103" y="84" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">(0, |b|)</text>
        <text x="190" y="64" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">y = |ax + b|</text>
        <text x="48" y="188" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px]">Reflected y &lt; 0</text>
        <text x="148" y="213" textAnchor="middle" className="fill-current opacity-80 text-[8.8px]">
          |x − a| &lt; b ⇔ a − b &lt; x &lt; a + b
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Solving |2x - 2| = |x + 1| */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Intersection: |2x − 2| = |x + 1|
        </text>
        <line x1="316" y1="166" x2="578" y2="166" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="404" y1="192" x2="404" y2="34" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="582" y="169" className="fill-current opacity-70 text-[9px] font-semibold">x</text>
        <text x="408" y="34" className="fill-current opacity-70 text-[9px] font-semibold">y</text>

        {/* Scale: x=0 at 404, 34px/unit; y=0 at 166, 26px/unit */}
        {/* y = |2x - 2|: vertex at (1,0) -> (438, 166); at x=-1 -> y=4 -> (370, 62); at x=3.5 -> y=5 -> (523, 36) */}
        <polyline points="366,52 438,166 523,36" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" strokeLinejoin="round" />
        {/* y = |x + 1|: vertex at (-1,0) -> (370, 166); at x=-2.5 -> y=1.5 -> (319, 127); at x=4 -> y=5 -> (540, 36) */}
        <polyline points="326,118 370,166 540,36" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.3" strokeLinejoin="round" />

        {/* Intersection 1: x = 1/3 -> 404 + 11.3 = 415.3, y = 4/3 -> 166 - 34.7 = 131.3 */}
        <circle cx="415.3" cy="131.3" r="4.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <line x1="415.3" y1="131.3" x2="415.3" y2="166" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-65" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="415" y="180" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">1/3</text>

        {/* Intersection 2: x = 3 -> 404 + 102 = 506, y = 4 -> 166 - 104 = 62 */}
        <circle cx="506" cy="62" r="4.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <line x1="506" y1="62" x2="506" y2="166" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-65" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="506" y="180" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">3</text>

        <text x="366" y="45" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">|2x − 2|</text>
        <text x="540" y="52" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">|x + 1|</text>
        <text x="450" y="213" textAnchor="middle" className="fill-current opacity-80 text-[8.8px]">
          |a| = |b| ⇔ a² = b² → (2x − 2)² = (x + 1)²
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 3.2 Exponential & Logarithmic Inverse Graphs + Linearisation */
function A2ExpLogInverseDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-exp-arr-${uid}`;

  // Origin at (140, 138), scale 28px/unit -> x in [-1.8, 3.2], y in [-1.8, 3.2]
  const ox = 140;
  const oy = 138;
  const sc = 28;
  const expPos = samplePath(-2.2, 1.32, 40, (x) => [ox + x * sc, oy - Math.exp(x) * sc]);
  const expNeg = samplePath(-1.32, 2.5, 40, (x) => [ox + x * sc, oy - Math.exp(-x) * sc]);
  const lnCurve = samplePath(0.17, 3.6, 40, (x) => [ox + x * sc, oy - Math.log(x) * sc]);

  return (
    <DiagramFrame
      title="Inverse Graphs y = eˣ, y = e⁻ˣ & y = ln x (Left) and Linearising Power/Exp Models (Right)"
      caption="Left: y = eˣ and y = ln x are reflections across y = x, swapping (0, 1) ↔ (1, 0) and horizontal asymptote y = 0 ↔ vertical asymptote x = 0. Right: Taking ln converts y = kxⁿ and y = k(aˣ) into straight lines y = mx + c."
    >
      <svg
        viewBox="0 0 600 228"
        className="w-full h-auto"
        role="img"
        aria-label="Graphs of e to the x, e to the minus x, and ln x reflected across y equals x alongside a linearised log plot"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="150" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Inverse Relationship: y = eˣ ↔ y = ln x
        </text>
        <line x1="36" y1={oy} x2="266" y2={oy} className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1={ox} y1="196" x2={ox} y2="30" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="270" y={oy + 3} className="fill-current opacity-70 text-[9px] font-semibold">x</text>
        <text x={ox + 5} y="32" className="fill-current opacity-70 text-[9px] font-semibold">y</text>

        {/* Mirror y = x */}
        <line x1="86" y1="192" x2="242" y2="36" className="stroke-current opacity-40" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="234" y="54" className="fill-current opacity-65 text-[8.5px] font-semibold">y = x</text>

        <path d={expPos} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <path d={expNeg} fill="none" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2" strokeDasharray="5 3" />
        <path d={lnCurve} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.3" />

        {/* Intercepts (0,1) and (1,0) */}
        <circle cx={ox} cy={oy - sc} r="3.5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx={ox + sc} cy={oy} r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x={ox - 24} y={oy - sc + 3} className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">(0, 1)</text>
        <text x={ox + sc - 6} y={oy + 13} className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">(1, 0)</text>

        <text x="180" y="39" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">y = eˣ</text>
        <text x="72" y="54" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">y = e⁻ˣ</text>
        <text x="220" y="122" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">y = ln x</text>
        <text x="150" y="214" textAnchor="middle" className="fill-current opacity-80 text-[8.8px]">
          Domain of ln x: x &gt; 0 strictly
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Linearisation plot */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Linear Form for Experimental Constants
        </text>
        <line x1="336" y1="170" x2="574" y2="170" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="354" y1="188" x2="354" y2="34" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="556" y="183" textAnchor="end" className="fill-current opacity-75 text-[8.8px] font-semibold">x (or ln x)</text>
        <text x="360" y="40" className="fill-current opacity-75 text-[8.8px] font-semibold">ln y</text>

        {/* Line from (354, 140) to (548, 56) */}
        <line x1="354" y1="140" x2="548" y2="56" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2.4" />
        <circle cx="354" cy="140" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="362" y="152" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">y-int = ln k</text>

        {/* Gradient triangle */}
        <polyline points="424,110 500,110 500,77" fill="none" className="stroke-current opacity-55" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="506" y="96" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">m = ln a (or n)</text>

        <rect x="366" y="176" width="212" height="40" rx="8" className="fill-black/[0.03] dark:fill-white/[0.04] stroke-current opacity-15" strokeWidth="1" />
        <text x="472" y="192" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          y = k(aˣ) → ln y = ln k + (ln a)x
        </text>
        <text x="472" y="207" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          y = kxⁿ → ln y = ln k + n(ln x)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 3.3 Trigonometry: Reciprocal Graphs (sec, cosec, cot) & Harmonic Form R sin(θ + α) */
function A2TrigHarmonicDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-trig-arr-${uid}`;

  // Left: sec(x) and cos(x) over [-90°, 270°], x_0 at 95 (0°), 180° = 80px -> 90° = 40px
  const ox = 95;
  const oy = 112;
  const degPx = 40 / 90;
  const cosPath = samplePath(-90, 270, 60, (d) => [ox + d * degPx, oy - Math.cos((d * Math.PI) / 180) * 34]);
  const secBranch1 = samplePath(-64, 64, 24, (d) => [ox + d * degPx, oy - 34 / Math.cos((d * Math.PI) / 180)]);
  const secBranch2 = samplePath(116, 244, 24, (d) => [ox + d * degPx, oy - 34 / Math.cos((d * Math.PI) / 180)]);

  return (
    <DiagramFrame
      title="Reciprocal Function y = sec θ (Left) & Harmonic Form a sin θ + b cos θ = R sin(θ + α) (Right)"
      caption="Left: Wherever cos θ = 0 (±90°, 270°), y = sec θ = 1/cos θ has vertical asymptotes; |sec θ| ≥ 1 everywhere. Right: Draw the right triangle with legs a and b to read R = √(a² + b²) and acute α directly."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Graph of sec theta alongside harmonic form R triangle and shifted sine wave"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Reciprocal sec θ = 1 / cos θ (No Values in (−1, 1))
        </text>
        <line x1="34" y1={oy} x2="268" y2={oy} className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1={ox} y1="196" x2={ox} y2="30" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* Vertical asymptotes at -90, 90, 270 */}
        {[-90, 90, 270].map((d) => {
          const ax = ox + d * degPx;
          return (
            <g key={d}>
              <line x1={ax} y1="34" x2={ax} y2="190" className="stroke-[#DC2626] dark:stroke-[#FF6961] opacity-45" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={ax} y="201" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8px] font-semibold">{d}°</text>
            </g>
          );
        })}

        <path d={cosPath} fill="none" className="stroke-current opacity-35" strokeWidth="1.6" strokeDasharray="4 2" />
        <path d={secBranch1} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <path d={secBranch2} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />

        <circle cx={ox} cy={oy - 34} r="3" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <circle cx={ox + 180 * degPx} cy={oy + 34} r="3" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x={ox - 12} y={oy - 36} className="fill-current opacity-75 text-[8.2px] font-semibold">1</text>
        <text x={ox - 15} y={oy + 38} className="fill-current opacity-75 text-[8.2px] font-semibold">−1</text>
        <text x="175" y="45" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">y = sec θ</text>
        <text x="148" y="216" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          1 + tan²θ ≡ sec²θ · 1 + cot²θ ≡ cosec²θ
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: R triangle */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Harmonic Form: a sin θ + b cos θ ≡ R sin(θ + α)
        </text>

        {/* Triangle (350, 148) -> (510, 148) -> (510, 56) */}
        <polygon points="350,148 510,148 510,56" className="fill-[#248A3D]/10 dark:fill-[#30D158]/14 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <rect x="498" y="136" width="12" height="12" fill="none" className="stroke-current opacity-60" strokeWidth="1.2" />
        <path d="M388,148 A38,38 0 0,0 383,129" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />

        <text x="395" y="140" className="fill-[#D97706] dark:fill-[#FFD60A] text-[10px] font-bold">α</text>
        <text x="430" y="164" textAnchor="middle" className="fill-current text-[9.5px] font-bold">a (= R cos α)</text>
        <text x="520" y="106" className="fill-current text-[9.5px] font-bold">b (= R sin α)</text>
        <text x="416" y="92" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">R = √(a² + b²)</text>

        <rect x="330" y="176" width="244" height="36" rx="8" className="fill-black/[0.03] dark:fill-white/[0.04] stroke-current opacity-15" strokeWidth="1" />
        <text x="452" y="191" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          tan α = b / a (acute α for a, b &gt; 0)
        </text>
        <text x="452" y="205" textAnchor="middle" className="fill-current opacity-80 text-[8.5px]">
          Max value = +R · Min value = −R
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 3.6 Numerical Solution: Sign-Change Root Bracket & Cobweb/Staircase Iteration */
function A2IterationCobwebDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-iter-arr-${uid}`;

  // Left: Sign change f(x) crossing x-axis between a and b
  const signCurve = samplePath(0, 1, 30, (t) => [56 + t * 180, 162 - (t * t * 1.15 - 0.15) * 96]);

  // Right: Staircase/Cobweb converging to y = x intersecting y = F(x)
  // Let y = x be (340, 180) to (550, 40) -> slope in screen space
  // Let root alpha at (465, 96). Curve F(x) flattish increasing through (465, 96): (344, 134) -> (554, 72)
  // Start x0 = 368: x0 -> F(x0) at (368, 127) -> across to y=x at (422, 127) -> up to F at (422, 111) -> across to y=x at (446, 111) -> (446, 102) -> (458, 102)
  return (
    <DiagramFrame
      title="Change-of-Sign Root Location (Left) & Fixed-Point Iteration xₙ₊₁ = F(xₙ) (Right)"
      caption="Left: If f(x) is continuous on [a, b] and f(a), f(b) have opposite signs, at least one root α lies in (a, b). Right: Each vertical jump evaluates xₙ₊₁ = F(xₙ) and each horizontal step reflects onto y = x; steps spiral or step into α when |F'(α)| < 1."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Sign change curve crossing axis between a and b alongside a fixed-point staircase diagram converging to y equals x"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Sign Change + Continuity on [a, b]
        </text>
        <line x1="34" y1="126" x2="266" y2="126" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="270" y="129" className="fill-current opacity-70 text-[9px] font-semibold">x</text>

        <path d={signCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />

        {/* a at x=76 -> f(a) < 0; b at x=214 -> f(b) > 0 */}
        <line x1="76" y1="126" x2="76" y2="174" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="76" cy="174" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="76" y="118" textAnchor="middle" className="fill-current text-[9px] font-bold">a</text>
        <text x="76" y="190" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">f(a) &lt; 0</text>

        <line x1="214" y1="126" x2="214" y2="78" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="214" cy="78" r="3.8" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="214" y="139" textAnchor="middle" className="fill-current text-[9px] font-bold">b</text>
        <text x="214" y="70" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">f(b) &gt; 0</text>

        {/* Root alpha around t=0.361 -> x=121 */}
        <circle cx="121" cy="126" r="4.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="124" y="141" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">α (root)</text>
        <text x="148" y="212" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Must state BOTH values, sign change &amp; continuity
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Staircase convergence */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Staircase Convergence: xₙ₊₁ = F(xₙ)
        </text>
        <line x1="324" y1="178" x2="574" y2="178" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="336" y1="190" x2="336" y2="30" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {/* y = x line */}
        <line x1="336" y1="178" x2="554" y2="42" className="stroke-current opacity-55" strokeWidth="1.6" />
        <text x="556" y="42" className="fill-current opacity-75 text-[9px] font-semibold">y = x</text>

        {/* y = F(x) shallow curve */}
        <path d="M336,138 Q440,108 558,84" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <text x="540" y="76" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">y = F(x)</text>

        {/* Root at (454, 104) */}
        <polyline
          points="360,178 360,130 412,130 412,115 437,115 437,108 448,108 448,104"
          fill="none"
          className="stroke-[#248A3D] dark:stroke-[#30D158]"
          strokeWidth="1.8"
        />
        <circle cx="454" cy="104" r="4" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <line x1="454" y1="104" x2="454" y2="178" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-60" strokeWidth="1.1" strokeDasharray="3 2" />

        <text x="360" y="191" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">x₀</text>
        <text x="412" y="191" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">x₁</text>
        <text x="437" y="191" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">x₂</text>
        <text x="456" y="191" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">α</text>
        <text x="450" y="212" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Keep 2 extra d.p. at each step; some rearrangements diverge
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 3.7 Vectors: 3D Line r = a + tb, Foot of Perpendicular & Intersecting vs Skew */
function A2Vectors3dDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-vec-arr-${uid}`;

  return (
    <DiagramFrame
      title="Vector Line r = a + tb & Foot of Perpendicular F (Left) and Intersecting vs Skew Lines (Right)"
      caption="Left: To find the foot F from point P onto r = a + tb, write PF = OF − OP in terms of t and solve PF · b = 0. Right: Two non-parallel 3D lines intersect only if all three coordinate equations share the exact same (λ, μ); otherwise they are skew."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Vector line with position vector a, direction vector b, foot of perpendicular F from P, and intersecting versus skew 3D lines"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left panel: Line + Foot of perpendicular */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Line r = a + tb &amp; Foot of Perpendicular F
        </text>

        {/* Line from (46, 152) to (264, 72) */}
        <line x1="46" y1="152" x2="264" y2="72" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Origin O at (62, 188), A at (104, 130.7), F at (186, 100.6), P at (154, 48) */}
        <circle cx="62" cy="188" r="3.5" className="fill-current" />
        <text x="50" y="192" className="fill-current text-[9.5px] font-bold">O</text>

        <line x1="62" y1="188" x2="101" y2="134" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" markerEnd={`url(#${arrowId})`} />
        <text x="72" y="160" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">a</text>

        {/* Direction vector arrow b along line */}
        <line x1="112" y1="127.8" x2="162" y2="109.4" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2.4" markerEnd={`url(#${arrowId})`} />
        <text x="142" y="131" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">tb</text>

        {/* Point P and perp PF */}
        <circle cx="154" cy="48" r="3.8" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="162" y="47" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">P</text>
        <line x1="154" y1="48" x2="186" y2="100.6" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" strokeDasharray="4 2" />
        <circle cx="186" cy="100.6" r="3.8" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="195" y="109" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">F</text>

        {/* Right angle box at F */}
        <polyline points="180,91 171,95 177,104" fill="none" className="stroke-current opacity-65" strokeWidth="1.2" />

        <text x="148" y="210" textAnchor="middle" className="fill-current opacity-85 text-[8.8px] font-semibold">
          At foot F: PF · b = 0 (angle 90°) · cos θ = |b₁ · b₂| / (|b₁||b₂|)
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Intersecting vs Skew */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Non-Parallel 3D Lines: Intersecting vs Skew
        </text>

        {/* Top sub-box: Intersecting */}
        <line x1="340" y1="92" x2="544" y2="48" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <line x1="364" y1="44" x2="520" y2="96" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <circle cx="442" cy="70" r="4.2" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="442" y="109" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">
          Intersecting: same (λ, μ) satisfies ALL 3 components
        </text>

        {/* Bottom sub-box: Skew (bridge gap) */}
        <line x1="340" y1="176" x2="544" y2="132" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <line x1="364" y1="128" x2="430" y2="150" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.2" />
        <line x1="454" y1="158" x2="520" y2="180" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.2" />
        <text x="442" y="198" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[8.8px] font-bold">
          Skew: b₁ ≠ kb₂ AND (λ, μ) fails the 3rd equation
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 3.9 Complex Numbers: Polar Form r e^(iθ) & Argand Loci */
function A2ArgandLociDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-arg-arr-${uid}`;

  return (
    <DiagramFrame
      title="Modulus–Argument Polar Form (Left) & Three Core Argand Loci (Right)"
      caption="Left: z = x + iy = r(cos θ + i sin θ) ≡ re^(iθ) with principal argument θ ∈ (−π, π]; conjugate z* reflects across the Re axis. Right: Circle |z − a| = r, perpendicular bisector |z − a| = |z − b|, and open-vertex half-line arg(z − a) = α."
    >
      <svg
        viewBox="0 0 600 228"
        className="w-full h-auto"
        role="img"
        aria-label="Argand diagram showing modulus r and argument theta alongside circle, perpendicular bisector, and half-line loci"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left: z and z* */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Polar Form z = re^(iθ) &amp; Conjugate z*
        </text>
        <line x1="34" y1="114" x2="266" y2="114" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="108" y1="196" x2="108" y2="30" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="270" y="117" className="fill-current opacity-75 text-[8.8px] font-semibold">Re</text>
        <text x="113" y="34" className="fill-current opacity-75 text-[8.8px] font-semibold">Im</text>

        {/* z at (204, 54), z* at (204, 174) */}
        <line x1="108" y1="114" x2="201" y2="56" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <line x1="108" y1="114" x2="201" y2="172" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="1.8" strokeDasharray="4 2" markerEnd={`url(#${arrowId})`} />
        <line x1="204" y1="54" x2="204" y2="174" className="stroke-current opacity-30" strokeWidth="1.1" strokeDasharray="3 2" />

        <path d="M138,114 A30,30 0 0,0 133,98" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.8" />
        <text x="144" y="106" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">θ</text>
        <text x="144" y="76" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">r = |z|</text>

        <text x="210" y="54" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">z = x + iy</text>
        <text x="210" y="177" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">z* = x − iy</text>
        <text x="148" y="214" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Quadrant check: in Q2, arg(−x + iy) = π − α
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: 3 loci in Argand diagram */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Standard Loci on the Argand Diagram
        </text>
        <line x1="316" y1="148" x2="580" y2="148" className="stroke-current opacity-55" strokeWidth="1.1" markerEnd={`url(#${arrowId})`} />
        <line x1="342" y1="192" x2="342" y2="34" className="stroke-current opacity-55" strokeWidth="1.1" markerEnd={`url(#${arrowId})`} />
        <text x="583" y="151" className="fill-current opacity-70 text-[8.5px]">Re</text>
        <text x="346" y="36" className="fill-current opacity-70 text-[8.5px]">Im</text>

        {/* 1. Circle |z - a| <= r at (390, 92) r=34 */}
        <circle cx="390" cy="92" r="34" className="fill-[#0071E3]/14 dark:fill-[#0A84FF]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <circle cx="390" cy="92" r="3" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <text x="394" y="88" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">a</text>
        <text x="390" y="138" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-bold">|z − a| ≤ r</text>

        {/* 2. Perp bisector |z - a| = |z - b| */}
        <circle cx="478" cy="116" r="3" className="fill-current opacity-70" />
        <circle cx="526" cy="72" r="3" className="fill-current opacity-70" />
        <line x1="478" y1="116" x2="526" y2="72" className="stroke-current opacity-35" strokeWidth="1.1" strokeDasharray="3 2" />
        <line x1="466" y1="54" x2="540" y2="134" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        <text x="472" y="128" className="fill-current opacity-75 text-[8.2px] font-semibold">a</text>
        <text x="532" y="72" className="fill-current opacity-75 text-[8.2px] font-semibold">b</text>
        <text x="514" y="48" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-bold">|z − a| = |z − b|</text>

        {/* 3. Half-line arg(z - c) = alpha starting at (448, 174) going up-right */}
        <line x1="448" y1="174" x2="508" y2="174" className="stroke-current opacity-40" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="451" y1="172" x2="554" y2="112" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <circle cx="448" cy="174" r="3.6" className="fill-[#FAFAFC] dark:fill-zinc-950 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="448" y="188" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">c (open)</text>
        <text x="536" y="160" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">arg(z − c) = α</text>

        <text x="450" y="214" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Half-line starts strictly at c (do NOT extend backwards)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 4.1 Forces & Equilibrium: Inclined Plane Resolution & Limiting Friction */
function A2InclinedFrictionDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-inc-arr-${uid}`;

  // Slope from (70, 184) up-right to (310, 64) -> angle = atan(120/240) = 26.565 deg
  // Particle at (190, 114) slightly above slope (normal offset ~10px)
  // Unit along slope up-right: (0.8944, -0.4472); unit normal up-left: (-0.4472, -0.8944)
  // Centre of block on slope: (190, 124) -> offset along normal by 12px -> (184.6, 113.3)
  return (
    <DiagramFrame
      title="Resolving Coplanar Forces on a Rough Inclined Plane (g = 10 m s⁻²)"
      caption="Resolve parallel and perpendicular to the plane: R = mg cos θ (+ any external component), while the weight component down the slope is mg sin θ. Friction F ≤ μR ALWAYS opposes the tendency of motion (F = μR when about to slip)."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Free-body force diagram on a rough inclined plane showing weight resolved into mg sin theta and mg cos theta, normal reaction R, and friction F"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-85" />
          </marker>
        </defs>

        {/* Ground & Ramp */}
        <line x1="48" y1="184" x2="344" y2="184" className="stroke-current opacity-55" strokeWidth="1.5" />
        <line x1="70" y1="184" x2="310" y2="64" className="stroke-current opacity-80" strokeWidth="2.4" />
        <line x1="310" y1="64" x2="310" y2="184" className="stroke-current opacity-25" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Angle theta */}
        <path d="M116,184 A46,46 0 0,0 111,164" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.8" />
        <text x="122" y="177" className="fill-[#D97706] dark:fill-[#FFD60A] text-[10px] font-bold">θ</text>

        {/* Tilted particle block */}
        <g transform="translate(184, 114) rotate(-26.57)">
          <rect x="-15" y="-10" width="30" height="20" rx="3" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        </g>

        {/* Normal Reaction R */}
        <line x1="184" y1="114" x2="152" y2="50" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <text x="148" y="42" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">R</text>

        {/* Applied pull / Friction up slope */}
        <line x1="184" y1="114" x2="256" y2="78" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <text x="256" y="70" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-bold">F (≤ μR)</text>

        {/* Weight mg vertically down */}
        <line x1="184" y1="114" x2="184" y2="196" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <text x="184" y="210" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">W = mg</text>

        {/* Weight components dashed */}
        <line x1="184" y1="114" x2="217" y2="178" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.7" strokeDasharray="4 2" markerEnd={`url(#${arrowId})`} />
        <line x1="217" y1="178" x2="184" y2="196" className="stroke-[#D97706] dark:stroke-[#FFD60A] opacity-75" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="228" y="172" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">mg cos θ</text>
        <text x="218" y="198" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-bold">mg sin θ</text>

        {/* Summary card on right */}
        <rect x="356" y="34" width="224" height="156" rx="12" className="fill-black/[0.03] dark:fill-white/[0.04] stroke-current opacity-15" strokeWidth="1.2" />
        <text x="468" y="56" textAnchor="middle" className="fill-current text-[10.5px] font-bold">Equilibrium Checklist</text>
        <text x="372" y="80" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-semibold">1. ⊥ plane: R = mg cos θ</text>
        <text x="372" y="102" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.2px] font-semibold">2. ∥ plane: ΣF = 0 (or ma)</text>
        <text x="372" y="124" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.2px] font-semibold">3. About to slip: F = μR</text>
        <text x="372" y="146" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.2px] font-semibold">4. Always use g = 10 m s⁻²</text>
        <text x="372" y="170" className="fill-current opacity-75 text-[8.5px]">Reverse F if tendency reverses!</text>
      </svg>
    </DiagramFrame>
  );
}

/** 4.2 & 4.3 Kinematics v-t Graph (Displacement vs Distance) + 1D Momentum Collision */
function A2KinematicsMomentumDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-kin-arr-${uid}`;

  return (
    <DiagramFrame
      title="v–t Graph: Displacement vs Total Distance (Left) & 1D Conservation of Momentum (Right)"
      caption="Left: Areas below the t-axis have negative displacement, so find t where v = 0 and integrate |v| piece-by-piece for distance. Right: For direct 1D impact, total momentum is conserved along a single chosen +ve direction."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Velocity time graph showing positive and negative areas alongside before and after 1D momentum collision diagram"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-75" />
          </marker>
        </defs>

        {/* Left panel: v-t graph */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          v–t Graph: Split Distance at v = 0
        </text>
        <line x1="36" y1="118" x2="266" y2="118" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="48" y1="184" x2="48" y2="34" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="270" y="121" className="fill-current opacity-70 text-[9px] font-semibold">t</text>
        <text x="54" y="38" className="fill-current opacity-70 text-[9px] font-semibold">v</text>

        {/* Positive triangle/trapezium A1: (48,60) -> (162,118) */}
        <polygon points="48,118 48,60 162,118" className="fill-[#0071E3]/16 dark:fill-[#0A84FF]/22" />
        {/* Negative triangle A2: (162,118) -> (234,154) -> (234,118) */}
        <polygon points="162,118 234,154 234,118" className="fill-[#DC2626]/16 dark:fill-[#FF6961]/22" />

        <line x1="48" y1="60" x2="234" y2="154" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        <circle cx="162" cy="118" r="3.6" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="84" y="102" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">+A₁</text>
        <text x="208" y="135" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">−A₂</text>
        <text x="164" y="109" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">v = 0</text>
        <text x="148" y="200" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          Displacement = A₁ − A₂ · Distance = A₁ + A₂
        </text>
        <text x="148" y="214" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">
          Slope = dv/dt = a · Area = ∫ v dt = Δs
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Momentum */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          1D Direct Impact &amp; Coalescence
        </text>

        {/* Sign convention arrow */}
        <line x1="330" y1="36" x2="386" y2="36" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" markerEnd={`url(#${arrowId})`} />
        <text x="394" y="39" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">+ve direction</text>

        {/* Before */}
        <text x="326" y="64" className="fill-current opacity-70 text-[8.8px] font-semibold">Before:</text>
        <circle cx="378" cy="84" r="14" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="378" y="87" textAnchor="middle" className="fill-current text-[9px] font-bold">m₁</text>
        <line x1="395" y1="84" x2="432" y2="84" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="412" y="75" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">u₁</text>

        <circle cx="514" cy="84" r="14" className="fill-[#D97706]/15 dark:fill-[#FFD60A]/22 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="514" y="87" textAnchor="middle" className="fill-current text-[9px] font-bold">m₂</text>
        <line x1="497" y1="84" x2="462" y2="84" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="480" y="75" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">−u₂</text>

        {/* After (coalesced) */}
        <text x="326" y="130" className="fill-current opacity-70 text-[8.8px] font-semibold">Coalesce:</text>
        <circle cx="436" cy="148" r="14" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <circle cx="464" cy="148" r="14" className="fill-[#D97706]/15 dark:fill-[#FFD60A]/22 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="450" y="151" textAnchor="middle" className="fill-current text-[8.5px] font-bold">m₁+m₂</text>
        <line x1="482" y1="148" x2="526" y2="148" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="504" y="139" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">v</text>

        <text x="450" y="192" textAnchor="middle" className="fill-current text-[9px] font-semibold">
          m₁u₁ + m₂(−u₂) = (m₁ + m₂)v
        </text>
        <text x="450" y="210" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">
          No restitution e or impulse J tested in 9709 Paper 4
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 4.4 Newton's Laws: Connected Particles (Smooth Pulley & Car + Towbar) */
function A2PulleyConnectedDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-pul-arr-${uid}`;

  return (
    <DiagramFrame
      title="Connected Particles: Smooth Pulley (Left) & Car Towing a Trailer (Right)"
      caption="Left: Light inextensible string + smooth pulley give equal acceleration a and equal tension T on both sides; write F = ma for EACH particle separately. Right: Use a separate F = ma equation for the trailer to find rope tension or towbar thrust T."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Smooth pulley connected masses alongside a car towing a trailer with separate free body forces"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-80" />
          </marker>
        </defs>

        {/* Left panel: Smooth pulley */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Smooth Pulley (m₂ &gt; m₁)
        </text>

        {/* Support + Pulley */}
        <line x1="148" y1="28" x2="148" y2="52" className="stroke-current opacity-55" strokeWidth="2.5" />
        <circle cx="148" cy="54" r="16" className="fill-black/[0.04] dark:fill-white/[0.06] stroke-current opacity-75" strokeWidth="2" />
        <circle cx="148" cy="54" r="2.5" className="fill-current" />

        {/* Strings */}
        <line x1="132" y1="54" x2="132" y2="128" className="stroke-current opacity-75" strokeWidth="1.6" />
        <line x1="164" y1="54" x2="164" y2="146" className="stroke-current opacity-75" strokeWidth="1.6" />

        {/* Mass m1 (left, goes up) */}
        <rect x="118" y="128" width="28" height="24" rx="4" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="132" y="143" textAnchor="middle" className="fill-current text-[9.5px] font-bold">m₁</text>
        <line x1="132" y1="128" x2="132" y2="92" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="122" y="102" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">T</text>
        <line x1="132" y1="152" x2="132" y2="184" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="132" y="196" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">m₁g</text>
        <line x1="94" y1="146" x2="94" y2="120" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd={`url(#${arrowId})`} />
        <text x="86" y="136" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">a</text>

        {/* Mass m2 (right, goes down) */}
        <rect x="150" y="146" width="28" height="24" rx="4" className="fill-[#D97706]/15 dark:fill-[#FFD60A]/22 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="164" y="161" textAnchor="middle" className="fill-current text-[9.5px] font-bold">m₂</text>
        <line x1="164" y1="146" x2="164" y2="110" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="174" y="120" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">T</text>
        <line x1="164" y1="170" x2="164" y2="202" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="180" y="200" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">m₂g</text>
        <line x1="202" y1="142" x2="202" y2="168" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd={`url(#${arrowId})`} />
        <text x="210" y="158" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">a</text>

        <text x="228" y="88" className="fill-current text-[8.8px] font-semibold">T − m₁g = m₁a</text>
        <text x="228" y="106" className="fill-current text-[8.8px] font-semibold">m₂g − T = m₂a</text>

        <line x1="306" y1="16" x2="306" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Car + Trailer */}
        <text x="454" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Car &amp; Trailer (Towbar / Rope)
        </text>
        <line x1="322" y1="144" x2="584" y2="144" className="stroke-current opacity-40" strokeWidth="1.4" />

        {/* Trailer */}
        <rect x="348" y="104" width="58" height="36" rx="5" className="fill-[#D97706]/14 dark:fill-[#FFD60A]/20 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        <text x="377" y="126" textAnchor="middle" className="fill-current text-[9.5px] font-bold">Trailer</text>
        {/* Towbar */}
        <line x1="406" y1="122" x2="454" y2="122" className="stroke-current opacity-75" strokeWidth="3" />
        {/* Car */}
        <rect x="454" y="98" width="74" height="42" rx="6" className="fill-[#0071E3]/14 dark:fill-[#0A84FF]/20 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="491" y="123" textAnchor="middle" className="fill-current text-[9.5px] font-bold">Car</text>

        {/* Forces */}
        <line x1="348" y1="122" x2="318" y2="122" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="328" y="114" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">R₂</text>

        <line x1="408" y1="112" x2="432" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" markerEnd={`url(#${arrowId})`} />
        <line x1="452" y1="112" x2="428" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" markerEnd={`url(#${arrowId})`} />
        <text x="430" y="102" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">T ↔ T</text>

        <line x1="528" y1="122" x2="574" y2="122" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <text x="556" y="112" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.2px] font-bold">Drive D</text>

        <text x="454" y="176" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          Whole system: D − R₁ − R₂ = (m₁ + m₂)a
        </text>
        <text x="454" y="194" textAnchor="middle" className="fill-current opacity-80 text-[8.5px]">
          Trailer alone: T − R₂ = m₂a (or negative T = thrust if braking)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 4.5 Energy, Work & Power: Work-Energy Principle on Slope + Car Power P = Fv */
function A2WorkEnergyDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-we-arr-${uid}`;

  return (
    <DiagramFrame
      title="Work–Energy Principle on a Slope (Left) & Power–Force–Velocity P = Fv (Right)"
      caption="Left: Always use vertical height gain Δh = d sin θ inside ΔGPE = mg Δh, never slope distance d. Right: For a vehicle moving up a hill at speed v, driving force is F = P / v, and at maximum speed a = 0 so F = R + mg sin θ."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Work energy principle on an inclined slope showing vertical height d sin theta alongside car power force P over v"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-80" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Work–Energy on Curved/Inclined Path
        </text>
        <line x1="44" y1="168" x2="278" y2="168" className="stroke-current opacity-50" strokeWidth="1.2" />
        <line x1="56" y1="168" x2="254" y2="68" className="stroke-current opacity-75" strokeWidth="2.2" />
        <line x1="254" y1="68" x2="254" y2="168" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" strokeDasharray="4 2" />

        <text x="146" y="108" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">d</text>
        <text x="260" y="122" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.2px] font-bold">Δh = d sin θ</text>
        <text x="102" y="160" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">θ</text>

        <circle cx="78" cy="151" r="7" className="fill-[#0071E3]/25 dark:fill-[#0A84FF]/30 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <circle cx="236" cy="71" r="7" className="fill-[#248A3D]/25 dark:fill-[#30D158]/30 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" />

        <text x="148" y="192" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          WD(Driving) = ΔKE + ΔGPE + WD(Friction)
        </text>
        <text x="148" y="208" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">
          Smooth curve: ΔKE + ΔGPE = 0 (½mv² − ½mu² = −mgΔh)
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Car power */}
        <text x="452" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Power P = Fv on a Hill
        </text>
        <line x1="336" y1="168" x2="554" y2="58" className="stroke-current opacity-65" strokeWidth="2.2" />
        <g transform="translate(446, 102) rotate(-26.8)">
          <rect x="-24" y="-12" width="48" height="22" rx="4" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/22 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
          <text x="0" y="3" textAnchor="middle" className="fill-current text-[8.8px] font-bold">v</text>
        </g>

        <line x1="468" y1="90" x2="514" y2="67" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd={`url(#${arrowId})`} />
        <text x="510" y="57" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">F = P / v</text>

        <line x1="422" y1="114" x2="380" y2="135" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
        <text x="366" y="128" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">R + mg sin θ</text>

        <text x="452" y="190" textAnchor="middle" className="fill-current text-[9px] font-semibold">
          P/v − R − mg sin θ = ma
        </text>
        <text x="452" y="208" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">
          At max speed: a = 0 ⇒ v_max = P / (R + mg sin θ)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 6.1 Poisson Distribution & Binomial / Normal Approximations */
function A2PoissonApproxDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-po-arr-${uid}`;

  // Left: Po(3.2) bar heights proportional to e^-3.2 * 3.2^r / r!
  const probs = [0.041, 0.130, 0.209, 0.223, 0.178, 0.114, 0.061, 0.028];
  const base = 166;

  return (
    <DiagramFrame
      title="Poisson Distribution Po(λ) (Left) & 9709 Approximation Roadmap (Right)"
      caption="Left: Discrete bars for X ~ Po(λ) with mean = variance = λ. Right: Use Po(np) to approximate B(n, p) when n > 50 and np < 5; use N(λ, λ) with ±0.5 continuity correction to approximate Po(λ) when λ > 15."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Poisson discrete probability bar chart alongside approximation thresholds for binomial and normal distributions"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-70" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="148" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Discrete Poisson Bars (e.g. λ = 3.2)
        </text>
        <line x1="36" y1={base} x2="274" y2={base} className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="42" y1={base} x2="42" y2="38" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />

        {probs.map((p, r) => {
          const h = p * 460;
          const bx = 54 + r * 26;
          return (
            <g key={r}>
              <rect
                x={bx}
                y={base - h}
                width="18"
                height={h}
                rx="2"
                className="fill-[#0071E3]/22 dark:fill-[#0A84FF]/28 stroke-[#0071E3] dark:stroke-[#0A84FF]"
                strokeWidth="1.4"
              />
              <text x={bx + 9} y={base + 14} textAnchor="middle" className="fill-current text-[8.8px] font-semibold">{r}</text>
            </g>
          );
        })}

        <text x="156" y="48" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">
          E(X) = Var(X) = λ
        </text>
        <text x="148" y="206" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Independent Poissons: X + Y ~ Po(λ₁ + λ₂)
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Approximation flow */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Distribution Approximations (Paper 6)
        </text>

        {/* Box 1: Binomial -> Poisson */}
        <rect x="322" y="38" width="256" height="68" rx="10" className="fill-[#248A3D]/8 dark:fill-[#30D158]/12 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
        <text x="450" y="57" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">
          B(n, p) → Po(np)
        </text>
        <text x="450" y="75" textAnchor="middle" className="fill-current text-[9px] font-semibold">
          Condition: n &gt; 50 and np &lt; 5 (approx.)
        </text>
        <text x="450" y="92" textAnchor="middle" className="fill-current opacity-75 text-[8.3px]">
          Discrete → Discrete (NO continuity correction)
        </text>

        {/* Box 2: Poisson -> Normal */}
        <rect x="322" y="122" width="256" height="74" rx="10" className="fill-[#D97706]/8 dark:fill-[#FFD60A]/12 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.5" />
        <text x="450" y="141" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[10px] font-bold">
          Po(λ) → N(λ, λ)
        </text>
        <text x="450" y="159" textAnchor="middle" className="fill-current text-[9px] font-semibold">
          Condition: λ &gt; 15 (approx.), σ = √λ
        </text>
        <text x="450" y="177" textAnchor="middle" className="fill-current opacity-80 text-[8.3px]">
          Discrete → Continuous: MUST apply ±0.5 correction
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 6.3 Continuous Random Variable PDF: Total Area = 1 & Median / Percentile Split */
function A2ContinuousPdfDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-pdf-arr-${uid}`;

  // PDF on [0, 3]: f(x) = (4/9) x (3 - x) or simple parabola peaking at x = 1.5 -> screen x = 60..240, base y = 166
  // Better: asymmetric PDF f(x) = 3x²/8 on [0, 2]: median m = 2^(2/3) ≈ 1.587
  // x in [0, 2] -> sx = 64 + x * 140 (width 280 -> 64 to 344), peak f(2) = 1.5 -> sy = 166 - f*72
  const pdfCurve = samplePath(0, 2, 40, (x) => [64 + x * 140, 166 - ((3 * x * x) / 8) * 72]);
  const medX = Math.cbrt(4); // 1.5874
  const medArea = `${samplePath(0, medX, 32, (x) => [64 + x * 140, 166 - ((3 * x * x) / 8) * 72])} L${(64 + medX * 140).toFixed(1)},166 L64,166 Z`;
  const upperArea = `${samplePath(medX, 2, 16, (x) => [64 + x * 140, 166 - ((3 * x * x) / 8) * 72])} L344,166 L${(64 + medX * 140).toFixed(1)},166 Z`;

  return (
    <DiagramFrame
      title="Probability Density Function f(x): Total Area = 1 & Median / Percentile Split"
      caption="Left: f(x) ≥ 0 everywhere and the total area ∫ f(x) dx = 1. The median m splits the area into two halves of 0.5 (no formal CDF F(x) needed—integrate f(x) directly from the lower endpoint to m)."
    >
      <svg
        viewBox="0 0 600 222"
        className="w-full h-auto"
        role="img"
        aria-label="Continuous probability density curve shaded into left and right halves of area 0.5 at median m"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        <text x="200" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Single-Interval PDF f(x) on [a, b]
        </text>
        <line x1="42" y1="166" x2="366" y2="166" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="64" y1="184" x2="64" y2="34" className="stroke-current opacity-65" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <text x="370" y="169" className="fill-current opacity-70 text-[9px] font-semibold">x</text>
        <text x="70" y="38" className="fill-current opacity-70 text-[9px] font-semibold">f(x)</text>

        <path d={medArea} className="fill-[#0071E3]/18 dark:fill-[#0A84FF]/24" />
        <path d={upperArea} className="fill-[#248A3D]/18 dark:fill-[#30D158]/24" />
        <path d={pdfCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />
        <line x1="344" y1="58" x2="344" y2="166" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <line x1={64 + medX * 140} y1="98" x2={64 + medX * 140} y2="166" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" strokeDasharray="4 2" />

        <text x="64" y="180" textAnchor="middle" className="fill-current text-[9px] font-bold">a</text>
        <text x={64 + medX * 140} y="180" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">m</text>
        <text x="344" y="180" textAnchor="middle" className="fill-current text-[9px] font-bold">b</text>

        <text x="234" y="144" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">Area = 0.5</text>
        <text x="315" y="144" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">0.5</text>
        <text x="200" y="206" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          For continuous X: P(X = c) = 0 so P(X ≤ c) = P(X &lt; c)
        </text>

        {/* Right key formulas card */}
        <rect x="394" y="34" width="186" height="154" rx="12" className="fill-black/[0.03] dark:fill-white/[0.04] stroke-current opacity-15" strokeWidth="1.2" />
        <text x="487" y="56" textAnchor="middle" className="fill-current text-[10px] font-bold">PDF Integrals</text>
        <text x="408" y="80" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">1. ∫ₐᵇ f(x) dx = 1 (finds k)</text>
        <text x="408" y="102" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">2. pᵗʰ %ile: ∫ₐᵖ f(x) dx = p/100</text>
        <text x="408" y="124" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">3. E(X) = ∫ₐᵇ x f(x) dx</text>
        <text x="408" y="146" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9px] font-semibold">4. Var(X) = ∫ x²f(x) dx − μ²</text>
        <text x="408" y="170" className="fill-current opacity-75 text-[8.4px]">Infinite domains use lim → ∞</text>
      </svg>
    </DiagramFrame>
  );
}

/** 6.4 Sampling & Estimation: Distribution of Sample Mean X̄ & Confidence Interval */
function A2CltCiDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-clt-arr-${uid}`;

  // Left: Wide parent vs narrow Xbar curve centered at 150, base 166
  const popCurve = samplePath(-3.0, 3.0, 56, (z) => [150 + z * 40, 166 - normalPdf(z) * 52]);
  const barCurve = samplePath(-2.2, 2.2, 56, (z) => [150 + z * 20, 166 - normalPdf(z) * 102]);

  // Right: Confidence interval bar around xbar
  return (
    <DiagramFrame
      title="Central Limit Theorem: Parent X vs Sample Mean X̄ (Left) & Confidence Interval (Right)"
      caption="Left: Regardless of parent shape (for large n), X̄ ~ N(μ, σ²/n) has the SAME mean μ and a much narrower spread σ/√n. Right: A C% confidence interval x̄ ± z(σ/√n) captures μ in C% of repeated samples (wider C% → larger z → wider interval)."
    >
      <svg
        viewBox="0 0 600 222"
        className="w-full h-auto"
        role="img"
        aria-label="Narrow sample mean normal curve compared to wider parent distribution alongside confidence interval x bar plus minus z sigma over root n"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="150" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          CLT: Sample Mean Tightens by 1/√n
        </text>
        <line x1="28" y1="166" x2="274" y2="166" className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <line x1="150" y1="166" x2="150" y2="42" className="stroke-current opacity-35" strokeWidth="1.2" strokeDasharray="3 3" />

        <path d={popCurve} fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" strokeDasharray="4 2" />
        <path d={barCurve} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />

        <text x="150" y="182" textAnchor="middle" className="fill-current text-[9.5px] font-bold">μ</text>
        <text x="230" y="128" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">X (sd = σ)</text>
        <text x="192" y="72" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">X̄ ~ N(μ, σ²/n)</text>
        <text x="150" y="206" textAnchor="middle" className="fill-current opacity-80 text-[8.6px]">
          Unbiased s² divides by (n − 1), NOT n!
        </text>

        <line x1="296" y1="16" x2="296" y2="212" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: CI diagram */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Confidence Interval Structure
        </text>

        <line x1="336" y1="98" x2="564" y2="98" className="stroke-current opacity-35" strokeWidth="1.2" />
        <line x1="364" y1="84" x2="364" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <line x1="536" y1="84" x2="536" y2="112" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <line x1="364" y1="98" x2="536" y2="98" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="3.2" />
        <circle cx="450" cy="98" r="4.5" className="fill-[#0071E3] dark:fill-[#0A84FF]" />

        <text x="450" y="80" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">x̄ (or p̂)</text>
        <text x="364" y="128" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">Lower</text>
        <text x="536" y="128" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.8px] font-bold">Upper</text>
        <text x="407" y="64" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">−z·SE</text>
        <text x="493" y="64" textAnchor="middle" className="fill-current opacity-75 text-[8.4px]">+z·SE</text>

        <rect x="326" y="142" width="248" height="64" rx="10" className="fill-black/[0.03] dark:fill-white/[0.04] stroke-current opacity-15" strokeWidth="1" />
        <text x="450" y="160" textAnchor="middle" className="fill-current text-[8.8px] font-semibold">
          90%: z = 1.645 · 95%: z = 1.960 · 99%: z = 2.576
        </text>
        <text x="450" y="177" textAnchor="middle" className="fill-current opacity-80 text-[8.5px]">
          Mean CI: x̄ ± z(σ/√n) (or s/√n if σ unknown, n large)
        </text>
        <text x="450" y="193" textAnchor="middle" className="fill-current opacity-80 text-[8.5px]">
          Prop CI: p̂ ± z√(p̂(1 − p̂)/n)
        </text>
      </svg>
    </DiagramFrame>
  );
}

/** 6.5 Hypothesis Tests: 1-Tailed vs 2-Tailed Rejection Regions & Type I / Type II Errors */
function A2HypothesisTailsDiagram() {
  const uid = useId().replace(/:/g, '');
  const arrowId = `a2-hyp-arr-${uid}`;

  // Left: 2-tail normal bell curve centered at 150, base 166
  const cx = 150;
  const sig = 34;
  const base = 166;
  const bell = samplePath(-3.1, 3.1, 60, (z) => [cx + z * sig, base - normalPdf(z) * 98]);
  const leftTail = `${samplePath(-3.1, -1.96, 20, (z) => [cx + z * sig, base - normalPdf(z) * 98])} L${(cx - 1.96 * sig).toFixed(1)},${base} L${(cx - 3.1 * sig).toFixed(1)},${base} Z`;
  const rightTail = `${samplePath(1.96, 3.1, 20, (z) => [cx + z * sig, base - normalPdf(z) * 98])} L${(cx + 3.1 * sig).toFixed(1)},${base} L${(cx + 1.96 * sig).toFixed(1)},${base} Z`;

  // Right: Type I vs Type II overlapping H0 (centered at 410) and H1 (centered at 490), crit line at x = 456
  const h0Bell = samplePath(-2.8, 2.8, 52, (z) => [410 + z * 30, base - normalPdf(z) * 92]);
  const h1Bell = samplePath(-2.8, 2.8, 52, (z) => [494 + z * 30, base - normalPdf(z) * 92]);
  const critX = 456;
  const zCritH0 = (critX - 410) / 30; // +1.533
  const zCritH1 = (critX - 494) / 30; // -1.267
  const typeI = `${samplePath(zCritH0, 2.8, 20, (z) => [410 + z * 30, base - normalPdf(z) * 92])} L${(410 + 2.8 * 30).toFixed(1)},${base} L${critX},${base} Z`;
  const typeII = `${samplePath(-2.8, zCritH1, 20, (z) => [494 + z * 30, base - normalPdf(z) * 92])} L${critX},${base} L${(494 - 2.8 * 30).toFixed(1)},${base} Z`;

  return (
    <DiagramFrame
      title="Two-Tailed Rejection Regions (Left) & Type I (α) vs Type II (β) Errors (Right)"
      caption="Left: A two-tailed test at level α puts α/2 in EACH tail (±1.96 for 5%). Right: Type I error rejects a TRUE H₀ (area under H₀ past critical line); Type II error fails to reject a FALSE H₀ (area under H₁ inside acceptance region)."
    >
      <svg
        viewBox="0 0 600 225"
        className="w-full h-auto"
        role="img"
        aria-label="Two-tailed hypothesis test critical regions alongside overlapping H0 and H1 curves illustrating Type I and Type II errors"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-current opacity-65" />
          </marker>
        </defs>

        {/* Left panel */}
        <text x="150" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          2-Tailed Critical Region (H₁: μ ≠ μ₀)
        </text>
        <path d={leftTail} className="fill-[#DC2626]/28 dark:fill-[#FF6961]/32" />
        <path d={rightTail} className="fill-[#DC2626]/28 dark:fill-[#FF6961]/32" />
        <line x1="30" y1={base} x2="274" y2={base} className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <path d={bell} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <line x1={cx - 1.96 * sig} y1="120" x2={cx - 1.96 * sig} y2={base} className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" strokeDasharray="3 2" />
        <line x1={cx + 1.96 * sig} y1="120" x2={cx + 1.96 * sig} y2={base} className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.6" strokeDasharray="3 2" />

        <text x={cx} y="128" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-bold">Accept H₀ (1 − α)</text>
        <text x="64" y="146" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">α/2</text>
        <text x="236" y="146" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">α/2</text>
        <text x={cx - 1.96 * sig} y="180" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">−z</text>
        <text x={cx} y="180" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">0</text>
        <text x={cx + 1.96 * sig} y="180" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">+z</text>
        <text x="150" y="206" textAnchor="middle" className="fill-current opacity-80 text-[8.5px]">
          1-tail puts full α on ONE side only
        </text>

        <line x1="296" y1="16" x2="296" y2="214" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: Type I & Type II */}
        <text x="450" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">
          Type I (α) vs Type II (β) Error Probabilities
        </text>
        <path d={typeII} className="fill-[#D97706]/24 dark:fill-[#FFD60A]/26" />
        <path d={typeI} className="fill-[#DC2626]/28 dark:fill-[#FF6961]/32" />
        <line x1="316" y1={base} x2="584" y2={base} className="stroke-current opacity-60" strokeWidth="1.2" markerEnd={`url(#${arrowId})`} />
        <path d={h0Bell} fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        <path d={h1Bell} fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <line x1={critX} y1="46" x2={critX} y2={base + 4} className="stroke-current opacity-80" strokeWidth="1.8" strokeDasharray="4 2" />

        <text x="410" y="64" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">H₀ true</text>
        <text x="494" y="64" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">H₁ true</text>
        <text x={critX} y="42" textAnchor="middle" className="fill-current text-[8.5px] font-bold">Critical Value</text>

        <text x="434" y="156" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.8px] font-bold">β (II)</text>
        <text x="476" y="156" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.8px] font-bold">α (I)</text>

        <text x="450" y="192" textAnchor="middle" className="fill-current text-[8.6px] font-semibold">
          P(Type I) = P(Reject H₀ | H₀ true) ≤ α
        </text>
        <text x="450" y="208" textAnchor="middle" className="fill-current text-[8.6px] font-semibold">
          P(Type II) = P(Accept H₀ | H₁ true)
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
  'maths-a2-modulus-graphs': A2ModulusGraphsDiagram,
  'maths-a2-exp-log-inverse': A2ExpLogInverseDiagram,
  'maths-a2-trig-harmonic': A2TrigHarmonicDiagram,
  'maths-a2-iteration-cobweb': A2IterationCobwebDiagram,
  'maths-a2-vectors-3d': A2Vectors3dDiagram,
  'maths-a2-argand-loci': A2ArgandLociDiagram,
  'maths-a2-inclined-friction': A2InclinedFrictionDiagram,
  'maths-a2-kinematics-momentum': A2KinematicsMomentumDiagram,
  'maths-a2-pulley-connected': A2PulleyConnectedDiagram,
  'maths-a2-work-energy': A2WorkEnergyDiagram,
  'maths-a2-poisson-approx': A2PoissonApproxDiagram,
  'maths-a2-continuous-pdf': A2ContinuousPdfDiagram,
  'maths-a2-clt-ci': A2CltCiDiagram,
  'maths-a2-hypothesis-tails': A2HypothesisTailsDiagram,
};

export function MathsDiagram({ id }: MathsDiagramProps) {
  const Component = MATHS_DIAGRAM_MAP[id];
  if (!Component) return null;
  return <Component />;
}
