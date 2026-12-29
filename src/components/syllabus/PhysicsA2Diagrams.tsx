import type { ReactNode } from 'react';
import type { PhysicsDiagramId } from '../../types/caie';

interface PhysicsA2DiagramProps {
  id: PhysicsDiagramId;
}

function DiagramFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: ReactNode;
  children: ReactNode;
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

function CircularMotionDiagram() {
  return (
    <DiagramFrame
      title="Uniform Circular Motion — Velocity, Acceleration & Radian"
      caption="Resultant centripetal force F (and acceleration a = v²/r = rω²) always points towards centre O, perpendicular to tangential velocity v, so speed stays constant."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Uniform circular motion showing radian arc length and perpendicular centripetal force">
        <defs>
          <marker id="pa2-cm-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pa2-cm-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: Radian geometry */}
        <text x="130" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Definition of the Radian</text>
        <circle cx="130" cy="112" r="68" fill="none" className="stroke-current opacity-20" strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Sector */}
        <line x1="130" y1="112" x2="198" y2="112" className="stroke-current opacity-70" strokeWidth="1.6" />
        <line x1="130" y1="112" x2="167" y2="55" className="stroke-current opacity-70" strokeWidth="1.6" />
        <path d="M198,112 A68,68 0 0,0 167,55" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="3" />
        <path d="M158,112 A28,28 0 0,0 145,88" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="1.8" />
        <circle cx="130" cy="112" r="2.8" className="fill-current" />
        <text x="120" y="126" textAnchor="end" className="fill-current text-[10px]">O</text>
        <text x="166" y="126" textAnchor="middle" className="fill-current text-[10.5px] font-medium">r</text>
        <text x="142" y="79" textAnchor="end" className="fill-current text-[10.5px] font-medium">r</text>
        <text x="165" y="102" className="fill-[#D97706] dark:fill-[#FFD60A] text-[10.5px] font-bold">θ</text>
        <text x="198" y="76" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-semibold">arc s</text>
        <text x="130" y="196" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-mono">θ = s / r   (1 rad when s = r)</text>

        <line x1="270" y1="20" x2="270" y2="192" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Circular motion vectors */}
        <text x="405" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Forces & Velocity (Constant ω)</text>
        <circle cx="405" cy="112" r="64" fill="none" className="stroke-current opacity-35" strokeWidth="1.5" />
        <circle cx="405" cy="112" r="3" className="fill-current" />
        <text x="405" y="127" textAnchor="middle" className="fill-current text-[10px]">O</text>
        {/* Object at top */}
        <circle cx="405" cy="48" r="6" className="fill-[#1D1D1F] dark:fill-[#F5F5F7]" />
        {/* Velocity tangent right */}
        <line x1="411" y1="48" x2="478" y2="48" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd="url(#pa2-cm-b)" />
        <text x="448" y="39" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-semibold">v = rω</text>
        {/* Centripetal acceleration inward */}
        <line x1="405" y1="54" x2="405" y2="103" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#pa2-cm-r)" />
        <text x="396" y="84" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-semibold">F, a</text>
        {/* Right-angle mark */}
        <path d="M405,58 L415,58 L415,48" fill="none" className="stroke-current opacity-50" strokeWidth="1" />
        {/* Object at right */}
        <circle cx="469" cy="112" r="6" className="fill-[#1D1D1F] dark:fill-[#F5F5F7]" />
        <line x1="469" y1="118" x2="469" y2="169" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" markerEnd="url(#pa2-cm-b)" />
        <text x="480" y="150" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-semibold">v</text>
        <line x1="463" y1="112" x2="416" y2="112" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" markerEnd="url(#pa2-cm-r)" />
        <text x="441" y="104" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-semibold">F, a</text>
        <text x="405" y="196" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-mono">F ⊥ v   ⇒   Work done = 0</text>
      </svg>
    </DiagramFrame>
  );
}

function GravFieldPotentialDiagram() {
  return (
    <DiagramFrame
      title="Radial Gravitational Field Lines & Potential / Field Strength vs Distance"
      caption="Left: gravitational field lines are strictly radial and inward around mass M. Right: outside radius R, g ∝ 1/r² and potential φ = −GM/r approaches zero from below."
    >
      <svg viewBox="0 0 540 215" className="w-full h-auto" role="img" aria-label="Radial inward gravitational field lines and graph of gravitational potential vs distance">
        <defs>
          <marker id="pa2-gf-in" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Left: radial field */}
        <text x="118" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Radial Field (Always Attractive)</text>
        <circle cx="118" cy="112" r="24" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <text x="118" y="116" textAnchor="middle" className="fill-current text-[12px] font-bold">M</text>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 118 + Math.cos(rad) * 72;
          const y1 = 112 + Math.sin(rad) * 72;
          const x2 = 118 + Math.cos(rad) * 28;
          const y2 = 112 + Math.sin(rad) * 28;
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className="stroke-[#0071E3] dark:stroke-[#0A84FF]"
              strokeWidth="1.5"
              markerEnd="url(#pa2-gf-in)"
            />
          );
        })}
        <text x="118" y="202" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">g = GM / r²  (inwards)</text>

        <line x1="236" y1="20" x2="236" y2="202" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: phi vs r graph (always negative) */}
        <text x="392" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Potential φ = −GM/r &amp; Field g = GM/r²</text>
        {/* Axis: r axis near top-middle for negative phi */}
        <line x1="278" y1="108" x2="516" y2="108" className="stroke-current opacity-65" strokeWidth="1.3" />
        <line x1="278" y1="36" x2="278" y2="196" className="stroke-current opacity-65" strokeWidth="1.3" />
        <text x="520" y="112" className="fill-current text-[10.5px] font-semibold">r</text>
        <text x="272" y="42" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">+g</text>
        <text x="272" y="190" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">−φ</text>
        <text x="271" y="112" textAnchor="end" className="fill-current text-[9.5px]">0</text>
        {/* Surface R marker */}
        <line x1="322" y1="40" x2="322" y2="188" className="stroke-current opacity-30" strokeDasharray="3 3" strokeWidth="1" />
        <text x="322" y="120" textAnchor="middle" className="fill-current text-[9.5px] font-semibold">R</text>
        <text x="372" y="120" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px]">2R</text>
        {/* g curve (positive, 1/r²) */}
        <path d="M322,46 Q348,84 378,94 T510,104" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <text x="415" y="76" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">g ∝ 1/r² (g = −dφ/dr)</text>
        {/* phi curve (negative, -1/r) */}
        <path d="M322,180 Q352,144 388,132 T510,115" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
        <text x="415" y="156" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">φ = −GM/r → 0 as r → ∞</text>
      </svg>
    </DiagramFrame>
  );
}

