import type { PhysicsDiagramId } from '../../types/caie';
import { PhysicsA2Diagram } from './PhysicsA2Diagrams';

interface PhysicsDiagramProps {
  id: PhysicsDiagramId;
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

function VectorResolutionDiagram() {
  return (
    <DiagramFrame
      title="Perpendicular Components & Closed Vector Triangle"
      caption="Left: resolve any vector F into orthogonal components Fₓ = F cos θ and Fᵧ = F sin θ. Right: three coplanar forces in equilibrium form a closed head-to-tail triangle."
    >
      <svg viewBox="0 0 520 190" className="w-full h-auto" role="img" aria-label="Vector resolution into perpendicular components and equilibrium vector triangle">
        <defs>
          <marker id="pv-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pv-arrow-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id="pv-arrow-o" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          </marker>
          <marker id="pv-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left panel: components */}
        <text x="125" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Perpendicular Resolution</text>
        <line x1="45" y1="150" x2="225" y2="150" className="stroke-current opacity-25" strokeWidth="1" />
        <line x1="45" y1="150" x2="45" y2="35" className="stroke-current opacity-25" strokeWidth="1" />
        {/* Dashed projections */}
        <line x1="185" y1="55" x2="185" y2="150" className="stroke-current opacity-35" strokeDasharray="4 3" strokeWidth="1" />
        <line x1="45" y1="55" x2="185" y2="55" className="stroke-current opacity-35" strokeDasharray="4 3" strokeWidth="1" />
        {/* Right-angle marker */}
        <path d="M175,150 L175,140 L185,140" fill="none" className="stroke-current opacity-40" strokeWidth="1" />
        {/* Vectors */}
        <line x1="45" y1="150" x2="182" y2="57" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" markerEnd="url(#pv-arrow-b)" />
        <line x1="45" y1="150" x2="181" y2="150" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd="url(#pv-arrow-g)" />
        <line x1="45" y1="150" x2="45" y2="59" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" markerEnd="url(#pv-arrow-o)" />
        {/* Angle arc */}
        <path d="M82,150 A37,37 0 0,0 75,129" fill="none" className="stroke-current opacity-65" strokeWidth="1.2" />
        <text x="88" y="140" className="fill-current text-[11px] font-medium">θ</text>
        <text x="108" y="92" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[12px] font-bold">F</text>
        <text x="115" y="170" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-semibold">Fₓ = F cos θ</text>
        <text x="36" y="102" textAnchor="end" className="fill-[#D97706] dark:fill-[#FFD60A] text-[10.5px] font-semibold">Fᵧ</text>
        <text x="115" y="45" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-medium">Fᵧ = F sin θ</text>

        {/* Divider */}
        <line x1="258" y1="22" x2="258" y2="172" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right panel: closed vector triangle */}
        <text x="390" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Closed Vector Triangle (ΣF = 0)</text>
        {/* Triangle head-to-tail */}
        <line x1="305" y1="145" x2="462" y2="145" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd="url(#pv-arrow-g)" />
        <line x1="465" y1="145" x2="365" y2="52" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd="url(#pv-arrow-b)" />
        <line x1="362" y1="49" x2="306" y2="141" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#pv-arrow-r)" />
        <text x="385" y="164" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[11px] font-semibold">F₁ (horizontal)</text>
        <text x="430" y="92" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[11px] font-semibold">F₂ (tension)</text>
        <text x="320" y="92" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[11px] font-semibold">F₃ (weight)</text>
        <text x="385" y="122" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-medium">Head-to-tail</text>
        <text x="385" y="133" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-medium">closed = zero gap</text>
      </svg>
    </DiagramFrame>
  );
}

function MotionGraphsDiagram() {
  return (
    <DiagramFrame
      title="Uniformly Accelerated Motion Graphs (s–t, v–t, a–t)"
      caption="Gradient of s–t gives velocity v. Gradient of v–t gives constant acceleration a; shaded area under v–t gives displacement s = ½(u + v)t = ut + ½at²."
    >
      <svg viewBox="0 0 540 165" className="w-full h-auto" role="img" aria-label="Displacement-time, velocity-time and acceleration-time graphs for uniform acceleration">
        {/* s-t graph */}
        <g transform="translate(22,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">s–t graph</text>
          <line x1="20" y1="115" x2="145" y2="115" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="115" x2="20" y2="8" className="stroke-current opacity-55" strokeWidth="1.4" />
          <path d="M20,115 Q85,108 135,18" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
          {/* Tangent cue */}
          <line x1="78" y1="90" x2="128" y2="30" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="148" y="119" className="fill-current text-[10px] font-mono">t</text>
          <text x="12" y="14" textAnchor="end" className="fill-current text-[10px] font-mono">s</text>
          <text x="72" y="133" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-medium">gradient = v</text>
        </g>

        {/* v-t graph */}
        <g transform="translate(198,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">v–t graph</text>
          {/* Shaded area */}
          <polygon points="20,115 20,82 135,24 135,115" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/20" />
          <line x1="20" y1="115" x2="145" y2="115" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="115" x2="20" y2="8" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="82" x2="135" y2="24" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
          <text x="14" y="85" textAnchor="end" className="fill-current text-[9.5px] font-mono">u</text>
          <text x="14" y="27" textAnchor="end" className="fill-current text-[9.5px] font-mono">v</text>
          <text x="148" y="119" className="fill-current text-[10px] font-mono">t</text>
          <text x="82" y="86" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">Area = s</text>
          <text x="72" y="133" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-medium">gradient = a</text>
        </g>

        {/* a-t graph */}
        <g transform="translate(374,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">a–t graph</text>
          <rect x="20" y="55" width="115" height="60" className="fill-[#7C3AED]/12 dark:fill-[#BF5AF2]/18" />
          <line x1="20" y1="115" x2="145" y2="115" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="115" x2="20" y2="8" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="55" x2="135" y2="55" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.4" />
          <text x="14" y="58" textAnchor="end" className="fill-current text-[9.5px] font-mono">a</text>
          <text x="148" y="119" className="fill-current text-[10px] font-mono">t</text>
          <text x="78" y="88" textAnchor="middle" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-semibold">Area = Δv</text>
          <text x="72" y="133" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-medium">constant a</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function ProjectilePathDiagram() {
  return (
    <DiagramFrame
      title="Projectile Trajectory (Air Resistance Negligible)"
      caption="Horizontal velocity vₓ = u cos θ stays constant throughout. Vertical velocity vᵧ accelerates downwards at g = 9.81 m s⁻²; at peak height, vᵧ = 0 while a = g downwards."
    >
      <svg viewBox="0 0 500 185" className="w-full h-auto" role="img" aria-label="Parabolic projectile motion showing constant horizontal velocity and changing vertical velocity">
        <defs>
          <marker id="pp-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pp-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>
        {/* Ground & y axis */}
        <line x1="35" y1="155" x2="465" y2="155" className="stroke-current opacity-55" strokeWidth="1.4" />
        <line x1="45" y1="155" x2="45" y2="20" className="stroke-current opacity-30" strokeWidth="1" />
        {/* Parabola */}
        <path d="M45,155 Q245,-40 445,155" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" strokeDasharray="5 3" />

        {/* Launch point */}
        <circle cx="45" cy="155" r="4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <line x1="45" y1="155" x2="98" y2="155" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#pp-arrow-b)" />
        <line x1="45" y1="155" x2="45" y2="90" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#pp-arrow-r)" />
        <text x="86" y="170" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">vₓ = u cos θ</text>
        <text x="39" y="118" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">u sin θ</text>

        {/* Peak */}
        <circle cx="245" cy="57" r="4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <line x1="245" y1="57" x2="298" y2="57" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#pp-arrow-b)" />
        <line x1="245" y1="57" x2="245" y2="155" className="stroke-current opacity-30" strokeDasharray="3 3" strokeWidth="1" />
        <text x="245" y="34" textAnchor="middle" className="fill-current text-[10px] font-semibold">Peak: vᵧ = 0, a = g ↓</text>
        <text x="285" y="49" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">vₓ</text>
        <text x="245" y="170" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">H max = (u sin θ)² / 2g</text>

        {/* Descent point */}
        <circle cx="365" cy="96" r="4" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
        <line x1="365" y1="96" x2="418" y2="96" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#pp-arrow-b)" />
        <line x1="365" y1="96" x2="365" y2="140" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" markerEnd="url(#pp-arrow-r)" />
        <text x="424" y="100" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">vₓ</text>
        <text x="372" y="132" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">vᵧ ↓</text>
      </svg>
    </DiagramFrame>
  );
}

function TerminalVelocityDiagram() {
  return (
    <DiagramFrame
      title="Motion with Air Resistance & Terminal Velocity"
      caption="Initial gradient = g (drag = 0). As speed rises, drag D increases so resultant force (W − D) decreases until D = W (acceleration = 0, constant terminal velocity vₜ)."
    >
      <svg viewBox="0 0 500 175" className="w-full h-auto" role="img" aria-label="Velocity-time graph approaching terminal velocity alongside free-body force diagrams">
        <defs>
          <marker id="tv-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="tv-arrow-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>
        {/* v-t curve */}
        <line x1="45" y1="145" x2="295" y2="145" className="stroke-current opacity-55" strokeWidth="1.4" />
        <line x1="45" y1="145" x2="45" y2="20" className="stroke-current opacity-55" strokeWidth="1.4" />
        {/* Asymptote */}
        <line x1="45" y1="42" x2="290" y2="42" className="stroke-current opacity-35" strokeDasharray="4 3" strokeWidth="1" />
        <text x="38" y="45" textAnchor="end" className="fill-current text-[10px] font-mono">vₜ</text>
        {/* Initial slope g */}
        <line x1="45" y1="145" x2="112" y2="42" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="108" y="65" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">slope = g</text>
        {/* Curve */}
        <path d="M45,145 Q90,46 285,43" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.5" />
        <text x="38" y="25" textAnchor="end" className="fill-current text-[10px] font-mono">v</text>
        <text x="300" y="149" className="fill-current text-[10px] font-mono">t</text>
        <text x="215" y="34" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">D = W, a = 0</text>

        {/* Free-body pair */}
        <g transform="translate(345,25)">
          <text x="26" y="0" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Falling</text>
          <circle cx="26" cy="58" r="11" className="fill-current opacity-15 stroke-current" strokeWidth="1.2" />
          <line x1="26" y1="47" x2="26" y2="27" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd="url(#tv-arrow-g)" />
          <line x1="26" y1="69" x2="26" y2="112" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#tv-arrow-r)" />
          <text x="36" y="32" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">D</text>
          <text x="36" y="106" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">W</text>
          <text x="26" y="130" textAnchor="middle" className="fill-current text-[9px]">W &gt; D (a ↓)</text>
        </g>

        <g transform="translate(425,25)">
          <text x="26" y="0" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Terminal</text>
          <circle cx="26" cy="58" r="11" className="fill-current opacity-15 stroke-current" strokeWidth="1.2" />
          <line x1="26" y1="47" x2="26" y2="12" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" markerEnd="url(#tv-arrow-g)" />
          <line x1="26" y1="69" x2="26" y2="104" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#tv-arrow-r)" />
          <text x="36" y="20" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">D</text>
          <text x="36" y="98" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">W</text>
          <text x="26" y="130" textAnchor="middle" className="fill-current text-[9px]">D = W (a = 0)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function MomentsEquilibriumDiagram() {
  return (
    <DiagramFrame
      title="Moment of a Force & Torque of a Couple"
      caption="Left: Moment = F × perpendicular distance d⊥ from pivot to line of action. Right: Couple produces pure rotation only; Torque = F × d (one force × separation between them)."
    >
      <svg viewBox="0 0 500 165" className="w-full h-auto" role="img" aria-label="Moment about a pivot and torque of a couple">
        <defs>
          <marker id="me-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="me-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: Pivot moment */}
        <text x="125" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Moment about Pivot</text>
        <rect x="42" y="76" width="175" height="8" rx="2" className="fill-current opacity-20 stroke-current" strokeWidth="1" />
        <polygon points="88,84 80,100 96,100" className="fill-[#1D1D1F] dark:fill-white" />
        <text x="88" y="114" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">Pivot</text>
        <line x1="196" y1="84" x2="196" y2="128" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd="url(#me-arrow-b)" />
        <text x="204" y="122" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[11px] font-bold">F</text>
        {/* Distance brace */}
        <line x1="88" y1="62" x2="196" y2="62" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="88" y1="57" x2="88" y2="67" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="196" y1="57" x2="196" y2="67" className="stroke-current opacity-55" strokeWidth="1.2" />
        <text x="142" y="54" textAnchor="middle" className="fill-current text-[10px] font-semibold">d⊥</text>
        <text x="125" y="148" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-mono font-semibold">M = F × d⊥ (CW)</text>

        <line x1="252" y1="20" x2="252" y2="152" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Couple */}
        <text x="378" y="18" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Torque of a Couple (ΣF = 0)</text>
        <line x1="315" y1="80" x2="440" y2="80" className="stroke-current opacity-35" strokeWidth="6" strokeLinecap="round" />
        <circle cx="378" cy="80" r="3" className="fill-current" />
        <line x1="315" y1="80" x2="315" y2="38" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#me-arrow-r)" />
        <line x1="440" y1="80" x2="440" y2="122" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#me-arrow-r)" />
        <text x="303" y="45" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[11px] font-bold">F</text>
        <text x="450" y="120" className="fill-[#DC2626] dark:fill-[#FF6961] text-[11px] font-bold">F</text>
        {/* Separation d */}
        <line x1="315" y1="106" x2="440" y2="106" className="stroke-current opacity-55" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="378" y="120" textAnchor="middle" className="fill-current text-[10px] font-semibold">separation d</text>
        <text x="378" y="148" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-mono font-semibold">τ = F × d (not 2Fd)</text>
      </svg>
    </DiagramFrame>
  );
}

function HydrostaticUpthrustDiagram() {
  return (
    <DiagramFrame
      title="Hydrostatic Pressure Difference & Archimedes’ Upthrust"
      caption="Pressure rises with depth (Δp = ρgΔh). Because bottom pressure p₂ > top pressure p₁, the net upward force on a submerged cylinder is F = (p₂ − p₁)A = ρgV."
    >
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Submerged cylinder in fluid showing pressure difference producing upthrust">
        <defs>
          <marker id="hu-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="hu-arrow-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>
        {/* Fluid container */}
        <rect x="65" y="25" width="210" height="130" rx="4" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/15 stroke-current opacity-40" strokeWidth="1.2" />
        <line x1="65" y1="25" x2="275" y2="25" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        <text x="170" y="17" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">Fluid surface (density ρ)</text>

        {/* Submerged block */}
        <rect x="130" y="60" width="80" height="62" rx="3" className="fill-white dark:fill-zinc-800 stroke-current" strokeWidth="1.6" />
        <text x="170" y="95" textAnchor="middle" className="fill-current text-[10px] font-semibold">Area A, vol V</text>

        {/* Pressure arrows */}
        <line x1="170" y1="36" x2="170" y2="57" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" markerEnd="url(#hu-arrow-b)" />
        <text x="180" y="47" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">p₁A</text>
        <line x1="170" y1="150" x2="170" y2="125" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" markerEnd="url(#hu-arrow-g)" />
        <text x="180" y="143" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">p₂A (larger)</text>

        {/* Depth marker */}
        <line x1="102" y1="60" x2="102" y2="122" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="97" y1="60" x2="107" y2="60" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="97" y1="122" x2="107" y2="122" className="stroke-current opacity-55" strokeWidth="1.2" />
        <text x="92" y="95" textAnchor="end" className="fill-current text-[10px] font-semibold">Δh</text>

        {/* Formula box */}
        <g transform="translate(300,45)">
          <rect x="0" y="0" width="142" height="92" rx="10" className="fill-current opacity-[0.04] stroke-current opacity-20" strokeWidth="1" />
          <text x="12" y="22" className="fill-current text-[10px] font-semibold">Δp = p₂ − p₁</text>
          <text x="12" y="39" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[11px] font-mono font-bold">Δp = ρgΔh</text>
          <text x="12" y="61" className="fill-current text-[10px] font-semibold">Upthrust = Δp × A</text>
          <text x="12" y="78" className="fill-[#248A3D] dark:fill-[#30D158] text-[11px] font-mono font-bold">F = ρg(AΔh) = ρgV</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function StressStrainFxDiagram() {
  return (
    <DiagramFrame
      title="Force–Extension (F–x) & Loading–Unloading Curves"
      caption="Within the limit of proportionality (P), Hooke’s law holds and Eₚ = ½Fx (shaded triangle). Beyond the elastic limit (E), plastic deformation leaves permanent extension."
    >
      <svg viewBox="0 0 520 180" className="w-full h-auto" role="img" aria-label="Force-extension graph showing elastic and plastic deformation and area for elastic potential energy">
        {/* Left: Elastic + plastic */}
        <g transform="translate(22,22)">
          <text x="108" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Metal Wire (Elastic → Plastic)</text>
          <polygon points="24,132 24,52 92,52 92,132" className="fill-none" />
          <polygon points="24,132 92,52 92,132" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/20" />
          <line x1="24" y1="132" x2="215" y2="132" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="24" y1="132" x2="24" y2="8" className="stroke-current opacity-55" strokeWidth="1.4" />
          {/* Loading curve */}
          <path d="M24,132 L92,52 Q105,36 122,33 L188,28" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
          {/* Unloading line parallel to elastic slope */}
          <line x1="168" y1="30" x2="108" y2="132" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Markers */}
          <circle cx="92" cy="52" r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />
          <text x="86" y="45" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">P</text>
          <circle cx="107" cy="39" r="3.5" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          <text x="107" y="26" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">E (elastic limit)</text>
          <text x="71" y="114" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">½Fx</text>
          <text x="150" y="92" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-medium">unload</text>
          <text x="108" y="148" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px]">permanent x</text>
          <text x="218" y="136" className="fill-current text-[10px] font-mono">x</text>
          <text x="16" y="15" textAnchor="end" className="fill-current text-[10px] font-mono">F</text>
        </g>

        <line x1="262" y1="22" x2="262" y2="162" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Stress-strain key */}
        <g transform="translate(285,22)">
          <text x="105" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Stress–Strain Gradient = E</text>
          <line x1="24" y1="132" x2="205" y2="132" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="24" y1="132" x2="24" y2="8" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="24" y1="132" x2="108" y2="24" className="stroke-[#7C3AED] dark:stroke-[#BF5AF2]" strokeWidth="2.4" />
          <line x1="24" y1="132" x2="168" y2="62" className="stroke-[#6E6E73] dark:stroke-[#A1A1A6]" strokeWidth="2" strokeDasharray="4 3" />
          <text x="114" y="26" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[9.5px] font-semibold">Stiff (high E)</text>
          <text x="172" y="65" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">Lower E</text>
          <text x="208" y="136" className="fill-current text-[10px] font-mono">ε</text>
          <text x="16" y="15" textAnchor="end" className="fill-current text-[10px] font-mono">σ</text>
          <text x="110" y="148" textAnchor="middle" className="fill-current text-[9px] font-mono">E = σ / ε = FL / Ax</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function WavePhaseCroDiagram() {
  return (
    <DiagramFrame
      title="Progressive Wave & Cathode-Ray Oscilloscope (CRO) Display"
      caption="Points separated by λ are in phase (Δφ = 2π rad); separated by λ/2 are in antiphase (Δφ = π rad). On a CRO, peak V₀ = (y-divs) × (y-gain) and T = (x-divs) × (time-base)."
    >
      <svg viewBox="0 0 520 175" className="w-full h-auto" role="img" aria-label="Sinusoidal wave showing wavelength, amplitude and phase alongside CRO screen grid">
        {/* Wave */}
        <g transform="translate(22,22)">
          <text x="135" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Displacement–Distance (λ, x₀, Δφ)</text>
          <line x1="12" y1="68" x2="275" y2="68" className="stroke-current opacity-45" strokeWidth="1.2" />
          <line x1="18" y1="125" x2="18" y2="12" className="stroke-current opacity-45" strokeWidth="1.2" />
          <path d="M18,68 C48,6 78,6 108,68 C138,130 168,130 198,68 C228,6 258,6 270,35" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
          {/* Wavelength brace */}
          <line x1="18" y1="138" x2="198" y2="138" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
          <line x1="18" y1="133" x2="18" y2="143" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
          <line x1="198" y1="133" x2="198" y2="143" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
          <text x="108" y="150" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">1 wavelength λ (2π rad)</text>
          {/* Amplitude */}
          <line x1="63" y1="22" x2="63" y2="68" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="68" y="47" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">x₀</text>
          {/* In-phase / antiphase dots */}
          <circle cx="18" cy="68" r="3" className="fill-[#248A3D] dark:fill-[#30D158]" />
          <circle cx="108" cy="68" r="3" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          <circle cx="198" cy="68" r="3" className="fill-[#248A3D] dark:fill-[#30D158]" />
          <text x="108" y="57" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-semibold">π rad</text>
        </g>

        {/* CRO screen */}
        <g transform="translate(332,24)">
          <text x="80" y="-8" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">CRO Screen (1 cm grid)</text>
          <rect x="0" y="0" width="160" height="120" rx="8" className="fill-[#0B1220] stroke-current opacity-40" strokeWidth="1.5" />
          {/* Grid lines */}
          {[32, 64, 96, 128].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="#334155" strokeWidth="0.7" />
          ))}
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" y1={y} x2="160" y2={y} stroke="#334155" strokeWidth="0.7" />
          ))}
          {/* Trace */}
          <path d="M0,60 C20,16 40,16 60,60 C80,104 100,104 120,60 C134,30 147,25 160,60" fill="none" stroke="#34D399" strokeWidth="2.2" />
          <text x="80" y="136" textAnchor="middle" className="fill-current text-[8.5px] font-mono">T = x-divs × time-base</text>
          <text x="80" y="148" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px] font-mono">V₀ = ½(peak-to-peak) × y-gain</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function EmSpectrumDiagram() {
  const bands = [
    { name: 'Radio', wl: '>10⁻¹ m', color: 'fill-[#64748B]/25 stroke-[#64748B]' },
    { name: 'Micro', wl: '10⁻³–10⁻¹', color: 'fill-[#0EA5E9]/25 stroke-[#0EA5E9]' },
    { name: 'IR', wl: '7×10⁻⁷–10⁻³', color: 'fill-[#DC2626]/22 stroke-[#DC2626]' },
    { name: 'Visible', wl: '400–700 nm', color: 'fill-[#10B981]/30 stroke-[#10B981]' },
    { name: 'UV', wl: '10⁻⁸–4×10⁻⁷', color: 'fill-[#7C3AED]/25 stroke-[#7C3AED]' },
    { name: 'X-ray', wl: '10⁻¹³–10⁻⁸', color: 'fill-[#0071E3]/25 stroke-[#0071E3]' },
    { name: 'γ-ray', wl: '<10⁻¹⁰ m', color: 'fill-[#EC4899]/25 stroke-[#EC4899]' },
  ];
  return (
    <DiagramFrame
      title="Electromagnetic Spectrum (Free-Space Speed c = 3.00 × 10⁸ m s⁻¹)"
      caption="All regions are transverse waves obeying c = fλ in a vacuum. Wavelength decreases and frequency increases from radio waves to γ-rays."
    >
      <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Electromagnetic spectrum from radio waves to gamma rays">
        <text x="16" y="18" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">← Longer λ, lower f</text>
        <text x="524" y="18" textAnchor="end" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Shorter λ, higher f →</text>
        {bands.map((b, i) => {
          const x = 14 + i * 74;
          return (
            <g key={b.name}>
              <rect x={x} y="30" width="70" height="52" rx="7" className={b.color} strokeWidth="1.2" />
              <text x={x + 35} y="53" textAnchor="middle" className="fill-current text-[10.5px] font-bold">{b.name}</text>
              <text x={x + 35} y="69" textAnchor="middle" className="fill-current opacity-80 text-[7.8px] font-mono">{b.wl}</text>
            </g>
          );
        })}
        <text x="270" y="104" textAnchor="middle" className="fill-[#10B981] dark:fill-[#34D399] text-[9.5px] font-semibold">Visible band in free space: 400 nm (violet) → 700 nm (red)</text>
      </svg>
    </DiagramFrame>
  );
}

function PolarisationMalusDiagram() {
  return (
    <DiagramFrame
      title="Malus’s Law: Transmission Through a Polarising Filter"
      caption="A plane-polarised wave of intensity I₀ incident on an analyser at angle θ transmits amplitude A₀ cos θ and intensity I = I₀ cos²θ. Crossed filters (θ = 90°) block transmission."
    >
      <svg viewBox="0 0 500 165" className="w-full h-auto" role="img" aria-label="Polarised wave passing through polarising analyser at angle theta and Malus law curve">
        {/* Left: Geometry */}
        <g transform="translate(20,18)">
          <text x="115" y="4" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Plane-Polarised Wave → Analyser</text>
          {/* Incident vertical E */}
          <line x1="25" y1="75" x2="105" y2="75" className="stroke-current opacity-40" strokeWidth="1.2" />
          <line x1="50" y1="35" x2="50" y2="115" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
          <text x="50" y="131" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">I₀ (0°)</text>
          {/* Analyser disc */}
          <ellipse cx="122" cy="75" rx="22" ry="44" className="fill-current opacity-[0.06] stroke-current opacity-50" strokeWidth="1.4" />
          <line x1="104" y1="44" x2="140" y2="106" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" strokeDasharray="3 2" />
          <text x="122" y="136" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-semibold">angle θ</text>
          {/* Transmitted */}
          <line x1="145" y1="75" x2="215" y2="75" className="stroke-current opacity-40" strokeWidth="1.2" />
          <line x1="175" y1="53" x2="195" y2="97" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
          <text x="190" y="131" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">I₀ cos²θ</text>
        </g>

        <line x1="258" y1="20" x2="258" y2="148" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: cos^2 curve */}
        <g transform="translate(285,22)">
          <text x="98" y="0" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">I = I₀ cos²θ</text>
          <line x1="20" y1="115" x2="185" y2="115" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="20" y1="115" x2="20" y2="15" className="stroke-current opacity-55" strokeWidth="1.4" />
          <path d="M20,25 C50,25 65,115 98,115 C131,115 146,25 176,25" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
          <text x="14" y="28" textAnchor="end" className="fill-current text-[9px] font-mono">I₀</text>
          <text x="20" y="130" textAnchor="middle" className="fill-current text-[8.5px]">0°</text>
          <text x="98" y="130" textAnchor="middle" className="fill-current text-[8.5px]">90°</text>
          <text x="176" y="130" textAnchor="middle" className="fill-current text-[8.5px]">180°</text>
          <text x="98" y="102" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">min (0)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function StationaryWaveDiagram() {
  return (
    <DiagramFrame
      title="Stationary Wave: Nodes (N), Antinodes (A) & Phase Relationships"
      caption="Distance between adjacent nodes N–N = λ/2; N–A = λ/4. All particles inside the same loop oscillate in phase (Δφ = 0); particles on opposite sides of a node oscillate in antiphase (Δφ = π)."
    >
      <svg viewBox="0 0 500 165" className="w-full h-auto" role="img" aria-label="Stationary wave on a string showing nodes, antinodes, half-wavelength spacing and phase">
        <line x1="30" y1="78" x2="470" y2="78" className="stroke-current opacity-30" strokeWidth="1.2" />
        {/* Fixed ends */}
        <rect x="24" y="42" width="6" height="72" rx="2" className="fill-current opacity-55" />
        <rect x="470" y="42" width="6" height="72" rx="2" className="fill-current opacity-55" />
        {/* Solid envelope */}
        <path d="M30,78 Q103,10 176,78 Q250,146 323,78 Q397,10 470,78" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Dashed opposite phase */}
        <path d="M30,78 Q103,146 176,78 Q250,10 323,78 Q397,146 470,78" fill="none" className="stroke-[#0071E3]/45 dark:stroke-[#0A84FF]/45" strokeWidth="1.8" strokeDasharray="5 4" />

        {/* Nodes */}
        {[30, 176, 323, 470].map((nx) => (
          <g key={nx}>
            <circle cx={nx} cy={78} r="4.5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
            <text x={nx} y="97" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">N</text>
          </g>
        ))}

        {/* Antinodes */}
        {[103, 250, 397].map((ax, i) => (
          <g key={ax}>
            <text x={ax} y={i === 1 ? 140 : 25} textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">A ({i === 1 ? '−' : '+'})</text>
          </g>
        ))}

        {/* Spacing brace */}
        <line x1="30" y1="150" x2="176" y2="150" className="stroke-current opacity-65" strokeWidth="1.2" />
        <line x1="30" y1="145" x2="30" y2="155" className="stroke-current opacity-65" strokeWidth="1.2" />
        <line x1="176" y1="145" x2="176" y2="155" className="stroke-current opacity-65" strokeWidth="1.2" />
        <text x="103" y="162" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">λ / 2</text>

        <text x="250" y="162" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">Same loop: Δφ = 0 · Across N: Δφ = π</text>
      </svg>
    </DiagramFrame>
  );
}

function DoubleSlitGratingDiagram() {
  return (
    <DiagramFrame
      title="Young’s Double-Slit (λ = ax/D) & Diffraction Grating (d sin θ = nλ)"
      caption="Left: double slit requires coherent illumination; measure across several fringes for smaller % uncertainty in x. Right: grating produces bright sharp maxima where path difference d sin θ = nλ."
    >
      <svg viewBox="0 0 520 175" className="w-full h-auto" role="img" aria-label="Double-slit interference geometry and diffraction grating angle diagram">
        {/* Double slit */}
        <g transform="translate(18,22)">
          <text x="115" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Double-Slit: λ = ax / D</text>
          {/* Barrier */}
          <rect x="40" y="10" width="6" height="36" className="fill-current opacity-65" />
          <rect x="40" y="58" width="6" height="24" className="fill-current opacity-65" />
          <rect x="40" y="94" width="6" height="38" className="fill-current opacity-65" />
          {/* Screen */}
          <line x1="205" y1="8" x2="205" y2="132" className="stroke-current opacity-65" strokeWidth="2.5" />
          {/* Rays to n=1 */}
          <line x1="46" y1="52" x2="205" y2="38" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          <line x1="46" y1="88" x2="205" y2="38" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
          {/* Fringes on screen */}
          {[38, 70, 102].map((fy) => (
            <circle key={fy} cx="205" cy={fy} r="3.5" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          ))}
          <text x="32" y="73" textAnchor="end" className="fill-current text-[9.5px] font-semibold">a</text>
          <text x="125" y="142" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">D (slits → screen)</text>
          <text x="214" y="57" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-semibold">x</text>
          <line x1="46" y1="128" x2="205" y2="128" className="stroke-current opacity-40" strokeDasharray="3 2" strokeWidth="1" />
        </g>

        <line x1="258" y1="20" x2="258" y2="158" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Grating */}
        <g transform="translate(278,22)">
          <text x="112" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Grating: d sin θ = nλ</text>
          {/* Normal & grating */}
          <line x1="40" y1="10" x2="40" y2="132" className="stroke-current opacity-65" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="40" y1="70" x2="210" y2="70" className="stroke-current opacity-35" strokeDasharray="4 3" strokeWidth="1" />
          {/* Rays */}
          <line x1="40" y1="56" x2="200" y2="20" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
          <line x1="40" y1="84" x2="200" y2="48" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.6" />
          <path d="M88,70 A48,48 0 0,0 85,59" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.4" />
          <text x="95" y="65" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-semibold">θ</text>
          <text x="32" y="73" textAnchor="end" className="fill-current text-[9.5px] font-semibold">d</text>
          <text x="208" y="23" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">n = 1</text>
          <text x="208" y="74" className="fill-current text-[9.5px]">n = 0</text>
          <text x="115" y="142" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px]">tan θ = y / D · d = 10⁻³ / (lines mm⁻¹)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function IvCharacteristicsDiagram() {
  return (
    <DiagramFrame
      title="I–V Characteristics: Metallic Conductor, Filament Lamp & Diode"
      caption="Ohmic conductor: constant R (straight line through origin). Filament lamp: slope decreases as T rises (R = V/I rises). Diode: conducts steeply above threshold (~0.6 V) in forward bias."
    >
      <svg viewBox="0 0 540 165" className="w-full h-auto" role="img" aria-label="Current-voltage characteristic graphs for ohmic resistor, filament lamp and semiconductor diode">
        {/* Ohmic */}
        <g transform="translate(22,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Ohmic Conductor</text>
          <line x1="12" y1="62" x2="132" y2="62" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="72" y1="115" x2="72" y2="10" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="22" y1="108" x2="122" y2="16" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
          <text x="135" y="65" className="fill-current text-[9px] font-mono">V</text>
          <text x="76" y="16" className="fill-current text-[9px] font-mono">I</text>
          <text x="72" y="132" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px]">const T → const R</text>
        </g>

        {/* Filament lamp */}
        <g transform="translate(198,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Filament Lamp</text>
          <line x1="12" y1="62" x2="132" y2="62" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="72" y1="115" x2="72" y2="10" className="stroke-current opacity-50" strokeWidth="1.2" />
          <path d="M16,96 Q46,94 72,62 Q98,30 128,28" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2.4" />
          <text x="135" y="65" className="fill-current text-[9px] font-mono">V</text>
          <text x="76" y="16" className="fill-current text-[9px] font-mono">I</text>
          <text x="72" y="132" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px]">T ↑ ⇒ R ↑ (flattens)</text>
        </g>

