import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Physics (9702) 2025–2027 Syllabus (Version 2)
 * Topics 1–6: Physical quantities & units, Kinematics, Dynamics,
 * Forces/density/pressure, Work/energy/power, and Deformation of solids.
 * Strictly AS Level only — zero A2 topics (12–25) included.
 */
export const PHYSICS_9702_AS_NOTES_MECHANICS: Record<string, SyllabusSubtopicNote[]> = {
  '9702-1': [
    {
      code: '1.1',
      title: 'Physical quantities',
      summary:
        'Every physical quantity is expressed as the product of a numerical magnitude and a unit. Paper 1 and Paper 2 regularly test reasonable order-of-magnitude estimates of everyday syllabus quantities.',
      table: {
        caption: 'Useful AS Physics order-of-magnitude estimates',
        headers: ['Quantity', 'Typical estimate', 'Quantity', 'Typical estimate'],
        rows: [
          ['Mass of an apple', '0.1–0.2 kg (100–200 g)', 'Mass of an adult human', '70–80 kg'],
          ['Density of water', '1000 kg m⁻³', 'Density of air (s.t.p.)', '≈ 1.2 kg m⁻³'],
          ['Atmospheric pressure', '1.0 × 10⁵ Pa', 'Speed of sound in air', '330–340 m s⁻¹'],
          ['Height of a doorway', '2.0 m', 'Walking speed', '1.5 m s⁻¹'],
          ['Diameter of a wire', '0.2–1.0 mm', 'Diameter of an atom', '≈ 10⁻¹⁰ m'],
          ['Frequency of audible sound', '20 Hz – 20 kHz', 'Wavelength of visible light', '400–700 nm'],
        ],
      },
      points: [
        'All measurements in CAIE exams must include a numerical magnitude AND a unit (unless dimensionless, such as strain or efficiency).',
        'Use the single dot decimal marker convention (e.g. 9.81 m s⁻²), consistent with ASE notation.',
        'Estimate calculations by rounding each quantity to 1 significant figure first, keeping SI units consistent (convert g → kg, cm → m, mm → m, kW → W).',
        'Paper 3 & data convention: write column and graph axis headings strictly as quantity / unit (e.g. I / mA or L / cm), never "I in mA" or "I (mA)".',
      ],
    },
    {
      code: '1.2',
      title: 'SI units',
      summary:
        'AS Level requires the five listed SI base quantities and units (plus awareness that amount of substance, mol, is also an SI base quantity), expressing derived units in terms of base units, checking homogeneity, and applying decimal prefixes.',
      definitions: [
        {
          term: 'Homogeneous equation',
          text: 'An equation in which the SI base units of every term on both sides of the equals sign are identical.',
          keywords: ['SI base units', 'every term', 'both sides', 'identical'],
        },
      ],
      table: {
        caption: 'SI base quantities listed in AS section 1.2 & common derived units',
        headers: ['Quantity', 'SI base unit', 'Derived example', 'In SI base units'],
        rows: [
          ['Mass (m)', 'kilogram (kg)', 'Force (N)', 'kg m s⁻²'],
          ['Length (l)', 'metre (m)', 'Energy / work (J)', 'kg m² s⁻²'],
          ['Time (t)', 'second (s)', 'Power (W)', 'kg m² s⁻³'],
          ['Electric current (I)', 'ampere (A)', 'Pressure / stress (Pa)', 'kg m⁻¹ s⁻²'],
          ['Thermodynamic temperature (T)', 'kelvin (K)', 'Charge (C)', 'A s'],
          ['— (Check: frequency Hz)', 's⁻¹', 'Potential difference (V)', 'kg m² s⁻³ A⁻¹'],
          ['— (Check: resistance Ω)', '—', 'Resistance (Ω)', 'kg m² s⁻³ A⁻²'],
        ],
      },
      points: [
        'Prefixes (symbol → factor): pico (p) 10⁻¹², nano (n) 10⁻⁹, micro (μ) 10⁻⁶, milli (m) 10⁻³, centi (c) 10⁻², deci (d) 10⁻¹, kilo (k) 10³, mega (M) 10⁶, giga (G) 10⁹, tera (T) 10¹².',
        'To test homogeneity of a sum/difference (e.g. s = ut + ½at²), verify EACH separate term has the exact same base units (here, m).',
        'A homogeneous equation is NOT necessarily physically correct: numerical constants (like ½ or 2π) and sign errors are invisible to unit checks.',
        'When raising a prefixed unit to a power, square/cube the prefix too: 1 mm² = (10⁻³ m)² = 10⁻⁶ m²; 1 cm³ = 10⁻⁶ m³; 1 g cm⁻³ = 1000 kg m⁻³.',
      ],
    },
    {
      code: '1.3',
      title: 'Errors and uncertainties',
      definitions: [
        {
          term: 'Systematic error',
          text: 'An error that causes all readings to differ from the true value by a consistent amount in the same direction (e.g. zero error on a micrometer or badly calibrated metre rule).',
          keywords: ['consistent amount', 'same direction', 'zero error'],
        },
        {
          term: 'Random error',
          text: 'An error that causes readings to scatter unpredictably above and below the true value (reduced by taking repeated readings and calculating the mean).',
          keywords: ['scatter unpredictably', 'repeated readings', 'mean'],
        },
        {
          term: 'Precision',
          text: 'How close repeated measurements of the same quantity are to each other (small spread / small random error).',
          keywords: ['repeated measurements', 'close', 'each other', 'small spread'],
        },
        {
          term: 'Accuracy',
          text: 'How close a measured value (or mean) is to the true value (small systematic error).',
          keywords: ['close', 'true value', 'systematic error'],
        },
      ],
      equations: [
        { label: 'Fractional & % uncertainty', expr: 'fractional = Δx / x  |  % = (Δx / x) × 100%', note: 'Δx is absolute uncertainty', example: 'x = 2.00 m, Δx = 0.02 m ⇒ fractional = 0.01, % = 1%' },
        { label: 'Repeated readings', expr: 'Δx = ½ × (x_max − x_min)', note: 'Half the range of repeat readings', example: 'readings 1.21, 1.25, 1.23 s ⇒ Δx = ½(1.25 − 1.21) = 0.02 s' },
        { label: 'Addition / subtraction (y = a ± b)', expr: 'Δy = Δa + Δb', note: 'Always ADD absolute uncertainties', example: 'a = 5.0 ± 0.1 cm, b = 3.0 ± 0.1 cm ⇒ a + b = 8.0 ± 0.2 cm; a − b = 2.0 ± 0.2 cm' },
        { label: 'Product / quotient (y = ab / c)', expr: 'Δy/y = Δa/a + Δb/b + Δc/c', note: 'Always ADD percentage uncertainties', example: '%a = 2%, %b = 1%, %c = 3% ⇒ %y = 2% + 1% + 3% = 6%' },
        { label: 'Power rule (y = k aⁿ)', expr: 'Δy/y = |n| × (Δa / a)', note: 'Multiply % uncertainty by the magnitude of n', example: 'A = πr² (n = 2); %r = 1.5% ⇒ %A = 2 × 1.5% = 3.0%' },
      ],
      points: [
        'Reducing random error: repeat measurements and average; plot a graph and draw a line of best fit. Repeating readings does NOT reduce systematic error.',
        'Graph check for zero error: a straight line expected through the origin (y ∝ x) that misses (0, 0) indicates a systematic error (constant offset).',
        'Paper 3 significant figures rule: raw readings match instrument precision; calculated values (except addition/subtraction) take n or n+1 s.f., where n is the least number of s.f. among the measured quantities used.',
        'Report final absolute uncertainty Δy to 1 s.f. (or matching the least precise decimal place of the quoted value); e.g. 4.23 ± 0.05 s, never 4.2 ± 0.053 s.',
      ],
    },
    {
      code: '1.4',
      title: 'Scalars and vectors',
      definitions: [
        {
          term: 'Scalar quantity',
          text: 'A physical quantity that has magnitude only (no direction).',
          keywords: ['magnitude only'],
        },
        {
          term: 'Vector quantity',
          text: 'A physical quantity that has both magnitude and direction.',
          keywords: ['both magnitude and direction'],
        },
      ],
      equations: [
        { label: 'Perpendicular components', expr: 'Fₓ = F cos θ  |  Fᵧ = F sin θ', note: 'θ measured from the x-axis', example: 'F = 10 N, θ = 60° ⇒ Fₓ = 10 cos 60° = 5.0 N; Fᵧ = 10 sin 60° = 8.66 N' },
        { label: 'Resultant of orthogonal vectors', expr: 'R = √(Rₓ² + Rᵧ²)  |  tan θ = Rᵧ / Rₓ', note: 'Always state angle relative to a named axis', example: 'Rₓ = 3 N, Rᵧ = 4 N ⇒ R = √(9 + 16) = 5 N; tan θ = 4/3 ⇒ θ = 53.1°' },
      ],
      table: {
        caption: 'Common AS scalar vs vector quantities',
        headers: ['Scalars (magnitude only)', 'Vectors (magnitude + direction)'],
        rows: [
          ['Distance, speed, time, mass', 'Displacement, velocity, acceleration'],
          ['Energy, work, power, density', 'Force, weight, momentum'],
          ['Pressure, temperature, frequency', 'Electric field strength (direction of force on + charge)'],
          ['Potential difference, resistance, charge', 'Moment / torque (clockwise or anticlockwise)'],
        ],
      },
      points: [
        'Vector addition: place vectors head-to-tail; the resultant runs from the tail of the first vector to the head of the last vector.',
        'Vector subtraction (Δv = v − u): add (−u), i.e. reverse the direction of u and add head-to-tail with v.',
        'To resolve along an inclined plane of angle α: weight component parallel down the slope is mg sin α; perpendicular to the slope is mg cos α.',
      ],
      diagramIds: ['phys-vector-resolution'],
    },
  ],

  '9702-2': [
    {
      code: '2.1',
      title: 'Equations of motion',
      summary:
        'Kinematics describes motion using scalar (distance, speed) and vector (displacement, velocity, acceleration) quantities, graphical analysis, uniformly accelerated linear equations, free-fall experiments, and independent 2D projectile motion.',
      definitions: [
        {
          term: 'Displacement (s)',
          text: 'Distance travelled in a specified (particular) direction from a fixed reference point.',
          keywords: ['distance', 'specified', 'direction'],
        },
        {
          term: 'Speed & Velocity (v)',
          text: 'Speed is rate of change of distance (scalar); velocity is rate of change of displacement (vector).',
          keywords: ['rate of change of displacement', 'rate of change of distance'],
        },
        {
          term: 'Acceleration (a)',
          text: 'The rate of change of velocity (a = Δv / Δt).',
          keywords: ['rate of change of velocity'],
        },
      ],
      equations: [
        { label: 'SUVAT 1 (from definition of a)', expr: 'v = u + at', note: 'Constant acceleration only; units m s⁻¹', example: 'u = 2 m s⁻¹, a = 3 m s⁻², t = 4 s ⇒ v = 2 + 3(4) = 14 m s⁻¹' },
        { label: 'SUVAT 2 (area of trapezium on v–t graph)', expr: 's = ½(u + v)t', note: 'Average velocity × time', example: 'u = 2 m s⁻¹, v = 14 m s⁻¹, t = 4 s ⇒ s = ½(2 + 14)(4) = 32 m' },
        { label: 'SUVAT 3 (substitute v = u + at)', expr: 's = ut + ½at²', note: 'Given on Data & Formulae sheet', example: 'u = 2 m s⁻¹, a = 3 m s⁻², t = 4 s ⇒ s = 2(4) + ½(3)(16) = 32 m' },
        { label: 'SUVAT 4 (eliminate t)', expr: 'v² = u² + 2as', note: 'Given on Data & Formulae sheet', example: 'u = 2 m s⁻¹, a = 3 m s⁻², s = 32 m ⇒ v² = 4 + 192 = 196 ⇒ v = 14 m s⁻¹' },
        { label: 'Projectile components (no air resistance)', expr: 'vₓ = u cos θ (const)  |  vᵧ = u sin θ − gt', note: 'Upwards taken as positive', example: 'u = 20 m s⁻¹, θ = 30°, t = 1.0 s, g = 9.81 m s⁻² ⇒ vₓ = 17.3 m s⁻¹, vᵧ = 10 − 9.81 = 0.19 m s⁻¹' },
      ],
      points: [
        'Graphical rules: gradient of displacement–time (s–t) graph = velocity; gradient of velocity–time (v–t) graph = acceleration; area under v–t graph = displacement (area above minus area below for net displacement).',
        'Deriving SUVAT (exam standard): start from a = (v − u)/t ⇒ v = u + at, and from v–t graph area s = ½(u + v)t. Combine them to derive s = ut + ½at² and v² = u² + 2as.',
        'Determining g experimentally: drop a steel ball held by an electromagnet through a known vertical height h; switching off the magnet starts an electronic timer and stops it when the ball hits a trapdoor (or passes two light gates). Plot h against t² (since h = ½gt² ⇒ gradient = ½g, so g = 2 × gradient) or plot 2h/t against t to eliminate switch-release delay.',
        'At the highest point of a projectile trajectory, vertical velocity vᵧ = 0, but horizontal velocity vₓ = u cos θ is unchanged and acceleration is STILL g vertically downwards (9.81 m s⁻²).',
        'Assign a positive direction (+ up or + down) at the start of every calculation and keep signs consistent for u, v, a, and s.',
      ],
      diagramIds: ['phys-motion-graphs', 'phys-projectile-path'],
    },
  ],

  '9702-3': [
    {
      code: '3.1',
      title: 'Momentum and Newton’s laws of motion',
      definitions: [
        {
          term: 'Mass (m)',
          text: 'The property of an object that resists a change in its state of motion (inertia).',
          keywords: ['resists', 'change', 'motion'],
        },
        {
          term: 'Linear momentum (p)',
          text: 'The product of an object’s mass and its velocity (p = mv).',
          keywords: ['product', 'mass', 'velocity'],
        },
        {
          term: 'Force (Newton’s 2nd law)',
          text: 'The resultant force acting on an object is directly proportional to the rate of change of its momentum, and acts in the direction of the change in momentum.',
          keywords: ['resultant force', 'rate of change of momentum', 'direction'],
        },
        {
          term: 'Weight (W)',
          text: 'The gravitational force acting on a mass due to a gravitational field (W = mg).',
          keywords: ['gravitational field', 'mass', 'W = mg'],
        },
      ],
      equations: [
        { label: 'Linear momentum', expr: 'p = m v', note: 'Vector; SI unit kg m s⁻¹ (or N s)', example: 'm = 2.0 kg, v = 3.0 m s⁻¹ ⇒ p = 2.0 × 3.0 = 6.0 kg m s⁻¹' },
        { label: 'Newton’s 2nd law', expr: 'F = Δp / Δt = (mv − mu) / t', note: 'Reduces to F = ma when mass is constant', example: 'm = 2.0 kg, u = 1.0 m s⁻¹, v = 5.0 m s⁻¹, t = 2.0 s ⇒ F = (10 − 2) / 2.0 = 4.0 N' },
        { label: 'Weight', expr: 'W = m g', note: 'g = 9.81 m s⁻² near Earth’s surface', example: 'm = 2.0 kg, g = 9.81 m s⁻² ⇒ W = 2.0 × 9.81 = 19.6 N' },
      ],
      points: [
        'Newton’s 1st law: an object remains at rest or moves at constant velocity unless acted on by a resultant external force.',
        'Newton’s 3rd law: if body A exerts a force on body B, body B exerts a force on body A that is equal in magnitude, opposite in direction, and of the SAME type (acting on two different bodies).',
        'Never pair weight (gravitational pull of Earth on box) with normal contact force (electromagnetic push of floor on box) as a Newton’s 3rd law pair — they act on the same object and are different types of force.',
        'Acceleration and resultant force are ALWAYS in the exact same direction (even when an object is moving opposite to the force, i.e. decelerating).',
      ],
    },
    {
      code: '3.2',
      title: 'Non-uniform motion',
      summary:
        'When an object moves through a fluid (air or liquid), a resistive drag/viscous force opposes motion and increases as speed increases, leading to non-uniform acceleration and terminal velocity.',
      points: [
        'Qualitative drag model: no coefficients of friction or viscosity are required at AS; simply state that resistive/drag force increases as speed increases and always acts opposite to velocity.',
        'Falling from rest in air: at t = 0, speed v = 0 ⇒ drag D = 0 ⇒ resultant force = W (downwards) ⇒ initial acceleration = g (9.81 m s⁻²).',
        'As speed increases, drag D increases ⇒ resultant force (W − D) decreases ⇒ acceleration decreases (gradient of v–t graph becomes shallower).',
        'At terminal (constant) velocity vₜ: drag force equals weight (or W = D + U if upthrust U is significant) ⇒ resultant force = 0 ⇒ acceleration = 0.',
        'Opening a parachute: surface area suddenly increases ⇒ D > W instantaneously ⇒ resultant force acts UPWARDS ⇒ object decelerates until D decreases back down to equal W at a new, lower terminal velocity.',
      ],
      diagramIds: ['phys-terminal-velocity'],
    },
    {
      code: '3.3',
      title: 'Linear momentum and its conservation',
      definitions: [
        {
          term: 'Principle of conservation of momentum',
          text: 'For a closed (isolated) system with no resultant external force, the total linear momentum before an interaction equals the total linear momentum after the interaction.',
          keywords: ['closed', 'no resultant external force', 'total', 'momentum', 'before', 'after'],
        },
        {
          term: 'Elastic collision',
          text: 'A collision in which both total momentum and total kinetic energy are conserved; for a head-on elastic collision, the relative speed of approach equals the relative speed of separation.',
          keywords: ['total kinetic energy', 'conserved', 'relative speed of approach', 'relative speed of separation'],
        },
      ],
      equations: [
        { label: 'Conservation (1D / each axis in 2D)', expr: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', note: 'Assign + direction before substituting signs', example: '2 kg at +3 m s⁻¹ hits 1 kg at rest & sticks ⇒ 6 = 3v ⇒ v = 2 m s⁻¹' },
        { label: 'Elastic condition (2025–2027 wording)', expr: 'u₁ − u₂ = v₂ − v₁', note: 'Relative speed of approach = relative speed of separation', example: 'u₁ = 5 m s⁻¹, u₂ = 1 m s⁻¹, v₁ = 2 m s⁻¹ ⇒ v₂ − 2 = 4 ⇒ v₂ = 6 m s⁻¹' },
        { label: 'Kinetic energy check', expr: '½m₁u₁² + ½m₂u₂² = ½m₁v₁² + ½m₂v₂²', note: 'True ONLY if perfectly elastic', example: 'Two 1 kg trolleys: u₁ = 4, u₂ = 0 → v₁ = 0, v₂ = 4 ⇒ 8 J + 0 = 0 + 8 J' },
      ],
      points: [
        'Momentum is ALWAYS conserved in any isolated interaction (elastic, inelastic, or explosive), even when kinetic energy is converted to thermal energy or sound.',
        'In an inelastic collision, total momentum is conserved but total kinetic energy decreases (some K.E. is transferred to internal/thermal energy, sound, or deformation).',
        'In a 2D collision, resolve momentum independently along two perpendicular axes (Σpₓ before = Σpₓ after AND Σpᵧ before = Σpᵧ after).',
        'Rebound trap: for a ball of mass m hitting a wall at +u and rebounding at −v, magnitude of change in momentum is |m(−v) − mu| = m(v + u), NOT m(v − u).',
      ],
    },
  ],

  '9702-4': [
    {
      code: '4.1',
      title: 'Turning effects of forces',
      definitions: [
        {
          term: 'Centre of gravity',
          text: 'The single point through which the entire weight of an object may be considered to act.',
          keywords: ['single point', 'entire weight', 'act'],
        },
        {
          term: 'Moment of a force',
          text: 'The product of the force and the perpendicular distance from the pivot to the line of action of the force.',
          keywords: ['force', 'perpendicular distance', 'pivot', 'line of action'],
        },
        {
          term: 'Couple',
          text: 'A pair of forces that are equal in magnitude, opposite in direction, and act along different parallel lines to produce rotation only (zero resultant force).',
          keywords: ['pair of forces', 'equal in magnitude', 'opposite in direction', 'rotation only'],
        },
        {
          term: 'Torque of a couple',
          text: 'The product of one of the forces and the perpendicular distance between the lines of action of the two forces.',
          keywords: ['one of the forces', 'perpendicular distance', 'between'],
        },
      ],
      equations: [
        { label: 'Moment of a force', expr: 'M = F × d⊥', note: 'SI unit N m (state clockwise / anticlockwise)', example: 'F = 20 N at d⊥ = 0.50 m from pivot ⇒ M = 20 × 0.50 = 10 N m' },
        { label: 'Torque of a couple', expr: 'τ = F × d⊥', note: 'Never 2F × d⊥; independent of pivot choice', example: 'Two opposite 15 N forces, d⊥ = 0.40 m apart ⇒ τ = 15 × 0.40 = 6.0 N m' },
      ],
      points: [
        'For a force inclined at angle θ to a rod of length L, the moment about the pivot is F L sin θ (perpendicular component F sin θ × distance L).',
        'A uniform object has its centre of gravity at its geometric centre.',
        'A couple produces pure rotational acceleration with zero translational acceleration (resultant force = 0).',
      ],
      diagramIds: ['phys-moments-equilibrium'],
    },
    {
      code: '4.2',
      title: 'Equilibrium of forces',
      definitions: [
        {
          term: 'Principle of moments',
          text: 'For an object in rotational equilibrium, the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about the same point.',
          keywords: ['sum of the clockwise moments', 'anticlockwise moments', 'same point'],
        },
      ],
      points: [
        'Complete conditions for static equilibrium (2 required): (1) NO resultant force in any direction (ΣFₓ = 0 and ΣFᵧ = 0); AND (2) NO resultant torque/moment about any axis.',
        'Choose your pivot wisely — pick the point where an unknown force acts so that unknown force has zero moment and drops out of the equation.',
        'Closed vector triangle rule: when three coplanar forces are in equilibrium, drawn head-to-tail they form a CLOSED triangle with zero gap (and their lines of action are concurrent if there is no resultant torque).',
      ],
    },
    {
      code: '4.3',
      title: 'Density and pressure',
      definitions: [
        {
          term: 'Density (ρ)',
          text: 'Mass per unit volume (ρ = m / V).',
          keywords: ['mass', 'unit volume'],
        },
        {
          term: 'Pressure (p)',
          text: 'Force acting normally (perpendicularly) per unit cross-sectional area (p = F / A).',
          keywords: ['normal', 'force', 'unit', 'area'],
        },
        {
          term: 'Upthrust (Archimedes’ principle)',
          text: 'The upward force exerted by a fluid on an immersed object, equal to the weight of the fluid displaced, arising from the difference in hydrostatic pressure between the bottom and top surfaces.',
          keywords: ['difference in hydrostatic pressure', 'weight of the fluid displaced'],
        },
      ],
      equations: [
        { label: 'Density & pressure', expr: 'ρ = m / V  |  p = F / A', note: 'Units: kg m⁻³ and Pa (N m⁻²)', example: 'm = 5.0 kg, V = 0.0020 m³ ⇒ ρ = 2500 kg m⁻³; F = 200 N, A = 0.040 m² ⇒ p = 5000 Pa' },
        { label: 'Hydrostatic pressure difference', expr: 'Δp = ρ g Δh', note: 'Given on sheet; Δh is vertical depth', example: 'ρ = 1000 kg m⁻³, g = 9.81 m s⁻², Δh = 2.0 m ⇒ Δp = 19 620 Pa ≈ 19.6 kPa' },
        { label: 'Upthrust', expr: 'F = ρ g V', note: 'ρ = fluid density; V = submerged volume', example: 'ρ = 1000 kg m⁻³, g = 9.81 m s⁻², V = 0.010 m³ ⇒ F = 98.1 N' },
      ],
      points: [
        'Derivation of Δp = ρgΔh: column of fluid height Δh and cross-sectional area A has volume V = AΔh, mass m = ρAΔh, weight W = ρAΔhg, so pressure Δp = W/A = ρgΔh.',
        'Derivation of upthrust F = ρgV: for a cylinder height h and area A submerged in fluid density ρ, pressure at bottom exceeds top by Δp = ρgh, so upward net force = Δp × A = ρghA = ρgV (weight of displaced fluid).',
        'Total pressure at depth h beneath an open fluid surface is p_total = p_atm + ρgh (do not forget atmospheric pressure when asked for total pressure!).',
        'A floating object in equilibrium has upthrust = weight of object (using the submerged volume V_sub, not total volume, in F = ρ_fluid g V_sub).',
      ],
      diagramIds: ['phys-hydrostatic-upthrust'],
    },
  ],

  '9702-5': [
    {
      code: '5.1',
      title: 'Energy conservation',
      definitions: [
        {
          term: 'Work done (W)',
          text: 'The product of the force and the displacement in the direction of the force (W = Fs cos θ).',
          keywords: ['force', 'displacement', 'direction of the force'],
        },
        {
          term: 'Principle of conservation of energy',
          text: 'Energy cannot be created or destroyed; it can only be transferred from one form to another or transformed from one store to another — total energy of an isolated system remains constant.',
          keywords: ['cannot be created or destroyed', 'total energy', 'constant'],
        },
        {
          term: 'Efficiency (η)',
          text: 'The ratio of useful energy (or power) output from a system to the total energy (or power) input.',
          keywords: ['useful energy', 'output', 'total energy', 'input'],
        },
        {
          term: 'Power (P)',
          text: 'Work done (or energy transferred) per unit time (P = W / t).',
          keywords: ['work done', 'unit time'],
        },
      ],
      equations: [
        { label: 'Work done', expr: 'W = F s cos θ', note: 'SI unit J (N m = kg m² s⁻²)', example: 'F = 20 N, s = 5.0 m, θ = 60° ⇒ W = 20 × 5.0 × 0.5 = 50 J' },
        { label: 'Efficiency', expr: 'η = E_useful / E_total = P_useful / P_total', note: 'Dimensionless ratio (×100% if asked for %)', example: 'E_{useful} = 150 J, E_{total} = 200 J ⇒ η = 150 / 200 = 0.75 (75%)' },
        { label: 'Power', expr: 'P = W / t  |  P = F v', note: 'Derived: P = Fs/t = F(s/t) = Fv', example: 'W = 600 J in t = 3.0 s ⇒ P = 200 W; F = 50 N at v = 4.0 m s⁻¹ ⇒ P = 200 W' },
      ],
      points: [
        'Derivation of P = Fv: P = W/t = (F × s)/t = F × (s/t) = Fv (for constant driving force F acting in the direction of velocity v).',
        'No work is done by a force perpendicular to displacement (θ = 90°, cos 90° = 0), e.g. normal reaction on a flat surface.',
        'At constant speed on a slope or road, driving force F balances the sum of resistive forces + mg sin α; then P = Fv gives the useful mechanical output power.',
      ],
    },
    {
      code: '5.2',
      title: 'Gravitational potential energy and kinetic energy',
      equations: [
        { label: 'Change in G.P.E. (uniform field)', expr: 'ΔEₚ = m g Δh', note: 'Derived from W = Fs with F = mg, s = Δh', example: 'm = 2.0 kg, g = 9.81 m s⁻², Δh = 5.0 m ⇒ ΔEₚ = 2.0 × 9.81 × 5.0 = 98.1 J' },
        { label: 'Kinetic energy', expr: 'Eₖ = ½ m v²', note: 'SI unit J (kg m² s⁻²)', example: 'm = 2.0 kg, v = 6.0 m s⁻¹ ⇒ Eₖ = ½ × 2.0 × 36 = 36 J' },
      ],
      points: [
        'Derivation of ΔEₚ = mgΔh: to lift a mass m vertically at constant speed requires upward force F = mg over displacement Δh, so W = Fs = mgΔh = ΔEₚ.',
        'Derivation of Eₖ = ½mv²: from rest (u = 0), v² = u² + 2as ⇒ as = ½v². Substitute into W = Fs = mas = m(½v²) = ½mv².',
        'Energy balance with friction/drag: loss in Eₚ = gain in Eₖ + work done against resistive forces (mgΔh = ½mv² + F_drag × d).',
      ],
    },
  ],

  '9702-6': [
    {
      code: '6.1',
      title: 'Stress and strain',
      definitions: [
        {
          term: 'Hooke’s law',
          text: 'The extension (or compression) of a spring or wire is directly proportional to the applied force (load), provided the limit of proportionality is not exceeded.',
          keywords: ['extension', 'directly proportional', 'applied force', 'limit of proportionality'],
        },
        {
          term: 'Limit of proportionality',
          text: 'The point beyond which extension is no longer directly proportional to the applied force (Hooke’s law is no longer obeyed).',
          keywords: ['no longer directly proportional', 'Hooke’s law'],
        },
        {
          term: 'Tensile stress (σ)',
          text: 'The tensile force acting normally per unit cross-sectional area (σ = F / A).',
          keywords: ['force', 'unit cross-sectional area'],
        },
        {
          term: 'Tensile strain (ε)',
          text: 'The ratio of extension to original length (ε = x / L); dimensionless (no units).',
          keywords: ['extension', 'original length'],
        },
        {
          term: 'Young modulus (E)',
          text: 'The ratio of tensile stress to tensile strain within the limit of proportionality (E = σ / ε = FL / Ax).',
          keywords: ['ratio', 'stress', 'strain', 'limit of proportionality'],
        },
      ],
      equations: [
        { label: 'Spring constant (Hooke’s law)', expr: 'k = F / x', note: 'SI unit N m⁻¹ (linear region only)', example: 'F = 12 N, x = 0.040 m ⇒ k = 12 / 0.040 = 300 N m⁻¹' },
        { label: 'Stress & strain', expr: 'σ = F / A  |  ε = x / L', note: 'σ in Pa; ε has NO units', example: 'F = 100 N, A = 1.0 × 10⁻⁶ m² ⇒ σ = 1.0 × 10⁸ Pa; x = 2.0 mm, L = 2.0 m ⇒ ε = 1.0 × 10⁻³' },
        { label: 'Young modulus', expr: 'E = σ / ε = (F L) / (A x)', note: 'SI unit Pa (N m⁻²)', example: 'σ = 1.0 × 10⁸ Pa, ε = 1.0 × 10⁻³ ⇒ E = 1.0 × 10¹¹ Pa (100 GPa)' },
      ],
      points: [
        'Springs in parallel: k_total = k₁ + k₂ (stiffer). Springs in series: 1/k_total = 1/k₁ + 1/k₂ (more stretchy).',
        'Experiment to measure Young modulus E of a metal wire: clamp a long, thin wire horizontally (or hang vertically) with a reference marker and vernier scale (long & thin gives larger, more precisely measurable extension x). Measure diameter d with a micrometer screw gauge at SEVERAL positions in perpendicular directions and average (A = πd²/4). Measure original length L with a metre rule. Load incrementally, record x (check wire returns to original length to stay elastic). Plot F against x: gradient = EA/L ⇒ E = (gradient × L) / A (or plot σ vs ε: gradient = E).',
        'Safety & Paper 3 tip: wear safety goggles in case the wire snaps under tension; zero error check on micrometer before reading.',
      ],
      diagramIds: ['phys-stress-strain-fx'],
    },
    {
      code: '6.2',
      title: 'Elastic and plastic behaviour',
      definitions: [
        {
          term: 'Elastic deformation',
          text: 'Deformation where the material returns to its original shape and size when the deforming load is removed.',
          keywords: ['returns to its original shape', 'load is removed'],
        },
        {
          term: 'Plastic deformation',
          text: 'Deformation where the material does NOT return to its original shape and size when the load is removed (permanent extension remains).',
          keywords: ['does NOT return', 'permanent'],
        },
        {
          term: 'Elastic limit',
          text: 'The maximum force (or extension) beyond which the material undergoes permanent plastic deformation when the load is removed.',
          keywords: ['beyond which', 'permanent', 'plastic deformation'],
        },
      ],
      equations: [
        { label: 'Elastic potential energy (linear region)', expr: 'Eₚ = ½ F x = ½ k x²', note: 'Area under F–x triangle (limit of proportionality)', example: 'k = 300 N m⁻¹, x = 0.040 m (F = 12 N) ⇒ Eₚ = ½ × 12 × 0.040 = 0.24 J' },
        { label: 'Energy per unit volume (stress–strain)', expr: 'Eₚ / V = ½ σ ε', note: 'Area under stress–strain graph', example: 'σ = 1.0 × 10⁸ Pa, ε = 1.0 × 10⁻³ ⇒ Eₚ / V = 5.0 × 10⁴ J m⁻³' },
      ],
      points: [
        'The area under ANY force–extension (F–x) graph represents the work done stretching the material (even beyond the limit of proportionality).',
        'Limit of proportionality vs elastic limit: Hooke’s law ends at the limit of proportionality; permanent set starts at the elastic limit (the elastic limit is slightly beyond or equal to the limit of proportionality).',
        'Loading–unloading hysteresis loop (e.g. rubber): the area between the loading and unloading curves equals the thermal energy dissipated inside the material during one cycle.',
        'For a non-linear or plastic unloading curve, the unloading line is parallel to the initial linear loading slope; the permanent extension is read where the unloading line hits the x-axis.',
      ],
    },
  ],
};