function IdealGasPressureDiagram() {
  return (
    <DiagramFrame
      title="Kinetic Theory Wall Collision & Ideal Gas Isotherms (pV = nRT)"
      caption="Left: each elastic bounce reverses x-momentum (Δp = −2mcₓ) every Δt = 2L/cₓ, yielding pV = ⅓Nm<c²>. Right: at fixed n, p ∝ 1/V isotherms sit higher at higher T."
    >
      <svg viewBox="0 0 540 198" className="w-full h-auto" role="img" aria-label="Molecule colliding elastically with cube wall and p-V isotherms">
        <defs>
          <marker id="pa2-ig-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pa2-ig-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: box wall collision */}
        <text x="128" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">1D Elastic Wall Collision</text>
        <rect x="46" y="42" width="156" height="114" rx="4" fill="none" className="stroke-current opacity-40" strokeWidth="1.5" />
        {/* Highlighted right wall */}
        <line x1="202" y1="42" x2="202" y2="156" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="3.5" />
        {/* Molecule */}
        <circle cx="138" cy="84" r="9" className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/30 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <text x="138" y="88" textAnchor="middle" className="fill-current text-[9.5px] font-bold">m</text>
        <line x1="149" y1="84" x2="195" y2="84" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd="url(#pa2-ig-b)" />
        <text x="172" y="74" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">+cₓ</text>
        <line x1="196" y1="112" x2="144" y2="112" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#pa2-ig-r)" />
        <text x="172" y="126" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">−cₓ</text>
        {/* Side L label */}
        <line x1="46" y1="168" x2="202" y2="168" className="stroke-current opacity-55" strokeWidth="1" />
        <text x="124" y="182" textAnchor="middle" className="fill-current text-[10px]">L   (Δt = 2L/cₓ,  F = mcₓ²/L)</text>
        <text x="210" y="102" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-medium">A = L²</text>

        <line x1="268" y1="20" x2="268" y2="188" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: p-V isotherms */}
        <text x="405" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Ideal Gas Isotherms (p ∝ 1/V)</text>
        <line x1="304" y1="164" x2="508" y2="164" className="stroke-current opacity-65" strokeWidth="1.3" />
        <line x1="304" y1="38" x2="304" y2="164" className="stroke-current opacity-65" strokeWidth="1.3" />
        <text x="514" y="168" className="fill-current text-[10.5px] font-semibold">V</text>
        <text x="296" y="45" textAnchor="end" className="fill-current text-[10.5px] font-semibold">p</text>
        {/* T1 lower */}
        <path d="M322,68 Q350,126 392,140 T500,152" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <text x="454" y="142" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">T₁ (cooler)</text>
        {/* T2 higher */}
        <path d="M332,46 Q364,98 408,116 T500,132" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" />
        <text x="454" y="114" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">T₂ &gt; T₁</text>
        <text x="406" y="186" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">Mean KE = ½m&lt;c²&gt; = ³⁄₂ kT</text>
      </svg>
    </DiagramFrame>
  );
}

function ShmGraphsDiagram() {
  return (
    <DiagramFrame
      title="Simple Harmonic Motion — Phase-Aligned x–t, v–t & a–t Curves"
      caption="Velocity leads displacement by π/2 rad (90°); acceleration is in antiphase (π rad / 180°) with displacement because a = −ω²x."
    >
      <svg viewBox="0 0 540 232" className="w-full h-auto" role="img" aria-label="Displacement, velocity, and acceleration versus time curves for SHM">
        {/* Shared time guide lines */}
        {[80, 175, 270, 365, 460].map((x, idx) => (
          <line key={x} x1={x} y1="22" x2={x} y2="206" className="stroke-current opacity-15" strokeDasharray={idx === 0 ? undefined : '3 3'} strokeWidth="1" />
        ))}
        {/* Time labels */}
        {[
          { x: 80, t: '0' },
          { x: 175, t: 'T/4' },
          { x: 270, t: 'T/2' },
          { x: 365, t: '3T/4' },
          { x: 460, t: 'T' },
        ].map((lbl) => (
          <text key={lbl.t} x={lbl.x} y="222" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">{lbl.t}</text>
        ))}

        {/* Row 1: x = x0 sin(wt) */}
        <line x1="80" y1="50" x2="482" y2="50" className="stroke-current opacity-40" strokeWidth="1" />
        <text x="68" y="53" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">x</text>
        <text x="488" y="53" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-mono">x₀ sin ωt</text>
        <path d="M80,50 C112,18 143,18 175,24 C207,18 238,50 270,50 C302,50 333,82 365,76 C397,82 428,50 460,50" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />

        {/* Row 2: v = v0 cos(wt) */}
        <line x1="80" y1="115" x2="482" y2="115" className="stroke-current opacity-40" strokeWidth="1" />
        <text x="68" y="118" textAnchor="end" className="fill-[#248A3D] dark:fill-[#30D158] text-[10.5px] font-bold">v</text>
        <text x="488" y="118" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-mono">v₀ cos ωt</text>
        <path d="M80,89 C112,89 143,115 175,115 C207,115 238,141 270,141 C302,141 333,115 365,115 C397,115 428,89 460,89" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />

        {/* Row 3: a = -omega^2 x0 sin(wt) */}
        <line x1="80" y1="180" x2="482" y2="180" className="stroke-current opacity-40" strokeWidth="1" />
        <text x="68" y="183" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">a</text>
        <text x="488" y="183" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-mono">−ω²x</text>
        <path d="M80,180 C112,212 143,212 175,206 C207,212 238,180 270,180 C302,180 333,148 365,154 C397,148 428,180 460,180" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.2" />
      </svg>
    </DiagramFrame>
  );
}