        {/* Diode */}
        <g transform="translate(374,22)">
          <text x="72" y="-6" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Semiconductor Diode</text>
          <line x1="12" y1="88" x2="132" y2="88" className="stroke-current opacity-50" strokeWidth="1.2" />
          <line x1="58" y1="115" x2="58" y2="10" className="stroke-current opacity-50" strokeWidth="1.2" />
          <path d="M14,88 L88,88 Q98,87 110,16" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
          <text x="90" y="102" textAnchor="middle" className="fill-current text-[8px] font-mono">~0.6 V</text>
          <text x="135" y="91" className="fill-current text-[9px] font-mono">V</text>
          <text x="62" y="16" className="fill-current text-[9px] font-mono">I</text>
          <text x="72" y="132" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px]">reverse bias: I ≈ 0</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function EmfInternalResistanceDiagram() {
  return (
    <DiagramFrame
      title="Cell with Internal Resistance (r) & Terminal p.d. Graph"
      caption="Inside the dashed boundary is the real cell (e.m.f. E, internal resistance r). Plotting terminal p.d. V against current I gives y-intercept = E and gradient = −r."
    >
      <svg viewBox="0 0 500 175" className="w-full h-auto" role="img" aria-label="Circuit schematic of cell with internal resistance and resulting V-I graph">
        {/* Circuit */}
        <g transform="translate(22,18)">
          <text x="108" y="4" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Real Cell Circuit</text>
          {/* Cell dashed box */}
          <rect x="28" y="20" width="160" height="44" rx="8" className="fill-current opacity-[0.04] stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Loop wires */}
          <polyline points="62,42 18,42 18,118 82,118" fill="none" className="stroke-current" strokeWidth="1.6" />
          <polyline points="134,118 198,118 198,42 152,42" fill="none" className="stroke-current" strokeWidth="1.6" />
          <line x1="78" y1="42" x2="112" y2="42" className="stroke-current" strokeWidth="1.6" />
          {/* Cell symbol */}
          <line x1="62" y1="29" x2="62" y2="55" className="stroke-current" strokeWidth="2.2" />
          <line x1="70" y1="35" x2="70" y2="49" className="stroke-current" strokeWidth="3.2" />
          <line x1="70" y1="42" x2="78" y2="42" className="stroke-current" strokeWidth="1.6" />
          <text x="66" y="14" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">E</text>
          {/* Internal resistor r */}
          <rect x="112" y="34" width="40" height="16" className="fill-white dark:fill-zinc-900 stroke-current" strokeWidth="1.5" />
          <text x="132" y="45" textAnchor="middle" className="fill-current text-[10px] font-bold">r</text>
          {/* External load R */}
          <rect x="82" y="108" width="52" height="20" className="fill-white dark:fill-zinc-900 stroke-current" strokeWidth="1.5" />
          <text x="108" y="122" textAnchor="middle" className="fill-current text-[10px] font-bold">R (load)</text>
          <text x="108" y="148" textAnchor="middle" className="fill-current text-[9.5px] font-mono">V = E − Ir</text>
        </g>

        <line x1="252" y1="20" x2="252" y2="155" className="stroke-current opacity-15" strokeWidth="1" />

        {/* V-I graph */}
        <g transform="translate(290,22)">
          <text x="86" y="0" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Terminal p.d. vs Current</text>
          <line x1="24" y1="118" x2="178" y2="118" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="24" y1="118" x2="24" y2="15" className="stroke-current opacity-55" strokeWidth="1.4" />
          <line x1="24" y1="28" x2="162" y2="118" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
          <text x="16" y="31" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">E</text>
          <text x="182" y="122" className="fill-current text-[10px] font-mono">I</text>
          <text x="16" y="18" textAnchor="end" className="fill-current text-[10px] font-mono">V</text>
          <text x="108" y="66" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">gradient = −r</text>
          <text x="100" y="138" textAnchor="middle" className="fill-current text-[9px] font-mono">E = I(R + r)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function PotentialDividerDiagram() {
  return (
    <DiagramFrame
      title="Potential Divider Sensor & Null-Balance Potentiometer"
      caption="Left: V_out = V_in × R₂ / (R₁ + R₂). Replacing R₂ with an NTC thermistor or LDR makes V_out respond to temperature or light. Right: at null balance (G = 0), no current flows from E₂."
    >
      <svg viewBox="0 0 520 178" className="w-full h-auto" role="img" aria-label="Potential divider circuit and potentiometer null balance schematic">
        {/* Left: Potential divider */}
        <g transform="translate(24,18)">
          <text x="98" y="4" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Potential Divider</text>
          <line x1="78" y1="22" x2="78" y2="38" className="stroke-current" strokeWidth="1.6" />
          <rect x="64" y="38" width="28" height="34" className="fill-white dark:fill-zinc-900 stroke-current" strokeWidth="1.5" />
          <text x="78" y="59" textAnchor="middle" className="fill-current text-[9.5px] font-bold">R₁</text>
          <line x1="78" y1="72" x2="78" y2="92" className="stroke-current" strokeWidth="1.6" />
          <rect x="64" y="92" width="28" height="34" className="fill-white dark:fill-zinc-900 stroke-current" strokeWidth="1.5" />
          <text x="78" y="113" textAnchor="middle" className="fill-current text-[9.5px] font-bold">R₂</text>
          <line x1="78" y1="126" x2="78" y2="140" className="stroke-current" strokeWidth="1.6" />
          {/* Input/output lines */}
          <line x1="28" y1="22" x2="78" y2="22" className="stroke-current" strokeWidth="1.4" />
          <line x1="28" y1="140" x2="142" y2="140" className="stroke-current" strokeWidth="1.4" />
          <line x1="78" y1="82" x2="142" y2="82" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
          <circle cx="78" cy="82" r="2.8" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          <circle cx="142" cy="82" r="3" className="fill-white dark:fill-zinc-900 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" />
          <circle cx="142" cy="140" r="3" className="fill-white dark:fill-zinc-900 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" />
          <text x="20" y="84" textAnchor="end" className="fill-current text-[9.5px] font-bold">Vᵢₙ</text>
          <text x="150" y="114" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">Vₒᵤₜ</text>
          <text x="98" y="156" textAnchor="middle" className="fill-current text-[8.5px] font-mono">Vₒᵤₜ = Vᵢₙ · R₂/(R₁+R₂)</text>
        </g>

        <line x1="242" y1="18" x2="242" y2="162" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Potentiometer null method */}
        <g transform="translate(268,18)">
          <text x="115" y="4" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Potentiometer (Null Method)</text>
          {/* Driver cell loop */}
          <polyline points="20,66 20,26 105,26" fill="none" className="stroke-current" strokeWidth="1.5" />
          <polyline points="118,26 210,26 210,66" fill="none" className="stroke-current" strokeWidth="1.5" />
          <line x1="105" y1="16" x2="105" y2="36" className="stroke-current" strokeWidth="2.2" />
          <line x1="114" y1="21" x2="114" y2="31" className="stroke-current" strokeWidth="3" />
          <text x="110" y="14" textAnchor="middle" className="fill-current text-[8.5px] font-semibold">E₁ (driver)</text>
          {/* Resistance wire */}
          <rect x="20" y="62" width="190" height="8" rx="2" className="fill-current opacity-20 stroke-current" strokeWidth="1" />
          {/* Secondary loop with E2 and galvanometer */}
          <polyline points="20,70 20,124 84,124" fill="none" className="stroke-current" strokeWidth="1.5" />
          <line x1="84" y1="114" x2="84" y2="134" className="stroke-current" strokeWidth="2.2" />
          <line x1="92" y1="119" x2="92" y2="129" className="stroke-current" strokeWidth="3" />
          <polyline points="92,124 140,124 140,73" fill="none" className="stroke-current" strokeWidth="1.5" />
          <text x="88" y="146" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">E₂ (test)</text>
          {/* Galvanometer */}
          <circle cx="140" cy="100" r="11" className="fill-white dark:fill-zinc-900 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.5" />
          <text x="140" y="104" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-bold">↑</text>
          <text x="157" y="103" className="fill-[#248A3D] dark:fill-[#30D158] text-[8.5px]">G = 0</text>
          {/* Jockey arrow */}
          <polygon points="140,70 135,78 145,78" className="fill-[#D97706] dark:fill-[#FFD60A]" />
          <text x="80" y="88" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">L₁</text>
          <text x="115" y="158" textAnchor="middle" className="fill-current text-[8.5px] font-mono">E₂ / E₁ = L₁ / L_total</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

function AlphaScatteringDiagram() {
  return (
    <DiagramFrame
      title="Rutherford α-Particle Scattering Experiment"
      caption="Most α-particles pass straight through (atom is mostly empty space). A tiny fraction deflect strongly (> 90°), showing a tiny, dense, positively charged nucleus."
    >
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Alpha particle paths past a small positively charged nucleus">
        <defs>
          <marker id="as-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="as-arrow-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>
        {/* Atom outline */}
        <circle cx="255" cy="88" r="66" className="fill-none stroke-current opacity-20" strokeDasharray="4 4" strokeWidth="1.2" />
        {/* Nucleus */}
        <circle cx="255" cy="88" r="10" className="fill-[#DC2626]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" />
        <text x="255" y="92" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">+</text>
        <text x="255" y="114" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px]">nucleus</text>

        {/* Undeflected far paths */}
        <line x1="25" y1="28" x2="415" y2="28" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" markerEnd="url(#as-arrow-b)" />
        <line x1="25" y1="148" x2="415" y2="148" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" markerEnd="url(#as-arrow-b)" />
        {/* Slightly deflected */}
        <path d="M25,62 L210,62 Q255,62 395,38" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" markerEnd="url(#as-arrow-b)" />
        <path d="M25,114 L210,114 Q255,114 395,138" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" markerEnd="url(#as-arrow-b)" />
        {/* Back-scattered */}
        <path d="M25,84 L208,84 Q245,84 220,76 Q175,65 110,48" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#as-arrow-r)" />
        <text x="108" y="42" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-semibold">θ &gt; 90° (rare)</text>
        <text x="422" y="32" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px]">straight</text>
        <text x="422" y="152" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px]">straight</text>
        <text x="20" y="18" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">α-beam (⁴₂He²⁺)</text>
      </svg>
    </DiagramFrame>
  );
}

function QuarkDecayDiagram() {
  return (
    <DiagramFrame
      title="Nucleon Quark Composition & β⁻ / β⁺ Quark Transitions"
      caption="Hadrons: baryons (qqq) such as proton (uud) and neutron (udd); mesons (qq̄). β⁻ converts d → u emitting e⁻ + ν̄ₑ; β⁺ converts u → d emitting e⁺ + νₑ."
    >
      <svg viewBox="0 0 520 165" className="w-full h-auto" role="img" aria-label="Quark compositions of proton and neutron and beta minus/plus decay transitions">
        {/* Proton */}
        <g transform="translate(82,66)">
          <circle cx="0" cy="0" r="42" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/15 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.6" />
          <circle cx="-15" cy="-10" r="12" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.3" />
          <text x="-15" y="-6" textAnchor="middle" className="fill-current text-[10px] font-bold">u</text>
          <circle cx="15" cy="-10" r="12" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.3" />
          <text x="15" y="-6" textAnchor="middle" className="fill-current text-[10px] font-bold">u</text>
          <circle cx="0" cy="17" r="12" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.3" />
          <text x="0" y="21" textAnchor="middle" className="fill-current text-[10px] font-bold">d</text>
          <text x="0" y="58" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">Proton (uud)</text>
          <text x="0" y="72" textAnchor="middle" className="fill-current text-[9px] font-mono">+⅔ +⅔ −⅓ = +1e</text>
        </g>

        {/* Neutron */}
        <g transform="translate(215,66)">
          <circle cx="0" cy="0" r="42" className="fill-current opacity-[0.06] stroke-current opacity-40" strokeWidth="1.6" />
          <circle cx="0" cy="-14" r="12" className="fill-[#248A3D]/25 stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.3" />
          <text x="0" y="-10" textAnchor="middle" className="fill-current text-[10px] font-bold">u</text>
          <circle cx="-16" cy="13" r="12" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.3" />
          <text x="-16" y="17" textAnchor="middle" className="fill-current text-[10px] font-bold">d</text>
          <circle cx="16" cy="13" r="12" className="fill-[#D97706]/25 stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.3" />
          <text x="16" y="17" textAnchor="middle" className="fill-current text-[10px] font-bold">d</text>
          <text x="0" y="58" textAnchor="middle" className="fill-current text-[10.5px] font-bold">Neutron (udd)</text>
          <text x="0" y="72" textAnchor="middle" className="fill-current text-[9px] font-mono">+⅔ −⅓ −⅓ = 0</text>
        </g>

        {/* Transitions box */}
        <g transform="translate(285,22)">
          <rect x="0" y="0" width="215" height="54" rx="10" className="fill-[#DC2626]/[0.07] dark:fill-[#FF6961]/[0.1] stroke-[#DC2626]/30 dark:stroke-[#FF6961]/30" strokeWidth="1" />
          <text x="12" y="19" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">β⁻ decay (neutron → proton)</text>
          <text x="12" y="38" className="fill-current text-[11px] font-mono font-semibold">d → u + e⁻ + ν̄ₑ</text>

          <rect x="0" y="66" width="215" height="54" rx="10" className="fill-[#7C3AED]/[0.07] dark:fill-[#BF5AF2]/[0.1] stroke-[#7C3AED]/30 dark:stroke-[#BF5AF2]/30" strokeWidth="1" />
          <text x="12" y="85" className="fill-[#7C3AED] dark:fill-[#BF5AF2] text-[10px] font-bold">β⁺ decay (proton → neutron)</text>
          <text x="12" y="104" className="fill-current text-[11px] font-mono font-semibold">u → d + e⁺ + νₑ</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

export function PhysicsDiagram({ id }: PhysicsDiagramProps) {
  if (id.startsWith('phys-a2-')) {
    return <PhysicsA2Diagram id={id} />;
  }
  switch (id) {
    case 'phys-vector-resolution':
      return <VectorResolutionDiagram />;
    case 'phys-motion-graphs':
      return <MotionGraphsDiagram />;
    case 'phys-projectile-path':
      return <ProjectilePathDiagram />;
    case 'phys-terminal-velocity':
      return <TerminalVelocityDiagram />;
    case 'phys-moments-equilibrium':
      return <MomentsEquilibriumDiagram />;
    case 'phys-hydrostatic-upthrust':
      return <HydrostaticUpthrustDiagram />;
    case 'phys-stress-strain-fx':
      return <StressStrainFxDiagram />;
    case 'phys-wave-phase-cro':
      return <WavePhaseCroDiagram />;
    case 'phys-em-spectrum':
      return <EmSpectrumDiagram />;
    case 'phys-polarisation-malus':
      return <PolarisationMalusDiagram />;
    case 'phys-stationary-wave':
      return <StationaryWaveDiagram />;
    case 'phys-double-slit-grating':
      return <DoubleSlitGratingDiagram />;
    case 'phys-iv-characteristics':
      return <IvCharacteristicsDiagram />;
    case 'phys-emf-internal-resistance':
      return <EmfInternalResistanceDiagram />;
    case 'phys-potential-divider':
      return <PotentialDividerDiagram />;
    case 'phys-alpha-scattering':
      return <AlphaScatteringDiagram />;
    case 'phys-quark-decay':
      return <QuarkDecayDiagram />;
    default:
      return null;
  }
}
