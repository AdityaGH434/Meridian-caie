import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level (A2) Physics (9702) 2025–2027 Syllabus (Version 2)
 * Topics 12–18: Motion in a circle, Gravitational fields, Temperature,
 * Ideal gases, Thermodynamics, Oscillations, and Electric fields.
 * Strictly A2 Level only — zero AS topics (1–11) overwritten or mixed in.
 */
export const PHYSICS_9702_A2_NOTES_FIELDS_THERMAL: Record<string, SyllabusSubtopicNote[]> = {
  '9702-12': [
    {
      code: '12.1',
      title: 'Kinematics of uniform circular motion',
      summary:
        'Uniform circular motion occurs at constant speed along a circular path of radius r. Because velocity direction changes continuously, angular displacement is measured in radians and angular speed ω is constant.',
      definitions: [
        {
          term: 'Radian (rad)',
          text: 'The angle subtended at the centre of a circle by an arc of length equal to the radius of the circle.',
          keywords: ['angle subtended', 'centre of a circle', 'arc of length', 'equal to the radius'],
        },
        {
          term: 'Angular speed (ω)',
          text: 'The angle swept out by the radius per unit time (rate of change of angular displacement).',
          keywords: ['angle swept out', 'per unit time', 'rate of change of angular displacement'],
        },
      ],
      equations: [
        { label: 'Angular displacement', expr: 'θ = s / r', note: 'θ in rad (dimensionless); 2π rad = 360°', example: 's = 0.60 m, r = 0.30 m ⇒ θ = 0.60 / 0.30 = 2.0 rad' },
        { label: 'Angular speed', expr: 'ω = Δθ / Δt = 2π / T = 2πf', note: 'Unit: rad s⁻¹', example: 'T = 0.50 s (f = 2.0 Hz) ⇒ ω = 2π / 0.50 = 4π ≈ 12.6 rad s⁻¹' },
        { label: 'Linear (tangential) speed', expr: 'v = rω', note: 'v in m s⁻¹, r in m', example: 'r = 0.30 m, ω = 10 rad s⁻¹ ⇒ v = 0.30 × 10 = 3.0 m s⁻¹' },
      ],
      points: [
        'Conversion: multiply degrees by π/180 to get radians; divide radians by π/180 (multiply by 180/π) to get degrees.',
        'At every point on the circle, linear velocity v is tangent to the path, so its magnitude stays constant while its direction changes continuously.',
        'In Paper 4 and Paper 5 calculations using sin ωt or cos ωt, switch your calculator to RADIANS mode.',
      ],
      diagramIds: ['phys-a2-circular-motion'],
    },
    {
      code: '12.2',
      title: 'Centripetal acceleration',
      summary:
        'A resultant force of constant magnitude always acting perpendicular to velocity changes the direction of velocity (not its speed), producing centripetal acceleration directed towards the centre of the circle.',
      definitions: [
        {
          term: 'Centripetal acceleration',
          text: 'The acceleration of an object moving in a circle at constant speed, directed towards the centre of the circle and perpendicular to the velocity.',
          keywords: ['towards the centre', 'perpendicular to the velocity', 'constant speed'],
        },
      ],
      equations: [
        { label: 'Centripetal acceleration', expr: 'a = v² / r = rω²', note: 'Unit: m s⁻²; directed to centre', example: 'v = 6.0 m s⁻¹, r = 3.0 m (ω = 2.0 rad s⁻¹) ⇒ a = 36 / 3.0 = 12 m s⁻²' },
        { label: 'Centripetal force (resultant)', expr: 'F = mv² / r = mrω²', note: 'Unit: N; NOT a separate new force', example: 'm = 2.0 kg, v = 6.0 m s⁻¹, r = 3.0 m ⇒ F = 2.0 × 12 = 24 N' },
      ],
      points: [
        'Centripetal force is NOT an extra force to add on a free-body diagram—it IS the resultant force directed towards the centre (provided by tension, friction, normal reaction, gravitational or magnetic force).',
        'Because F is always perpendicular to velocity v, the centripetal force does ZERO work on the object (W = Fs cos 90° = 0), so kinetic energy remains constant.',
        'Vertical circle trap: at the top, mg + T = mv²/r (minimum speed to stay taut when T = 0 gives v = √(gr)); at the bottom, T − mg = mv²/r (maximum tension).',
        'Conical pendulum / banked track: resolve tension or normal reaction horizontally for the centripetal force (R sin θ = mv²/r) and vertically to balance weight (R cos θ = mg), giving tan θ = v²/(rg).',
      ],
    },
  ],

  '9702-13': [
    {
      code: '13.1',
      title: 'Gravitational field',
      summary:
        'A gravitational field is a region of space where a mass experiences a gravitational force. Field lines point in the direction of the force on a small test mass and their spacing indicates field strength.',
      definitions: [
        {
          term: 'Gravitational field strength (g)',
          text: 'The gravitational force per unit mass acting on a small test mass placed at that point in the field.',
          keywords: ['force per unit mass', 'small test mass', 'gravitational'],
        },
      ],
      equations: [
        { label: 'Field strength definition', expr: 'g = F / m', note: 'Unit: N kg⁻¹ (= m s⁻²); vector quantity', example: 'F = 49 N on m = 5.0 kg ⇒ g = 49 / 5.0 = 9.8 N kg⁻¹' },
      ],
      points: [
        'Gravitational forces are always attractive, so field lines around an isolated spherical mass are radial and always point INWARDS towards the centre.',
        'Uniform field (near Earth’s surface): field lines are parallel, equally spaced, and directed vertically downwards.',
      ],
      diagramIds: ['phys-a2-grav-field-potential'],
    },
    {
      code: '13.2',
      title: 'Gravitational force between point masses',
      summary:
        'Outside a uniform sphere, all of its mass may be treated as a point mass located at its centre. Circular orbits occur when gravitational attraction supplies the exact centripetal force required.',
      definitions: [
        {
          term: "Newton's law of gravitation",
          text: 'The gravitational force of attraction between two point masses is directly proportional to the product of their masses and inversely proportional to the square of the separation of their centres.',
          keywords: ['point masses', 'product of their masses', 'inversely proportional', 'square of the separation'],
        },
        {
          term: 'Geostationary orbit',
          text: 'An equatorial orbit directly above the Equator in which a satellite has an orbital period of 24 hours and moves from west to east, so it remains above the same fixed point on the Earth’s surface.',
          keywords: ['Equator', '24 hours', 'west to east', 'same fixed point'],
        },
      ],
      equations: [
        { label: "Newton's law of gravitation", expr: 'F = G m₁m₂ / r²', note: 'G = 6.67 × 10⁻¹¹ N m² kg⁻²', example: 'm₁ = m₂ = 1.0 kg, r = 1.0 m ⇒ F = 6.67 × 10⁻¹¹ N' },
        { label: 'Circular orbit speed', expr: 'v = √(GM / r)', note: 'Equate GMm/r² = mv²/r', example: 'GM = 4.0 × 10¹⁴ N m² kg⁻¹, r = 1.0 × 10⁷ m ⇒ v = √(4.0 × 10⁷) ≈ 6.32 × 10³ m s⁻¹' },
        { label: 'Kepler’s third law (derived)', expr: 'T² = (4π² / GM) r³', note: 'Equate GMm/r² = mr(2π/T)²; T² ∝ r³', example: 'Earth M = 5.97 × 10²⁴ kg, r = 4.22 × 10⁷ m ⇒ T ≈ 8.62 × 10⁴ s (≈ 24 h)' },
      ],
      points: [
        'Always measure r from the CENTRE of one uniform sphere to the CENTRE of the other (r = R_planet + altitude h), NEVER from the surface.',
        'State all three conditions for a geostationary satellite: (1) period T = 24 h (86 400 s), (2) orbits directly above the Equator, (3) moves from west to east (same direction as Earth’s rotation).',
        'A satellite orbiting at a height above the poles cannot be geostationary because it does not stay above a fixed point on the rotating surface.',
      ],
    },
    {
      code: '13.3',
      title: 'Gravitational field of a point mass',
      summary:
        'Combining g = F/m with F = GMm/r² gives the inverse-square gravitational field strength of a point mass (or uniform sphere for r ≥ R).',
      equations: [
        { label: 'Point mass field strength', expr: 'g = GM / r²', note: 'Derivation: g = F/m = (GMm/r²)/m = GM/r²', example: 'Earth M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m ⇒ g ≈ 9.81 N kg⁻¹' },
      ],
      points: [
        'Why g is approximately constant near Earth’s surface: for small height changes Δh ≪ R_Earth (≈ 6400 km), r = R + Δh is almost constant, so g = GM/r² changes negligibly (≈ 9.81 N kg⁻¹).',
        'Doubling the distance r from the centre reduces g to ¼ of its value (inverse-square law).',
        'At the centre of two masses M₁ and M₂, the resultant field is zero where GM₁/x² = GM₂/(d − x)² (closer to the smaller mass).',
      ],
    },
    {
      code: '13.4',
      title: 'Gravitational potential',
      summary:
        'Gravitational potential φ is a scalar quantity defined as zero at infinity. Because gravitational forces are attractive, φ and gravitational potential energy E_P are always negative at finite distances.',
      definitions: [
        {
          term: 'Gravitational potential (φ)',
          text: 'The work done per unit mass in bringing a small test mass from infinity to that point in the gravitational field.',
          keywords: ['work done per unit mass', 'small test mass', 'from infinity to that point'],
        },
      ],
      equations: [
        { label: 'Point mass potential', expr: 'φ = −GM / r', note: 'Unit: J kg⁻¹; scalar (always ≤ 0)', example: 'GM = 4.0 × 10¹⁴ N m² kg⁻¹, r = 1.0 × 10⁷ m ⇒ φ = −4.0 × 10⁷ J kg⁻¹' },
        { label: 'Gravitational potential energy', expr: 'E_P = mφ = −GMm / r', note: 'Unit: J; change ΔE_P = mΔφ', example: 'm = 500 kg at φ = −4.0 × 10⁷ J kg⁻¹ ⇒ E_P = −2.0 × 10¹⁰ J' },
        { label: 'Potential gradient link', expr: 'g = −Δφ / Δr', note: 'Magnitude of g = gradient of φ–r graph', example: 'Δφ = +98.1 J kg⁻¹ over Δr = +10 m ⇒ g = −9.81 N kg⁻¹' },
      ],
      points: [
        'Do NOT omit the minus sign in φ = −GM/r or E_P = −GMm/r! As r increases towards ∞, φ becomes less negative (increases towards 0).',
        'Why is φ negative? Because gravitational force is attractive: work must be done ON a mass to move it out to infinity (where φ = 0), so the field does positive work when bringing a mass IN from infinity.',
        'Mark-scheme trap: near Earth’s surface, ΔE_P = mgΔh applies only for Δh ≪ R; for rockets/satellites across large distances, ALWAYS use ΔE_P = GMm(1/r₁ − 1/r₂).',
        'Escape speed / orbit energy: total mechanical energy E_tot = E_K + E_P = −GMm/(2r) for a circular orbit.',
      ],
    },
  ],

  '9702-14': [
    {
      code: '14.1',
      title: 'Thermal equilibrium',
      summary:
        'Thermal energy always flows spontaneously from a region of higher temperature to a region of lower temperature until both regions reach the same temperature and zero net heat transfer occurs.',
      definitions: [
        {
          term: 'Thermal equilibrium',
          text: 'Two or more regions or objects in thermal contact that are at the same temperature, so there is no net transfer of thermal energy between them.',
          keywords: ['same temperature', 'no net transfer of thermal energy', 'thermal contact'],
        },
      ],
      points: [
        'Do NOT say "no thermal energy transfers" in thermal equilibrium—always state "no NET transfer of thermal energy" (energy exchanges equally in both directions).',
        'Temperature—not internal energy—determines the direction of spontaneous thermal energy transfer.',
      ],
    },
    {
      code: '14.2',
      title: 'Temperature scales',
      summary:
        'Practical thermometers use a physical property that varies with temperature. The thermodynamic (kelvin) scale is absolute and independent of the properties of any particular substance.',
      definitions: [
        {
          term: 'Absolute zero (0 K)',
          text: 'The lowest possible temperature on the thermodynamic scale, at which the atoms or molecules of a substance have minimum internal energy (zero translational kinetic energy).',
          keywords: ['lowest possible temperature', 'minimum internal energy', 'thermodynamic scale'],
        },
      ],
      equations: [
        { label: 'Kelvin–Celsius conversion', expr: 'T / K = θ / °C + 273.15', note: 'Use 273.15 exactly (do not round to 273)', example: 'θ = 25.0 °C ⇒ T = 25.0 + 273.15 = 298.15 K' },
        { label: 'Temperature interval', expr: 'ΔT / K = Δθ / °C', note: 'A change of 1 K equals a change of 1 °C', example: '20 °C to 70 °C ⇒ Δθ = 50 °C = 50 K' },
      ],
      table: {
        caption: 'Thermometric properties listed in syllabus section 14.2',
        headers: ['Physical property', 'Example thermometer'],
        rows: [
          ['Density of a liquid (volume expansion)', 'Liquid-in-glass thermometer'],
          ['Volume of a gas at constant pressure', 'Constant-pressure gas thermometer'],
          ['Electrical resistance of a metal', 'Platinum resistance thermometer'],
          ['Electromotive force (e.m.f.) of a junction', 'Thermocouple'],
        ],
      },
      points: [
        'Examiner trap: at absolute zero, molecules do NOT have "zero total energy" in general—state they have MINIMUM internal energy (or zero random kinetic energy for an ideal gas).',
        'Empirical scales (°C) depend on the specific substance’s property changing linearly, whereas the thermodynamic (kelvin) scale is independent of any substance.',
        'Use the exact conversion T/K = θ/°C + 273.15 from the syllabus; check whether a question asks for T (K) or ΔT (never add 273.15 to a temperature difference Δθ!).',
      ],
    },
    {
      code: '14.3',
      title: 'Specific heat capacity and specific latent heat',
      summary:
        'Thermal energy transfer either changes temperature (specific heat capacity, c) or changes state at constant temperature (specific latent heat, L).',
      definitions: [
        {
          term: 'Specific heat capacity (c)',
          text: 'The thermal energy required per unit mass to raise the temperature of a substance by one unit of temperature (1 K or 1 °C) without a change of state.',
          keywords: ['thermal energy', 'per unit mass', '1 K', 'one unit of temperature', 'without a change of state'],
        },
        {
          term: 'Specific latent heat (L)',
          text: 'The thermal energy required per unit mass to change the state of a substance between solid and liquid (fusion) or liquid and gas (vaporisation) at constant temperature.',
          keywords: ['thermal energy', 'per unit mass', 'change the state', 'constant temperature'],
        },
      ],
      equations: [
        { label: 'Heating without state change', expr: 'Q = mcΔθ', note: 'c in J kg⁻¹ K⁻¹', example: 'm = 2.0 kg, c = 4200 J kg⁻¹ K⁻¹, Δθ = 10 K ⇒ Q = 84 000 J (84 kJ)' },
        { label: 'Phase change at constant T', expr: 'Q = mL', note: 'L in J kg⁻¹ (L_f fusion; L_v vaporisation)', example: 'm = 0.50 kg ice, L = 3.34 × 10⁵ J kg⁻¹ ⇒ Q = 1.67 × 10⁵ J' },
        { label: 'Continuous flow heater', expr: 'P = (m / t) cΔθ + H_loss', note: 'Repeat at two power/flow rates to eliminate heat loss H_loss', example: 'm/t = 0.010 kg s⁻¹, c = 4200, Δθ = 10 K, H_loss = 20 W ⇒ P = 420 + 20 = 440 W' },
      ],
      points: [
        'Always distinguish specific latent heat of FUSION (solid ↔ liquid) from VAPORISATION (liquid ↔ gas).',
        'Why is L_v much larger than L_f for the same substance? Boiling completely separates molecules (breaks almost all intermolecular bonds → large increase in potential energy) AND does work pushing back the surrounding atmosphere (W = pΔV) because gas volume expands massively; melting only weakens bonds slightly with minimal volume change.',
        'During melting or boiling at constant temperature, average molecular KE stays constant while intermolecular PE increases.',
      ],
    },
  ],

  '9702-15': [
    {
      code: '15.1',
      title: 'The mole',
      summary:
        'Amount of substance is the sixth SI base quantity (unit: mol), connecting macroscopic mass to the microscopic count of particles via Avogadro’s constant.',
      definitions: [
        {
          term: 'One mole (mol)',
          text: 'The amount of substance containing a number of elementary particles (atoms, molecules or ions) equal to the Avogadro constant N_A (6.02 × 10²³ mol⁻¹).',
          keywords: ['amount of substance', 'Avogadro constant', '6.02 × 10²³'],
        },
      ],
      equations: [
        { label: 'Number of particles', expr: 'N = n N_A', note: 'N_A = 6.02 × 10²³ mol⁻¹', example: 'n = 2.0 mol ⇒ N = 2.0 × 6.02 × 10²³ = 1.20 × 10²⁴' },
        { label: 'Number of moles', expr: 'n = m / M_r', note: 'Match units of mass m and molar mass M (e.g. both g or both kg)', example: 'm = 64 g O₂, M_r = 32 g mol⁻¹ ⇒ n = 64 / 32 = 2.0 mol' },
      ],
      points: [
        'Be careful with molar mass in SI physics: molar mass M of oxygen O₂ is 32 g mol⁻¹ = 0.032 kg mol⁻¹ (NOT 32 kg mol⁻¹).',
        'Mass of one molecule: m = M / N_A (in kg when M is in kg mol⁻¹).',
      ],
    },
    {
      code: '15.2',
      title: 'Equation of state',
      summary:
        'An ideal gas strictly obeys pV ∝ T across all pressures, volumes and thermodynamic temperatures T (in kelvin).',
      definitions: [
        {
          term: 'Ideal gas',
          text: 'A gas that obeys the equation pV = nRT (or pV ∝ T) at all values of pressure p, volume V and thermodynamic temperature T.',
          keywords: ['pV = nRT', 'all values', 'thermodynamic temperature'],
        },
      ],
      equations: [
        { label: 'Molar form', expr: 'pV = nRT', note: 'R = 8.31 J K⁻¹ mol⁻¹; T strictly in kelvin', example: 'n = 1.0 mol, T = 300 K, V = 0.025 m³ ⇒ p = (1.0 × 8.31 × 300) / 0.025 = 9.97 × 10⁴ Pa' },
        { label: 'Molecular form', expr: 'pV = NkT', note: 'k = R / N_A = 1.38 × 10⁻²³ J K⁻¹', example: 'N = 6.02 × 10²³, T = 300 K, V = 0.025 m³ ⇒ p = 9.97 × 10⁴ Pa' },
        { label: 'Constant amount ratio', expr: 'p₁V₁ / T₁ = p₂V₂ / T₂', note: 'Useful when n is fixed', example: 'p₁ = 100 kPa, V₁ = 2.0 L, T₁ = 300 K → V₂ = 1.0 L, T₂ = 300 K ⇒ p₂ = 200 kPa' },
      ],
      points: [
        'Always convert temperature from °C to K (T = θ + 273.15) BEFORE substituting into pV = nRT or pV = NkT.',
        'Watch volume units: 1 dm³ = 1 L = 10⁻³ m³; 1 cm³ = 10⁻⁶ m³.',
        'Real gases behave most like ideal gases at LOW pressure and HIGH temperature (molecules far apart, negligible volume and intermolecular forces).',
      ],
      diagramIds: ['phys-a2-ideal-gas-pressure'],
    },
    {
      code: '15.3',
      title: 'Kinetic theory of gases',
      summary:
        'Kinetic theory links macroscopic gas pressure to the random elastic collisions of molecules with the container walls and deduces that mean translational kinetic energy depends only on thermodynamic temperature T.',
      definitions: [
        {
          term: 'Root-mean-square speed (c_r.m.s.)',
          text: 'The square root of the mean (average) of the squares of the speeds of all the molecules in a gas: c_r.m.s. = √<c²>.',
          keywords: ['square root', 'mean', 'squares of the speeds'],
        },
      ],
      equations: [
        { label: 'Kinetic theory pressure', expr: 'pV = ⅓ Nm<c²>   or   p = ⅓ ρ<c²>', note: 'ρ = Nm/V is gas density (kg m⁻³)', example: 'ρ = 1.2 kg m⁻³, <c²> = 2.5 × 10⁵ m² s⁻² ⇒ p = ⅓ × 1.2 × 2.5 × 10⁵ = 1.0 × 10⁵ Pa' },
        { label: 'r.m.s. speed', expr: 'c_r.m.s. = √<c²>', note: 'Unit: m s⁻¹ (NOT the mean speed <c>)', example: 'speeds 3, 4, 5 m s⁻¹ ⇒ <c²> = (9 + 16 + 25)/3 = 50/3 ⇒ c_r.m.s. ≈ 4.08 m s⁻¹' },
        { label: 'Mean translational KE (2025–2027)', expr: 'E_K = ½m<c²> = ³⁄₂ kT', note: 'Derived by equating ⅓ Nm<c²> = NkT', example: 'T = 300 K ⇒ E_K = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J' },
      ],
      table: {
        caption: 'Basic assumptions of the kinetic theory of an ideal gas',
        headers: ['Assumption', 'Why it matters in derivations'],
        rows: [
          ['Large number of identical molecules in rapid random motion', 'Allows statistical averages (<c_x²> = <c_y²> = <c_z²> = ⅓<c²>)'],
          ['Volume of molecules is negligible compared to volume of container', 'Gas occupies full volume V'],
          ['Zero intermolecular forces except during collisions', 'No molecular potential energy → U = total random KE only'],
          ['Collisions with walls and each other are perfectly elastic', 'Kinetic energy & speed magnitude conserved (Δp = −2mc_x)'],
          ['Duration of collision is negligible compared to time between collisions', 'Molecules move freely almost all the time'],
        ],
      },
      points: [
        '1D → 3D pressure derivation (Paper 4 favourite): (1) Change in momentum per wall collision Δp = −2mc_x; (2) time between collisions on same face Δt = 2L/c_x; (3) average force F = |Δp|/Δt = mc_x²/L; (4) pressure p = F/L² = mc_x²/L³; (5) for N molecules, pV = Nm<c_x²>; (6) random motion gives <c_x²> = <c_y²> = <c_z²> = ⅓<c²> → pV = ⅓ Nm<c²>.',
        'Equating ⅓ Nm<c²> = NkT yields m<c²> = 3kT, so the average translational KE of one molecule is ½m<c²> = ³⁄₂ kT (independent of molecular mass!).',
        'For an ideal gas, internal energy U equals total random translational KE (= ³⁄₂ NkT = ³⁄₂ nRT) because intermolecular potential energy is zero.',
      ],
    },
  ],

  '9702-16': [
    {
      code: '16.1',
      title: 'Internal energy',
      summary:
        'Internal energy U is a state function equal to the sum of the random distribution of kinetic and potential energies of all molecules within a system.',
      definitions: [
        {
          term: 'Internal energy (U)',
          text: 'The sum of a random distribution of kinetic and potential energies associated with the molecules of a system.',
          keywords: ['sum', 'random distribution', 'kinetic and potential energies', 'molecules'],
        },
      ],
      points: [
        'ALWAYS include the word "RANDOM" (and "molecules/atoms") in the mark-scheme definition of internal energy—bulk motion of the container does NOT increase U.',
        'For an ideal gas, there are no intermolecular forces, so potential energy = 0 and U depends ONLY on temperature (if T rises, U rises).',
        'For a real substance melting or boiling at constant T, kinetic energy is constant while molecular potential energy rises, so U still increases.',
      ],
    },
    {
      code: '16.2',
      title: 'The first law of thermodynamics',
      summary:
        'Energy conservation for a thermodynamic system links the increase in internal energy ΔU to thermal energy supplied to the system (q) and work done ON the system (W).',
      definitions: [
        {
          term: 'First law of thermodynamics',
          text: 'The increase in internal energy of a system equals the sum of the thermal energy transferred to the system by heating and the work done on the system: ΔU = q + W.',
          keywords: ['increase in internal energy', 'thermal energy transferred to the system', 'work done on the system'],
        },
      ],
      equations: [
        { label: 'First law (CAIE sign convention)', expr: 'ΔU = q + W', note: 'q = heat TO system; W = work done ON system', example: 'q = +500 J (heated), W = −200 J (expansion) ⇒ ΔU = +500 + (−200) = +300 J' },
        { label: 'Constant-pressure work', expr: '|W| = pΔV', note: 'Compression (ΔV < 0): W > 0 (done ON gas); Expansion (ΔV > 0): W < 0', example: 'p = 1.0 × 10⁵ Pa, ΔV = +2.0 × 10⁻³ m³ ⇒ |W| = 200 J (W = −200 J on gas)' },
      ],
      table: {
        caption: 'Sign convention in CAIE ΔU = q + W (be explicit in every question)',
        headers: ['Process', 'Sign of q', 'Sign of W (on gas)', 'Effect on ΔU'],
        rows: [
          ['Gas heated (+)', 'q > 0 (heat enters)', '—', 'Tends to raise U'],
          ['Gas cooled (−)', 'q < 0 (heat leaves)', '—', 'Tends to lower U'],
          ['Gas compressed (V decreases)', '—', 'W = +p|ΔV| > 0 (work ON gas)', 'Tends to raise U'],
          ['Gas expands (V increases)', '—', 'W = −pΔV < 0 (work BY gas)', 'Tends to lower U'],
          ['Complete cyclic process', 'q_net = −W_net', 'Area inside p–V loop', 'ΔU = 0 (returns to initial state)'],
        ],
      },
      points: [
        'Examiner trap: distinguish work done BY the gas (expansion: +pΔV leaving the gas, so W in ΔU = q + W is NEGATIVE) from work done ON the gas (compression: W is POSITIVE).',
        'Isothermal process of an ideal gas (ΔT = 0): ΔU = 0, so q = −W (if expanded, heat must enter to equal work done by gas).',
        'Isochoric (constant volume, ΔV = 0): W = 0, so ΔU = q.',
        'Adiabatic (no heat transfer, q = 0): ΔU = W (rapid compression heats the gas; rapid expansion cools it).',
      ],
    },
  ],

  '9702-17': [
    {
      code: '17.1',
      title: 'Simple harmonic oscillations',
      summary:
        'Simple harmonic motion (s.h.m.) is defined by a restoring acceleration that is always directly proportional to displacement from a fixed equilibrium point and directed opposite to displacement.',
      definitions: [
        {
          term: 'Simple harmonic motion (s.h.m.)',
          text: 'Oscillatory motion in which the acceleration of the object is directly proportional to its displacement from a fixed point and is always directed towards that fixed point (opposite to displacement).',
          keywords: ['acceleration', 'directly proportional', 'displacement from a fixed point', 'opposite'],
        },
        {
          term: 'Angular frequency (ω)',
          text: 'ω = 2πf = 2π / T, measuring the rate of change of phase in radians per second.',
          keywords: ['2πf', '2π / T', 'radians per second'],
        },
      ],
      equations: [
        { label: 'Defining s.h.m. equation', expr: 'a = −ω²x', note: 'Negative sign = opposite direction to x', example: 'ω = 4.0 rad s⁻¹, x = +0.050 m ⇒ a = −16 × 0.050 = −0.80 m s⁻²' },
        { label: 'Displacement (from x = 0)', expr: 'x = x₀ sin(ωt)', note: 'Or x = x₀ cos(ωt) if released from +x₀', example: 'x₀ = 0.050 m, ω = π rad s⁻¹, t = 0.50 s ⇒ x = 0.050 sin(π/2) = 0.050 m' },
        { label: 'Velocity vs time', expr: 'v = v₀ cos(ωt) = ωx₀ cos(ωt)', note: 'Leads x by π/2 rad (90°)', example: 'x₀ = 0.050 m, ω = π rad s⁻¹, t = 0 ⇒ v = 0.050π ≈ 0.157 m s⁻¹' },
        { label: 'Velocity vs displacement', expr: 'v = ±ω √(x₀² − x²)', note: 'Max speed v₀ = ωx₀ at x = 0; v = 0 at ±x₀', example: 'ω = 4.0 rad s⁻¹, x₀ = 0.050 m, x = 0.030 m ⇒ v = ±4.0 × 0.040 = ±0.16 m s⁻¹' },
        { label: 'Period & angular frequency', expr: 'ω = 2πf = 2π / T', note: 'T in s, f in Hz, ω in rad s⁻¹', example: 'T = 0.50 s (f = 2.0 Hz) ⇒ ω = 4π ≈ 12.6 rad s⁻¹' },
      ],
      points: [
        'To prove a motion is s.h.m. from an a–x graph: verify it is a (1) straight line (2) passing through the origin with a (3) negative gradient (gradient = −ω²).',
        'Phase relationships: velocity leads displacement by π/2 (90°); acceleration is π (180°, antiphase) out of phase with displacement (a = −ω²x).',
        'Make sure you match initial conditions: x = x₀ sin ωt applies when t = 0 is at equilibrium x = 0 moving towards +x₀; use x = x₀ cos ωt when released from rest at +x₀.',
      ],
      diagramIds: ['phys-a2-shm-graphs'],
    },
    {
      code: '17.2',
      title: 'Energy in simple harmonic motion',
      summary:
        'In undamped s.h.m., kinetic energy E_K and potential energy E_P continuously interchange so their sum—the total mechanical energy E—remains constant.',
      equations: [
        { label: 'Total energy of s.h.m.', expr: 'E = ½ mω²x₀² = ½ mv₀²', note: 'E ∝ x₀² and E ∝ f²', example: 'm = 2.0 kg, ω = 4.0 rad s⁻¹, x₀ = 0.050 m ⇒ E = ½ × 2.0 × 16 × 0.0025 = 0.040 J' },
        { label: 'Kinetic energy at x', expr: 'E_K = ½ mω²(x₀² − x²)', note: 'Maximum at x = 0; zero at ±x₀', example: 'at x = 0.030 m ⇒ E_K = 16 × (0.0025 − 0.0009) = 0.0256 J' },
        { label: 'Potential energy at x', expr: 'E_P = ½ mω²x²', note: 'Maximum at ±x₀; zero at x = 0', example: 'at x = 0.030 m ⇒ E_P = 16 × 0.0009 = 0.0144 J (sum = 0.040 J)' },
      ],
      points: [
        'In one full oscillation period T, BOTH E_K and E_P reach their maximum value TWICE (frequency of energy variation = 2f).',
        'E_K equals E_P when x = ±x₀ / √2 (≈ ±0.71 x₀), NOT at ±½ x₀!',
        'On an energy–displacement graph, E_P is a U-shaped parabola, E_K is an inverted parabola, and their sum is a flat horizontal line at E = ½ mω²x₀².',
      ],
      diagramIds: ['phys-a2-shm-energy'],
    },
    {
      code: '17.3',
      title: 'Damped and forced oscillations, resonance',
      summary:
        'Resistive forces remove mechanical energy from an oscillating system (damping). When driven periodically at its natural frequency f₀, the system absorbs maximum energy and achieves resonance.',
      definitions: [
        {
          term: 'Damping',
          text: 'The reduction in amplitude and total energy of an oscillating system due to a resistive force acting against its motion.',
          keywords: ['reduction in amplitude', 'resistive force', 'energy'],
        },
        {
          term: 'Resonance',
          text: 'The phenomenon where an oscillating system is forced to oscillate at its natural frequency, producing a maximum amplitude of oscillation.',
          keywords: ['forced to oscillate', 'natural frequency', 'maximum amplitude'],
        },
      ],
      table: {
        caption: 'Comparing the three damping regimes',
        headers: ['Type', 'Behaviour after release', 'Example'],
        rows: [
          ['Light damping', 'Oscillates about equilibrium with exponentially decaying amplitude; T stays nearly constant', 'Pendulum swinging in air'],
          ['Critical damping', 'Returns to equilibrium in the SHORTEST possible time without oscillating past zero', 'Car suspension / needle meter'],
          ['Heavy (over-)damping', 'Returns very slowly to equilibrium with no oscillation (longer than critical)', 'Door closer in thick oil'],
        ],
      },
      points: [
        'Effect of increasing damping on a resonance curve: (1) peak amplitude decreases sharply, (2) resonance peak becomes broader/flatter, and (3) peak frequency shifts slightly LOWER than the undamped natural frequency f₀.',
        'At light damping, resonance amplitude is sharp and high directly above f₀.',
      ],
      diagramIds: ['phys-a2-damping-resonance'],
    },
  ],

  '9702-18': [
    {
      code: '18.1',
      title: 'Electric fields and field lines',
      summary:
        'An electric field is a region of space where an electric charge experiences a force. Field lines show the direction of force on a small POSITIVE test charge.',
      definitions: [
        {
          term: 'Electric field strength (E)',
          text: 'The electric force per unit positive charge acting on a small stationary positive test charge placed at that point.',
          keywords: ['force per unit positive charge', 'small', 'positive'],
        },
      ],
      equations: [
        { label: 'Force on charge q', expr: 'F = qE', note: 'E unit: N C⁻¹ (= V m⁻¹); vector quantity', example: 'q = 2.0 × 10⁻⁶ C, E = 5000 N C⁻¹ ⇒ F = 0.010 N' },
      ],
      points: [
        'Field lines ALWAYS point away from positive charges (+) and towards negative charges (−), and always meet conducting surfaces at 90°.',
        'Field lines never cross each other; denser lines mean a stronger electric field.',
      ],
      diagramIds: ['phys-a2-electric-fields'],
    },
    {
      code: '18.2',
      title: 'Uniform electric fields',
      summary:
        'Two parallel conducting plates with potential difference ΔV separated by distance Δd create a uniform electric field (ignoring edge effects) where charges experience constant acceleration.',
      equations: [
        { label: 'Parallel plate field strength', expr: 'E = ΔV / Δd', note: 'Unit: V m⁻¹ (= N C⁻¹)', example: 'ΔV = 500 V, Δd = 0.020 m ⇒ E = 500 / 0.020 = 2.5 × 10⁴ V m⁻¹' },
        { label: 'Acceleration of charge q', expr: 'a = F / m = qE / m', note: 'Constant → parabolic path if v₀ ⊥ E', example: 'proton in E = 1.0 × 10³ V m⁻¹ ⇒ a = (1.60 × 10⁻¹⁹ × 10³) / (1.67 × 10⁻²⁷) ≈ 9.58 × 10¹⁰ m s⁻²' },
      ],
      points: [
        'A positive charge accelerates WITH the field lines (towards the negative plate); a negative charge (electron) accelerates OPPOSITE to the field lines (towards the positive plate).',
        'A charged particle entering horizontally perpendicular to vertical uniform plates follows a parabolic trajectory inside the plates (constant v_x, constant a_y = qE/m) and a straight line tangent to the exit once outside.',
        'Use SUVAT equations for deflection calculations—for an electron, gravitational weight mg is negligible compared to eE.',
      ],
    },
    {
      code: '18.3',
      title: 'Electric force between point charges',
      summary:
        'Outside a uniformly charged conducting sphere, all charge acts as if concentrated at its centre. Coulomb’s law mirrors Newton’s law of gravitation but can be attractive OR repulsive.',
      definitions: [
        {
          term: "Coulomb's law",
          text: 'The electric force between two point charges in free space is directly proportional to the product of the charges and inversely proportional to the square of their separation.',
          keywords: ['point charges', 'product of the charges', 'inversely proportional', 'square of their separation'],
        },
      ],
      equations: [
        { label: "Coulomb's law (free space)", expr: 'F = Q₁Q₂ / (4πε₀r²)', note: 'ε₀ = 8.85 × 10⁻¹² F m⁻¹; 1/(4πε₀) = 8.99 × 10⁹ m F⁻¹', example: 'Q₁ = Q₂ = 1.0 μC, r = 0.10 m ⇒ F = 8.99 × 10⁹ × 10⁻¹² / 0.010 = 0.899 N' },
      ],
      points: [
        'Like charges repel; opposite charges attract. Determine the direction physically first, then use magnitudes in F = |Q₁Q₂|/(4πε₀r²) and add forces as vectors.',
        'Inside a hollow charged conducting sphere (r < R), E = 0 because charge resides solely on the outer surface (potential V inside is constant and equals surface potential).',
      ],
    },
    {
      code: '18.4',
      title: 'Electric field of a point charge',
      summary:
        'Dividing Coulomb’s force by a test charge q yields the inverse-square electric field strength due to a point charge (or charged sphere for r ≥ R).',
      equations: [
        { label: 'Point charge field strength', expr: 'E = Q / (4πε₀r²)', note: 'Derived from E = F/q; unit: N C⁻¹ or V m⁻¹', example: 'Q = 1.0 μC, r = 0.30 m ⇒ E = 8.99 × 10⁹ × 10⁻⁶ / 0.090 ≈ 1.00 × 10⁵ N C⁻¹' },
      ],
      points: [
        'When finding the zero-field (null) point between two charges: if both charges have the SAME sign, the null point lies BETWEEN them; if OPPOSITE signs, it lies OUTSIDE the pair closer to the smaller-magnitude charge.',
        'Always take vector directions into account: E_net = E₁ + E₂ (vector sum).',
      ],
    },
    {
      code: '18.5',
      title: 'Electric potential',
      summary:
        'Electric potential V is a scalar quantity equal to zero at infinity. Unlike gravitational potential (always negative), electric potential can be positive (near +Q) or negative (near −Q).',
      definitions: [
        {
          term: 'Electric potential (V)',
          text: 'The work done per unit positive charge in bringing a small positive test charge from infinity to that point in the electric field.',
          keywords: ['work done per unit positive charge', 'small', 'from infinity to that point'],
        },
      ],
      equations: [
        { label: 'Point charge potential', expr: 'V = Q / (4πε₀r)', note: 'Unit: V (= J C⁻¹); scalar — keep sign of Q!', example: 'Q = +1.0 μC, r = 0.30 m ⇒ V = 8.99 × 10⁹ × 10⁻⁶ / 0.30 ≈ +3.00 × 10⁴ V' },
        { label: 'Electric potential energy', expr: 'E_P = qV = Qq / (4πε₀r)', note: 'Positive for repulsion (like signs); negative for attraction', example: 'q = +2.0 μC at V = +3.00 × 10⁴ V ⇒ E_P = +0.060 J' },
        { label: 'Field as potential gradient', expr: 'E = −ΔV / Δr', note: 'Negative gradient of V–r graph', example: 'V drops from 500 V to 300 V over Δr = +0.10 m ⇒ E = −(−200) / 0.10 = +2000 V m⁻¹' },
      ],
      points: [
        'Because V is a scalar, find total potential from multiple charges by simple ALGEBRAIC addition including + and − signs (no vector components!).',
        'Key distinction: electric field E can be zero at a midpoint between two equal positive charges (+Q, +Q), while electric potential V is NON-ZERO and positive there (V = 2Q/(4πε₀r)).',
        'Key comparison with gravitation: E_P = Qq/(4πε₀r) matches E_P = −GMm/r, and E = −dV/dr matches g = −dφ/dr; the sign differs because gravitational force is only attractive whereas like charges repel.',
      ],
    },
  ],
};