function ShmEnergyDiagram() {
  return (
    <DiagramFrame
      title="SHM Energy–Displacement Parabolas"
      caption="Undamped total energy E = ½mω²x₀² stays constant. E_K and E_P cross at x = ±x₀/√2 (≈ ±0.71 x₀), not at ±½x₀."
    >
      <svg viewBox="0 0 500 212" className="w-full h-auto" role="img" aria-label="Energy versus displacement graph showing kinetic, potential, and constant total energy in SHM">
        {/* Axes */}
        <line x1="72" y1="176" x2="438" y2="176" className="stroke-current opacity-65" strokeWidth="1.4" />
        <line x1="255" y1="26" x2="255" y2="184" className="stroke-current opacity-65" strokeWidth="1.4" />
        <text x="444" y="180" className="fill-current text-[11px] font-semibold">x</text>
        <text x="246" y="26" textAnchor="end" className="fill-current text-[10.5px] font-semibold">Energy</text>
        {/* Total energy flat line */}
        <line x1="115" y1="54" x2="395" y2="54" className="stroke-current opacity-85" strokeDasharray="6 4" strokeWidth="1.8" />
        <text x="255" y="45" textAnchor="middle" className="fill-current text-[10px] font-semibold">Total E = ½ mω²x₀² (constant)</text>
        {/* Amplitude guides */}
        <line x1="115" y1="54" x2="115" y2="176" className="stroke-current opacity-25" strokeDasharray="3 3" strokeWidth="1" />
        <line x1="395" y1="54" x2="395" y2="176" className="stroke-current opacity-25" strokeDasharray="3 3" strokeWidth="1" />
        <text x="115" y="193" textAnchor="middle" className="fill-current text-[10.5px] font-mono">−x₀</text>
        <text x="255" y="193" textAnchor="middle" className="fill-current text-[10.5px] font-mono">0</text>
        <text x="395" y="193" textAnchor="middle" className="fill-current text-[10.5px] font-mono">+x₀</text>
        {/* Crossing markers at +/- x0 / sqrt(2) -> 255 +/- 99 = 156, 354; y = 115 */}
        <line x1="354" y1="115" x2="354" y2="176" className="stroke-current opacity-30" strokeDasharray="2 3" strokeWidth="1" />
        <text x="354" y="205" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">+x₀/√2</text>
        {/* Potential energy U parabola */}
        <path d="M115,54 Q255,298 395,54" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.4" />
        {/* Kinetic energy inverted parabola */}
        <path d="M115,176 Q255,-68 395,176" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Crossover dots */}
        <circle cx="156" cy="115" r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <circle cx="354" cy="115" r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />
        {/* Curve labels */}
        <text x="176" y="74" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">E_K</text>
        <text x="330" y="74" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10.5px] font-bold">E_K</text>
        <text x="132" y="138" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">E_P</text>
        <text x="372" y="138" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10.5px] font-bold">E_P</text>
      </svg>
    </DiagramFrame>
  );
}

function DampingResonanceDiagram() {
  return (
    <DiagramFrame
      title="Damping Regimes & Forced Resonance Response Curve"
      caption="Left: critical damping returns to equilibrium fastest without overshoot. Right: increasing damping lowers peak amplitude, broadens the curve, and shifts the peak slightly below f₀."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Damping displacement-time curves and resonance amplitude-frequency curves">
        {/* Left: damping */}
        <text x="128" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Free Damping (x vs t)</text>
        <line x1="36" y1="114" x2="236" y2="114" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="36" y1="36" x2="36" y2="178" className="stroke-current opacity-55" strokeWidth="1.2" />
        <text x="241" y="118" className="fill-current text-[10px]">t</text>
        <text x="30" y="44" textAnchor="end" className="fill-current text-[10px]">x</text>
        {/* Light damping */}
        <path d="M36,44 C56,44 64,170 84,162 C104,154 114,68 134,76 C154,84 166,138 186,130 C206,122 216,106 232,110" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" />
        {/* Critical damping */}
        <path d="M36,44 C52,44 62,108 112,114 L232,114" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.1" />
        {/* Heavy damping */}
        <path d="M36,44 C78,46 116,86 232,108" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" strokeDasharray="5 3" />
        {/* Legend */}
        <text x="150" y="54" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">Light (oscillates)</text>
        <text x="150" y="68" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">Critical (fastest)</text>
        <text x="150" y="82" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">Heavy (slow decay)</text>

        <line x1="268" y1="20" x2="268" y2="192" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: resonance */}
        <text x="404" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Resonance (Amplitude vs f)</text>
        <line x1="298" y1="168" x2="508" y2="168" className="stroke-current opacity-55" strokeWidth="1.2" />
        <line x1="298" y1="36" x2="298" y2="168" className="stroke-current opacity-55" strokeWidth="1.2" />
        <text x="513" y="172" className="fill-current text-[10px]">f</text>
        <text x="292" y="44" textAnchor="end" className="fill-current text-[10px]">A</text>
        {/* f0 guide */}
        <line x1="408" y1="38" x2="408" y2="168" className="stroke-current opacity-30" strokeDasharray="3 3" strokeWidth="1" />
        <text x="408" y="183" textAnchor="middle" className="fill-current text-[10px] font-mono">f₀</text>
        {/* Light damping sharp peak */}
        <path d="M298,154 Q378,152 394,80 Q408,24 422,82 Q438,152 504,162" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        {/* Moderate damping */}
        <path d="M298,156 Q364,148 392,98 Q404,88 424,116 Q452,154 504,164" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        {/* Heavy damping */}
        <path d="M298,158 Q350,148 380,136 Q412,130 504,165" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" strokeDasharray="5 3" />
        <text x="434" y="64" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">Light damping</text>
        <text x="434" y="106" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9px] font-semibold">More damping</text>
        <text x="434" y="138" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-semibold">Heavy damping</text>
      </svg>
    </DiagramFrame>
  );
}

function ElectricFieldsDiagram() {
  return (
    <DiagramFrame
      title="Uniform Parallel-Plate Electric Field & Radial Point-Charge Fields"
      caption="Field lines show the direction of force on a small positive test charge: away from (+), towards (−), perpendicular to conducting plates."
    >
      <svg viewBox="0 0 540 198" className="w-full h-auto" role="img" aria-label="Uniform electric field between parallel plates and radial fields of positive and negative point charges">
        <defs>
          <marker id="pa2-ef-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Left: Uniform parallel plates */}
        <text x="108" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Uniform Field (E = ΔV / Δd)</text>
        <rect x="44" y="42" width="128" height="10" rx="2" className="fill-[#DC2626]/20 dark:fill-[#FF6961]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" />
        <text x="180" y="51" className="fill-[#DC2626] dark:fill-[#FF6961] text-[10px] font-bold">+V</text>
        <rect x="44" y="142" width="128" height="10" rx="2" className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
        <text x="180" y="151" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">0 V</text>
        {[60, 84, 108, 132, 156].map((x) => (
          <line key={x} x1={x} y1="54" x2={x} y2="138" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" markerEnd="url(#pa2-ef-a)" />
        ))}
        <text x="34" y="102" textAnchor="end" className="fill-current text-[10px] font-mono">Δd</text>
        <text x="108" y="178" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">Equal spacing = constant E</text>

        <line x1="226" y1="20" x2="226" y2="184" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Middle: +Q outward */}
        <text x="308" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Point Charge +Q</text>
        <circle cx="308" cy="100" r="17" className="fill-[#DC2626]/15 dark:fill-[#FF6961]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.8" />
        <text x="308" y="105" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[12px] font-bold">+Q</text>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={308 + Math.cos(rad) * 20}
              y1={100 + Math.sin(rad) * 20}
              x2={308 + Math.cos(rad) * 56}
              y2={100 + Math.sin(rad) * 56}
              className="stroke-[#0071E3] dark:stroke-[#0A84FF]"
              strokeWidth="1.4"
              markerEnd="url(#pa2-ef-a)"
            />
          );
        })}
        <text x="308" y="178" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-mono">V &gt; 0 (outward)</text>

        {/* Right: -Q inward */}
        <text x="458" y="20" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Point Charge −Q</text>
        <circle cx="458" cy="100" r="17" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.8" />
        <text x="458" y="105" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[12px] font-bold">−Q</text>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={458 + Math.cos(rad) * 56}
              y1={100 + Math.sin(rad) * 56}
              x2={458 + Math.cos(rad) * 21}
              y2={100 + Math.sin(rad) * 21}
              className="stroke-[#0071E3] dark:stroke-[#0A84FF]"
              strokeWidth="1.4"
              markerEnd="url(#pa2-ef-a)"
            />
          );
        })}
        <text x="458" y="178" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-mono">V &lt; 0 (inward)</text>
      </svg>
    </DiagramFrame>
  );
}

function CapacitorDischargeDiagram() {
  return (
    <DiagramFrame
      title="Exponential Capacitor Discharge & Linearised ln x vs t Plot"
      caption="Time constant τ = RC is the time for Q, V, or I to fall to 1/e (≈ 37%) of x₀. Plotting ln x against t gives a straight line of gradient −1/(RC)."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Exponential capacitor discharge curve and straight line plot of ln x versus time">
        {/* Left: exponential curve */}
        <text x="135" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">x = x₀ e^(−t/RC)   (x = Q, V, or I)</text>
        <line x1="48" y1="168" x2="246" y2="168" className="stroke-current opacity-65" strokeWidth="1.3" />
        <line x1="48" y1="36" x2="48" y2="168" className="stroke-current opacity-65" strokeWidth="1.3" />
        <text x="251" y="172" className="fill-current text-[10px]">t</text>
        <text x="40" y="45" textAnchor="end" className="fill-current text-[10px] font-mono">x₀</text>
        <text x="40" y="123" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-mono">0.37x₀</text>
        {/* Curve */}
        <path d="M48,42 Q76,94 114,120 T180,151 T242,164" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.4" />
        {/* Guide at t = RC */}
        <line x1="48" y1="120" x2="114" y2="120" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeDasharray="3 3" strokeWidth="1.2" />
        <line x1="114" y1="120" x2="114" y2="168" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeDasharray="3 3" strokeWidth="1.2" />
        <circle cx="114" cy="120" r="3.5" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="114" y="183" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">τ = RC</text>
        <line x1="180" y1="151" x2="180" y2="168" className="stroke-current opacity-30" strokeDasharray="3 3" strokeWidth="1" />
        <text x="180" y="183" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">2RC</text>

        <line x1="274" y1="20" x2="274" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: ln x vs t */}
        <text x="408" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Linearised Log Plot</text>
        <line x1="318" y1="168" x2="508" y2="168" className="stroke-current opacity-65" strokeWidth="1.3" />
        <line x1="318" y1="36" x2="318" y2="168" className="stroke-current opacity-65" strokeWidth="1.3" />
        <text x="513" y="172" className="fill-current text-[10px]">t</text>
        <text x="311" y="45" textAnchor="end" className="fill-current text-[9.5px] font-mono">ln x₀</text>
        <line x1="318" y1="48" x2="492" y2="154" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
        <text x="415" y="88" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-semibold">gradient = −1 / (RC)</text>
        <text x="410" y="188" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">ln x = ln x₀ − t/(RC)</text>
      </svg>
    </DiagramFrame>
  );
}

function HallVelocitySelectorDiagram() {
  return (
    <DiagramFrame
      title="Hall Probe Slice & Crossed E/B Velocity Selector"
      caption="Left: magnetic force pushes charge carriers across width d, building Hall voltage V_H = BI/(ntq). Right: only particles with speed v = E/B pass undeflected."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Hall probe geometry and crossed electric and magnetic field velocity selector">
        <defs>
          <marker id="pa2-hv-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pa2-hv-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
          <marker id="pa2-hv-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: Hall slice */}
        <text x="128" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Hall Probe (V_H = BI / ntq)</text>
        <polygon points="48,74 188,74 214,104 74,104" className="fill-[#0071E3]/10 dark:fill-[#0A84FF]/15 stroke-current opacity-70" strokeWidth="1.3" />
        <polygon points="48,74 74,104 74,132 48,102" className="fill-[#0071E3]/15 dark:fill-[#0A84FF]/20 stroke-current opacity-70" strokeWidth="1.3" />
        <polygon points="74,104 214,104 214,132 74,132" className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/25 stroke-current opacity-70" strokeWidth="1.3" />
        {/* Current arrow */}
        <line x1="22" y1="90" x2="60" y2="90" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd="url(#pa2-hv-g)" />
        <text x="20" y="84" className="fill-[#248A3D] dark:fill-[#30D158] text-[10px] font-bold">I</text>
        {/* B vertically down */}
        <line x1="128" y1="36" x2="128" y2="82" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd="url(#pa2-hv-b)" />
        <text x="136" y="48" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[10px] font-bold">B (⊥ face)</text>
        {/* Thickness t */}
        <text x="220" y="122" className="fill-current text-[10px] font-mono">t</text>
        {/* + and - sides for V_H */}
        <text x="115" y="152" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">+  V_H across width d  −</text>
        <text x="128" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px]">Larger V_H for small n (semiconductor)</text>

        <line x1="266" y1="20" x2="266" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: velocity selector */}
        <text x="404" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Velocity Selector (v = E / B)</text>
        {/* Plates */}
        <rect x="316" y="46" width="166" height="8" rx="2" className="fill-[#DC2626]/20 dark:fill-[#FF6961]/25 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.2" />
        <text x="488" y="54" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">+</text>
        <rect x="316" y="148" width="166" height="8" rx="2" className="fill-[#0071E3]/20 dark:fill-[#0A84FF]/25 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.2" />
        <text x="488" y="156" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-bold">−</text>
        {/* Crosses for B into page */}
        {[340, 398, 456].map((x) =>
          [72, 130].map((y) => (
            <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" className="fill-[#0071E3]/60 dark:fill-[#0A84FF]/60 text-[11px] font-mono">×</text>
          ))
        )}
        <text x="330" y="138" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px]">B into page</text>
        {/* Straight undeflected path */}
        <line x1="286" y1="101" x2="508" y2="101" className="stroke-current opacity-65" strokeDasharray="4 3" strokeWidth="1.5" />
        {/* Positive charge */}
        <circle cx="398" cy="101" r="7" className="fill-[#1D1D1F] dark:fill-[#F5F5F7]" />
        <text x="398" y="104.5" textAnchor="middle" className="fill-white dark:fill-black text-[9.5px] font-bold">+</text>
        {/* F_B up, F_E down */}
        <line x1="398" y1="93" x2="398" y2="62" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2" markerEnd="url(#pa2-hv-b)" />
        <text x="406" y="74" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">F_B = Bqv</text>
        <line x1="398" y1="109" x2="398" y2="140" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#pa2-hv-r)" />
        <text x="406" y="131" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-semibold">F_E = qE</text>
        <text x="404" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">qE = Bqv  ⇒  v = E/B</text>
      </svg>
    </DiagramFrame>
  );
}

function MagneticFieldsInductionDiagram() {
  return (
    <DiagramFrame
      title="Solenoid Magnetic Field & Faraday/Lenz Electromagnetic Induction"
      caption="Left: right-hand grip rule gives axial B inside a solenoid (enhanced by a soft iron core). Right: pushing an N pole into a coil induces an opposing N pole (Lenz's law)."
    >
      <svg viewBox="0 0 540 198" className="w-full h-auto" role="img" aria-label="Solenoid magnetic field lines and Faraday-Lenz induction diagram">
        <defs>
          <marker id="pa2-mf-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
          <marker id="pa2-mf-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
        </defs>

        {/* Left: Solenoid */}
        <text x="128" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Uniform Field Inside Solenoid</text>
        <rect x="64" y="76" width="128" height="44" rx="4" fill="none" className="stroke-current opacity-30" strokeWidth="1" />
        {/* Field lines inside */}
        {[86, 98, 110].map((y) => (
          <line key={y} x1="42" y1={y} x2="214" y2={y} className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.5" markerEnd="url(#pa2-mf-b)" />
        ))}
        {/* Coil windings */}
        {[76, 98, 120, 142, 164, 186].map((x) => (
          <ellipse key={x} cx={x} cy="98" rx="6" ry="26" fill="none" className="stroke-[#D97706] dark:stroke-[#FFD60A]" strokeWidth="2" />
        ))}
        <text x="52" y="66" textAnchor="middle" className="fill-current text-[10px] font-bold">S</text>
        <text x="206" y="66" textAnchor="middle" className="fill-current text-[10px] font-bold">N</text>
        <text x="128" y="154" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px]">Soft iron core greatly increases B</text>
        <text x="128" y="176" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">F = BIL sin θ   (Fleming Left-Hand)</text>

        <line x1="268" y1="20" x2="268" y2="188" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Lenz's Law */}
        <text x="404" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Faraday + Lenz Law (E = −Δ(NΦ)/Δt)</text>
        {/* Magnet moving right */}
        <rect x="292" y="82" width="40" height="32" rx="2" className="fill-[#0071E3]/25 dark:fill-[#0A84FF]/30 stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="1.4" />
        <text x="312" y="102" textAnchor="middle" className="fill-current text-[10px] font-bold">S</text>
        <rect x="332" y="82" width="40" height="32" rx="2" className="fill-[#DC2626]/25 dark:fill-[#FF6961]/30 stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.4" />
        <text x="352" y="102" textAnchor="middle" className="fill-current text-[10px] font-bold">N</text>
        <line x1="332" y1="68" x2="378" y2="68" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2" markerEnd="url(#pa2-mf-r)" />
        <text x="355" y="60" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-semibold">pushed in</text>
        {/* Coil */}
        {[404, 424, 444, 464].map((x) => (
          <ellipse key={x} cx={x} cy="98" rx="6" ry="26" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2" />
        ))}
        <text x="404" y="140" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">Induced N</text>
        <text x="434" y="154" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px]">(opposes approaching N)</text>
        <text x="404" y="176" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">Φ = BA   |   NΦ = BAN</text>
      </svg>
    </DiagramFrame>
  );
}

function AcRectificationDiagram() {
  return (
    <DiagramFrame
      title="A.C. Waveforms — Sinusoidal, Half-Wave, Full-Wave & Smoothed"
      caption="A capacitor C in parallel with load R charges quickly to peak V₀ and discharges slowly (τ = RC) between peaks. Larger RC reduces ripple voltage."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Comparison of sinusoidal AC, half-wave, full-wave rectified, and capacitor-smoothed waveforms">
        {/* Panel 1: Half-wave */}
        <text x="132" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Half-Wave (1 diode, freq = f)</text>
        <line x1="32" y1="82" x2="246" y2="82" className="stroke-current opacity-50" strokeWidth="1" />
        <line x1="32" y1="30" x2="32" y2="128" className="stroke-current opacity-50" strokeWidth="1" />
        {/* dashed original negative half */}
        <path d="M84,82 Q110,126 136,82 M188,82 Q214,126 240,82" fill="none" className="stroke-current opacity-20" strokeDasharray="3 3" strokeWidth="1.2" />
        {/* active output */}
        <path d="M32,82 Q58,36 84,82 L136,82 Q162,36 188,82 L240,82" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.2" />
        {/* Vrms guide */}
        <text x="26" y="45" textAnchor="end" className="fill-current text-[8.5px] font-mono">V₀</text>

        {/* Panel 2: Full-wave + smoothed */}
        <text x="404" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Full-Wave + Capacitor Smoothing (2f)</text>
        <line x1="292" y1="112" x2="516" y2="112" className="stroke-current opacity-50" strokeWidth="1" />
        <line x1="292" y1="30" x2="292" y2="128" className="stroke-current opacity-50" strokeWidth="1" />
        {/* full-wave arches */}
        <path d="M292,112 Q318,36 344,112 Q370,36 396,112 Q422,36 448,112 Q474,36 500,112" fill="none" className="stroke-[#0071E3]/45 dark:stroke-[#0A84FF]/45" strokeWidth="1.6" strokeDasharray="3 2" />
        {/* smoothed ripple */}
        <path d="M300,82 Q310,48 320,52 L356,74 Q364,49 372,52 L408,74 Q416,49 424,52 L460,74 Q468,49 476,52 L502,68" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.4" />
        <text x="404" y="138" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">Green: smoothed (RC ≫ T_ripple)</text>

        {/* Summary formula bar */}
        <rect x="44" y="152" width="452" height="36" rx="8" className="fill-black/[0.03] dark:fill-white/[0.05] stroke-current opacity-15" strokeWidth="1" />
        <text x="270" y="174" textAnchor="middle" className="fill-current text-[10px] font-mono font-semibold">Sinusoidal:  V_r.m.s. = V₀ / √2   |   I_r.m.s. = I₀ / √2   |   P_mean = ½ P_max</text>
      </svg>
    </DiagramFrame>
  );
}

function PhotoelectricGraphDiagram() {
  return (
    <DiagramFrame
      title="Photoelectric Effect (E_K,max vs f) & Electron Diffraction Rings"
      caption="Left: parallel straight lines for different metals share gradient = h; x-intercept = threshold frequency f₀, y-intercept = −Φ. Right: concentric rings confirm wave nature of electrons."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Maximum kinetic energy versus frequency photoelectric graph and electron diffraction pattern">
        {/* Left: EKmax vs f */}
        <text x="148" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">hf = Φ + ½mv_max²  ⇒  E_K,max = hf − Φ</text>
        <line x1="68" y1="126" x2="262" y2="126" className="stroke-current opacity-65" strokeWidth="1.3" />
        <line x1="68" y1="36" x2="68" y2="188" className="stroke-current opacity-65" strokeWidth="1.3" />
        <text x="268" y="130" className="fill-current text-[10.5px] font-semibold">f</text>
        <text x="61" y="42" textAnchor="end" className="fill-current text-[9.5px] font-semibold">E_K,max</text>
        {/* Metal A line */}
        <line x1="122" y1="126" x2="232" y2="42" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <line x1="68" y1="167" x2="122" y2="126" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeDasharray="4 3" strokeWidth="1.6" />
        <text x="122" y="140" textAnchor="middle" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">f₀</text>
        <text x="61" y="170" textAnchor="end" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">−Φ</text>
        {/* Metal B line parallel */}
        <line x1="162" y1="126" x2="254" y2="56" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="1.8" strokeDasharray="5 2" />
        <text x="180" y="64" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9.5px] font-semibold">grad = h</text>
        <text x="234" y="96" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px]">Metal B</text>

        <line x1="296" y1="20" x2="296" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Electron diffraction rings */}
        <text x="418" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Electron Diffraction (Graphite)</text>
        <circle cx="418" cy="108" r="56" fill="none" className="stroke-current opacity-20" strokeWidth="1.4" />
        <circle cx="418" cy="108" r="46" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="3.5" opacity="0.7" />
        <circle cx="418" cy="108" r="28" fill="none" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="3" opacity="0.9" />
        <circle cx="418" cy="108" r="5" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="418" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-mono">λ = h/p  (higher V ⇒ smaller rings)</text>
      </svg>
    </DiagramFrame>
  );
}

function EnergyLevelsSpectraDiagram() {
  return (
    <DiagramFrame
      title="Discrete Atomic Energy Levels & Line Spectra (hf = E₁ − E₂)"
      caption="Drops between discrete levels emit bright lines on a dark background (emission). Electrons absorbing exact photon energies to jump up leave dark lines in a continuous spectrum (absorption)."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Atomic energy level transitions and emission versus absorption line spectra">
        <defs>
          <marker id="pa2-el-dn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#DC2626] dark:fill-[#FF6961]" />
          </marker>
          <marker id="pa2-el-up" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#0071E3] dark:fill-[#0A84FF]" />
          </marker>
        </defs>

        {/* Left: Energy levels */}
        <text x="132" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Discrete Electron Energy Levels</text>
        <line x1="60" y1="42" x2="210" y2="42" className="stroke-current opacity-40" strokeDasharray="4 3" strokeWidth="1.2" />
        <text x="52" y="46" textAnchor="end" className="fill-current text-[9px] font-mono">0 eV</text>
        <text x="216" y="46" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px]">n = ∞</text>

        <line x1="60" y1="68" x2="210" y2="68" className="stroke-current opacity-75" strokeWidth="1.6" />
        <text x="52" y="72" textAnchor="end" className="fill-current text-[9px] font-mono">−1.5 eV</text>

        <line x1="60" y1="106" x2="210" y2="106" className="stroke-current opacity-75" strokeWidth="1.6" />
        <text x="52" y="110" textAnchor="end" className="fill-current text-[9px] font-mono">−3.4 eV</text>

        <line x1="60" y1="168" x2="210" y2="168" className="stroke-current opacity-85" strokeWidth="2.2" />
        <text x="52" y="172" textAnchor="end" className="fill-current text-[9px] font-mono">−13.6 eV</text>
        <text x="135" y="185" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px]">ground state (n = 1)</text>

        {/* Emission arrow down */}
        <line x1="104" y1="70" x2="104" y2="103" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="2.1" markerEnd="url(#pa2-el-dn)" />
        <text x="98" y="90" textAnchor="end" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">emit hf</text>

        {/* Absorption arrow up */}
        <line x1="164" y1="166" x2="164" y2="109" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" markerEnd="url(#pa2-el-up)" />
        <text x="171" y="140" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">absorb hf</text>

        <line x1="262" y1="20" x2="262" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: Spectrum bars */}
        <text x="402" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10.5px] font-semibold">Matching Line Frequencies</text>

        <text x="288" y="54" className="fill-current text-[9.5px] font-semibold">Emission (bright lines on dark)</text>
        <rect x="288" y="62" width="224" height="32" rx="5" className="fill-zinc-900" />
        {[320, 366, 404, 466].map((x, i) => (
          <line key={x} x1={x} y1="62" x2={x} y2="94" stroke={['#7C3AED', '#06B6D4', '#22C55E', '#EF4444'][i]} strokeWidth="3" />
        ))}

        <text x="288" y="122" className="fill-current text-[9.5px] font-semibold">Absorption (dark lines on continuous)</text>
        <defs>
          <linearGradient id="pa2-cont" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="30%" stopColor="#06B6D4" />
            <stop offset="55%" stopColor="#22C55E" />
            <stop offset="78%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <rect x="288" y="130" width="224" height="32" rx="5" fill="url(#pa2-cont)" />
        {[320, 366, 404, 466].map((x) => (
          <line key={x} x1={x} y1="130" x2={x} y2="162" stroke="#09090B" strokeWidth="3" />
        ))}
        <text x="400" y="185" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">Same discrete λ values:  hf = E₁ − E₂</text>
      </svg>
    </DiagramFrame>
  );
}

function BindingEnergyCurveDiagram() {
  return (
    <DiagramFrame
      title="Binding Energy per Nucleon vs Nucleon Number (A)"
      caption="Both fusion (light nuclei moving right) and fission (heavy nuclei moving left) produce products higher up the curve with greater binding energy per nucleon, releasing energy ΔE = c²Δm."
    >
      <svg viewBox="0 0 540 212" className="w-full h-auto" role="img" aria-label="Binding energy per nucleon curve peaking at iron-56 with fusion and fission regions">
        {/* Axes */}
        <line x1="60" y1="172" x2="508" y2="172" className="stroke-current opacity-65" strokeWidth="1.4" />
        <line x1="60" y1="26" x2="60" y2="172" className="stroke-current opacity-65" strokeWidth="1.4" />
        <text x="514" y="176" className="fill-current text-[10.5px] font-semibold">A</text>
        <text x="52" y="34" textAnchor="end" className="fill-current text-[9.5px] font-semibold">MeV</text>
        <text x="52" y="102" textAnchor="end" className="fill-current text-[9px] font-mono">4</text>
        <text x="52" y="52" textAnchor="end" className="fill-current text-[9px] font-mono">8</text>
        <text x="60" y="188" textAnchor="middle" className="fill-current text-[9px] font-mono">0</text>
        <text x="166" y="188" textAnchor="middle" className="fill-current text-[9px] font-mono">56</text>
        <text x="292" y="188" textAnchor="middle" className="fill-current text-[9px] font-mono">120</text>
        <text x="488" y="188" textAnchor="middle" className="fill-current text-[9px] font-mono">238</text>

        {/* Fe-56 dashed peak */}
        <line x1="166" y1="40" x2="166" y2="172" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeDasharray="3 3" strokeWidth="1.1" opacity="0.6" />
        {/* Curve */}
        <path
          d="M66,158 L74,64 L84,96 L96,60 L122,48 Q146,40 166,39 Q260,42 380,52 L488,60"
          fill="none"
          className="stroke-[#0071E3] dark:stroke-[#0A84FF]"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* He-4 peak dot */}
        <circle cx="74" cy="64" r="3" className="fill-[#D97706] dark:fill-[#FFD60A]" />
        <text x="74" y="54" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[8.5px] font-bold">⁴He</text>
        {/* Fe-56 peak dot */}
        <circle cx="166" cy="39" r="3.5" className="fill-[#248A3D] dark:fill-[#30D158]" />
        <text x="166" y="28" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9.5px] font-bold">⁵⁶Fe (≈ 8.8 MeV)</text>
        {/* U-238 dot */}
        <circle cx="488" cy="60" r="3.2" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="488" y="48" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9px] font-bold">²³⁸U</text>

        {/* Region callouts */}
        <rect x="74" y="120" width="84" height="32" rx="6" className="fill-[#D97706]/10 dark:fill-[#FFD60A]/15 stroke-[#D97706]/35" strokeWidth="1" />
        <text x="116" y="135" textAnchor="middle" className="fill-[#D97706] dark:fill-[#FFD60A] text-[9.5px] font-bold">FUSION →</text>
        <text x="116" y="146" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8px]">light nuclei join</text>

        <rect x="278" y="96" width="136" height="32" rx="6" className="fill-[#DC2626]/10 dark:fill-[#FF6961]/15 stroke-[#DC2626]/35" strokeWidth="1" />
        <text x="346" y="111" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[9.5px] font-bold">← FISSION</text>
        <text x="346" y="122" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8px]">heavy nuclei split</text>
      </svg>
    </DiagramFrame>
  );
}

function UltrasoundXrayPetDiagram() {
  return (
    <DiagramFrame
      title="Attenuation (I = I₀e^(−μx)), Boundary Reflection & PET Annihilation"
      caption="Ultrasound & X-rays decay exponentially through tissue. In PET, e⁺ + e⁻ annihilation produces two opposite 0.511 MeV γ-photons conserving momentum."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Exponential attenuation curve and PET positron-electron annihilation diagram">
        <defs>
          <marker id="pa2-mp-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-[#248A3D] dark:fill-[#30D158]" />
          </marker>
        </defs>

        {/* Left: I = I0 e^(-mu x) */}
        <text x="128" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">Attenuation I = I₀ e^(−μx)</text>
        <line x1="46" y1="158" x2="228" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <line x1="46" y1="36" x2="46" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <text x="234" y="162" className="fill-current text-[10px]">x</text>
        <text x="39" y="45" textAnchor="end" className="fill-current text-[9.5px] font-mono">I₀</text>
        <path d="M46,42 Q84,104 128,128 T222,152" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.3" />
        <text x="136" y="88" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[9px] font-semibold">Larger μ (bone)</text>
        <text x="136" y="100" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px]">drops more steeply</text>
        <text x="136" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">Z = ρc  |  I_R/I₀ = (Z₁−Z₂)²/(Z₁+Z₂)²</text>

        <line x1="262" y1="20" x2="262" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Right: PET annihilation */}
        <text x="402" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[10px] font-semibold">PET Annihilation (180° γ-Pair)</text>
        <circle cx="402" cy="96" r="54" fill="none" className="stroke-current opacity-20" strokeDasharray="4 3" strokeWidth="1.4" />
        <text x="402" y="165" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px]">detector ring (measures Δt)</text>
        {/* Annihilation centre */}
        <circle cx="402" cy="96" r="6" className="fill-[#DC2626] dark:fill-[#FF6961]" />
        <text x="402" y="79" textAnchor="middle" className="fill-current text-[9.5px] font-bold">e⁺ + e⁻</text>
        {/* Two opposite photons */}
        <line x1="395" y1="96" x2="316" y2="96" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd="url(#pa2-mp-g)" />
        <line x1="409" y1="96" x2="488" y2="96" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" markerEnd="url(#pa2-mp-g)" />
        <text x="342" y="114" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">γ (m_e c²)</text>
        <text x="462" y="114" textAnchor="middle" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">γ (m_e c²)</text>
        <text x="402" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9px] font-mono">0.511 MeV each (opposite momentum)</text>
      </svg>
    </DiagramFrame>
  );
}

function AstroWienRedshiftDiagram() {
  return (
    <DiagramFrame
      title="Wien's Displacement Law, Redshifted Spectra & Hubble's Law"
      caption="Left: hotter stars peak at shorter λ_max (λ_max ∝ 1/T). Middle: distant galaxies show increased λ (redshift). Right: v ≈ H₀d (gradient = H₀ in s⁻¹)."
    >
      <svg viewBox="0 0 540 205" className="w-full h-auto" role="img" aria-label="Wien black-body curve, redshifted spectral lines, and Hubble velocity-distance line">
        {/* Panel 1: Wien */}
        <text x="90" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Wien (λ_max ∝ 1/T)</text>
        <line x1="26" y1="158" x2="158" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <line x1="26" y1="36" x2="26" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <text x="163" y="162" className="fill-current text-[9.5px]">λ</text>
        {/* Hot curve */}
        <path d="M32,154 Q58,32 76,68 Q106,136 154,152" fill="none" className="stroke-[#0071E3] dark:stroke-[#0A84FF]" strokeWidth="2.1" />
        <text x="72" y="42" className="fill-[#0071E3] dark:fill-[#0A84FF] text-[8.5px] font-semibold">hot T₂</text>
        {/* Cool curve */}
        <path d="M40,156 Q86,88 106,112 Q128,140 156,154" fill="none" className="stroke-[#DC2626] dark:stroke-[#FF6961]" strokeWidth="1.9" />
        <text x="116" y="102" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">cool T₁</text>
        <text x="92" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px] font-mono">L = 4πσr²T⁴</text>

        <line x1="178" y1="20" x2="178" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Panel 2: Redshift bars */}
        <text x="272" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Redshift (Δλ / λ ≈ v / c)</text>
        <text x="194" y="54" className="fill-current text-[8.5px]">Lab (known)</text>
        <rect x="194" y="62" width="154" height="24" rx="4" className="fill-zinc-200 dark:fill-zinc-800" />
        {[220, 256, 304].map((x) => (
          <line key={x} x1={x} y1="62" x2={x} y2="86" stroke="#09090B" strokeWidth="2.5" />
        ))}

        <text x="194" y="112" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px] font-semibold">Distant galaxy (+Δλ)</text>
        <rect x="194" y="120" width="154" height="24" rx="4" className="fill-zinc-200 dark:fill-zinc-800" />
        {[238, 274, 322].map((x) => (
          <line key={x} x1={x} y1="120" x2={x} y2="144" stroke="#DC2626" strokeWidth="2.5" />
        ))}
        <text x="272" y="160" textAnchor="middle" className="fill-[#DC2626] dark:fill-[#FF6961] text-[8.5px]">shifted to longer λ →</text>
        <text x="272" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px] font-mono">F = L / (4πd²)</text>

        <line x1="364" y1="20" x2="364" y2="190" className="stroke-current opacity-15" strokeWidth="1" />

        {/* Panel 3: Hubble's law */}
        <text x="450" y="19" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[9.5px] font-semibold">Hubble&apos;s Law (v ≈ H₀d)</text>
        <line x1="386" y1="158" x2="516" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <line x1="386" y1="36" x2="386" y2="158" className="stroke-current opacity-60" strokeWidth="1.2" />
        <text x="522" y="162" className="fill-current text-[9.5px]">d</text>
        <text x="380" y="45" textAnchor="end" className="fill-current text-[9.5px]">v</text>
        <line x1="386" y1="158" x2="508" y2="48" className="stroke-[#248A3D] dark:stroke-[#30D158]" strokeWidth="2.2" />
        <text x="454" y="88" className="fill-[#248A3D] dark:fill-[#30D158] text-[9px] font-semibold">grad = H₀</text>
        <text x="450" y="182" textAnchor="middle" className="fill-[#6E6E73] dark:fill-[#A1A1A6] text-[8.5px] font-mono">SI: H₀ in s⁻¹,  t ≈ 1/H₀</text>
      </svg>
    </DiagramFrame>
  );
}

export function PhysicsA2Diagram({ id }: PhysicsA2DiagramProps) {
  switch (id) {
    case 'phys-a2-circular-motion':
      return <CircularMotionDiagram />;
    case 'phys-a2-grav-field-potential':
      return <GravFieldPotentialDiagram />;
    case 'phys-a2-ideal-gas-pressure':
      return <IdealGasPressureDiagram />;
    case 'phys-a2-shm-graphs':
      return <ShmGraphsDiagram />;
    case 'phys-a2-shm-energy':
      return <ShmEnergyDiagram />;
    case 'phys-a2-damping-resonance':
      return <DampingResonanceDiagram />;
    case 'phys-a2-electric-fields':
      return <ElectricFieldsDiagram />;
    case 'phys-a2-capacitor-discharge':
      return <CapacitorDischargeDiagram />;
    case 'phys-a2-hall-velocity-selector':
      return <HallVelocitySelectorDiagram />;
    case 'phys-a2-magnetic-fields-induction':
      return <MagneticFieldsInductionDiagram />;
    case 'phys-a2-ac-rectification':
      return <AcRectificationDiagram />;
    case 'phys-a2-photoelectric-graph':
      return <PhotoelectricGraphDiagram />;
    case 'phys-a2-energy-levels-spectra':
      return <EnergyLevelsSpectraDiagram />;
    case 'phys-a2-binding-energy-curve':
      return <BindingEnergyCurveDiagram />;
    case 'phys-a2-ultrasound-xray-pet':
      return <UltrasoundXrayPetDiagram />;
    case 'phys-a2-astro-wien-redshift':
      return <AstroWienRedshiftDiagram />;
    default:
      return null;
  }
}
