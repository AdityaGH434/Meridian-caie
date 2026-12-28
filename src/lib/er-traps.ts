export interface ErTrap {
  q: string;
  page: number;
  text: string;
}

/**
 * Verified Examiner Report Traps for Cambridge 9701 Chemistry.
 * Keyed by paper ID: `${subject}_${session}${year}_${paper}` (e.g. `9701_m25_22`).
 * Extracted directly from official Principal Examiner Reports (2022–2026).
 */
export const ER_TRAPS: Record<string, ErTrap[]> = {
  // --- March 2025 (9701_m25) ---
  '9701_m25_12': [
    {
      q: 'Q2',
      page: 1,
      text: 'In Question 2, candidates commonly chose incorrect option A by calculating the reacting mass of malachite rather than subtracting it from 12.0 g to find the unreacted mass of 9.51 g.',
    },
    {
      q: 'Q9',
      page: 1,
      text: 'For Question 9, option B was frequently selected instead of accounting for reaction stoichiometry and converting 90 seconds to 1.50 minutes to obtain the decomposition rate of 0.010 mol min–1.',
    },
    {
      q: 'Q25',
      page: 2,
      text: 'In Question 25, candidates commonly picked option B without recognizing that acidic NO2 reacts with aqueous sodium hydroxide, leaving only unreacted oxygen gas to be collected.',
    },
    {
      q: 'Q35',
      page: 2,
      text: 'For Question 35, option C was commonly chosen instead of recognizing that primary halogenoalkanes hydrolyse via SN2 while tertiary halogenoalkanes hydrolyse via SN1, with the tertiary bromide reacting faster.',
    },
    {
      q: 'Q39',
      page: 2,
      text: 'In Question 39, option A was a common incorrect choice because candidates overlooked that only the two terminal methyl carbons possess sp3 hybrid orbitals, totalling eight sp3 orbitals in but-2-ene.',
    },
  ],
  '9701_m25_22': [
    {
      q: 'Q1(d)(i)',
      page: 4,
      text: 'Candidates frequently referenced the [M + 1]+ peak erroneously instead of linking the isotopic abundance of chlorine to the relative mass spectrum peak heights.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 4,
      text: 'When explaining the jump between the second and third ionisation energies, candidates often gave vague statements about nuclear charge rather than specifying that the third electron is removed from a shell closer to the nucleus.',
    },
    {
      q: 'Q3(a)(i)',
      page: 5,
      text: 'Candidates often confused liquid bromine with aqueous bromine water and omitted essential states of matter when describing halogens.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 5,
      text: 'Many candidates confused bond energy with ionisation energy when attempting to account for the halogen trends.',
    },
    {
      q: 'Q4(b)(i)',
      page: 5,
      text: 'In the nucleophilic addition mechanism, candidates often started curly arrows from incorrect positions or incorrectly depicted an electron pair moving from an H+ ion.',
    },
  ],
  '9701_m25_33': [
    {
      q: 'Q1(a)',
      page: 6,
      text: 'Candidates often confused the mass of water lost with the mass of residue and improperly described mass as weight in quantitative heating data.',
    },
    {
      q: 'Q1(c)(i)',
      page: 7,
      text: 'In the percentage uncertainty calculation, candidates frequently forgot to multiply the balance uncertainty by two for two separate readings or used the wrong mass denominator.',
    },
    {
      q: 'Q2(a)',
      page: 7,
      text: 'Marks were regularly lost because candidates omitted rough titre burette readings or failed to record burette volumes to the required precision of 0.00 or 0.05 cm3.',
    },
    {
      q: 'Q3(a)',
      page: 8,
      text: 'Describing observations as clear, dark, foggy, or gas released failed to gain credit because specific effervescence descriptions and exact colours are required.',
    },
    {
      q: 'Q3(b)(i)',
      page: 9,
      text: 'Writing milky white was not accepted as describing the formation of a precipitate upon adding barium ions, and candidates must test the precipitate solubility upon adding dilute acid.',
    },
  ],
  '9701_m25_42': [
    {
      q: 'Q1(a)',
      page: 10,
      text: 'Candidates incorrectly stated that silver atoms possess partially filled d-orbitals rather than specifying that silver forms stable ions with incomplete d-subshells.',
    },
    {
      q: 'Q2(a)(i)',
      page: 11,
      text: 'Many candidates stated that large reactant concentrations were used to drive reactions to completion instead of recognizing that pseudo-constant concentration isolates the reaction order.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 11,
      text: 'Candidates frequently misidentified the ligand in tetrachloroferrate as uncharged Cl or Cl2 and incorrectly gave 3 instead of 6 as the coordination number for the bidentate complex [Fe(en)3]3+.',
    },
    {
      q: 'Q4(c)',
      page: 12,
      text: 'Candidates failed to realize that benzylamine becomes protonated to benzylammonium in the presence of excess concentrated hydrochloric acid during amide hydrolysis.',
    },
    {
      q: 'Q5(b)(iii)',
      page: 12,
      text: 'In electrophilic aromatic substitution, errors included starting the restoring arrow on the H atom rather than the C–H bond, and encompassing the sp3 carbon in the positively charged horseshoe ring.',
    },
  ],
  '9701_m25_52': [
    {
      q: 'Q1(e)',
      page: 16,
      text: 'Candidates incorrectly rinsed the delivering burette into the volumetric flask, which delivers an excess volume of standard solution beyond the calibrated 30.00 cm3.',
    },
    {
      q: 'Q1(g)(iii)',
      page: 16,
      text: 'Candidates forgot that determining a titre involves two separate burette readings when calculating percentage apparatus uncertainty with 2 × 0.05 cm3.',
    },
    {
      q: 'Q2(a)(i)',
      page: 16,
      text: 'Candidates frequently failed to draw a workable reflux apparatus and misdirected the water flow by not entering cold water at the bottom of the condenser.',
    },
    {
      q: 'Q2(c)',
      page: 16,
      text: 'When asked what feature of the chromatogram confirms identity, candidates often omitted reference to spot positions or identical Rf values.',
    },
    {
      q: 'Q2(h)',
      page: 17,
      text: 'Candidates overlooked that concentrated sulfuric acid acts as a catalyst whose concentration is conserved, meaning the overall pH remains constant and indicator colours do not change.',
    },
  ],

  // --- March 2026 (9701_m26) ---
  '9701_m26_12': [
    {
      q: 'Q5',
      page: 2,
      text: 'Candidates frequently chose incorrect option A by misordering bond angles, overlooking that two lone pairs on sp3 oxygen compress the angle to 104.5° below sp3 carbon.',
    },
    {
      q: 'Q14',
      page: 2,
      text: 'For Question 14, option A was a common error because increasing pressure at constant temperature increases the frequency of all collisions, both effective and non-effective.',
    },
    {
      q: 'Q15',
      page: 2,
      text: 'In Question 15, candidates struggled to calculate the reverse reaction activation energy after adding a catalyst that halves the forward activation barrier to 25 kJ mol–1.',
    },
    {
      q: 'Q21',
      page: 3,
      text: 'Candidates frequently selected options C or D, missing that the formation of colourless HBr gas is an acid-base process while the formation of brown bromine gas is a redox reaction.',
    },
    {
      q: 'Q25',
      page: 3,
      text: 'In Question 25, option B was often chosen because candidates counted geometrical cis/trans forms separately when only structural isomers of C4H8 were requested.',
    },
  ],
  '9701_m26_22': [
    {
      q: 'Q1(a)(ii)',
      page: 4,
      text: 'Candidates were penalised for abbreviating explanations of first ionisation energy trends to effective nuclear charge rather than explicitly addressing nuclear charge and electron shielding.',
    },
    {
      q: 'Q2(b)',
      page: 5,
      text: 'Candidates incorrectly attempted to convert gas moles to volume using standard molar gas volumes (24 or 22.4 dm3) under non-standard conditions instead of applying the ideal gas equation.',
    },
    {
      q: 'Q3(b)(iii)',
      page: 6,
      text: 'Explanations of geometrical isomerism were penalised when stating the entire molecule cannot rotate rather than citing restricted rotation about the C=C pi bond and two different groups on each carbon.',
    },
    {
      q: 'Q4(a)(ii)',
      page: 7,
      text: 'In weak acid titration curves, candidates drew curves rising beyond pH 14 or failed to centre a sharp, vertical pH rise exactly at the 25 cm3 equivalence point.',
    },
    {
      q: 'Q4(c)(i)',
      page: 8,
      text: 'In the nucleophilic substitution mechanism with cyanide, curly arrows were often penalised for starting away from the lone pair on carbon or omitting the delta-positive dipole on C–Cl.',
    },
  ],
  '9701_m26_33': [
    {
      q: 'Q1(b)',
      page: 10,
      text: 'In enthalpy change calculations, candidates wrongly used the mass of solid instead of the solution mass, added 273 to the temperature difference, or omitted the negative sign for exothermic reactions.',
    },
    {
      q: 'Q2(a)',
      page: 11,
      text: 'Candidates lost marks by failing to record initial and final readings for rough titrations or not repeating titrations to achieve two concordant titres within 0.10 cm3.',
    },
    {
      q: 'Q2(c)(iii)',
      page: 11,
      text: 'Candidates calculated moles of metal carbonate in the 25.0 cm3 aliquot but forgot to multiply by the scaling factor of 40 to determine the concentration in 1 dm3.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 12,
      text: 'Reporting that evolved carbon dioxide turned limewater milky or cloudy was rejected because examiners require noting a white precipitate.',
    },
    {
      q: 'Q3(b)(i)',
      page: 12,
      text: 'Qualitative observations lost marks when candidates failed to state whether precipitates dissolved or remained insoluble in excess reagent, or observed bubbling without testing the gas.',
    },
  ],
  '9701_m26_42': [
    {
      q: 'Q1(a)(ii)',
      page: 14,
      text: 'When drawing the electron configuration of chromium, candidates incorrectly paired two electrons in the 4s orbital instead of recognizing the half-filled 3d5 4s1 configuration.',
    },
    {
      q: 'Q2(a)(i)',
      page: 16,
      text: 'In the redox titration percentage purity calculation, candidates commonly forgot to scale up by the factor of 10 for the aliquot volume before calculating the mass percentage.',
    },
    {
      q: 'Q3(c)(iv)',
      page: 18,
      text: 'In buffer pH calculations, candidates frequently inverted the ratio of weak acid to conjugate base or used initial moles rather than equilibrium quantities after neutralization.',
    },
    {
      q: 'Q5(a)(ii)',
      page: 19,
      text: 'In the nitration mechanism, errors included directing the electrophilic arrow to oxygen instead of nitrogen on NO2+, and starting the restoring arrow on the hydrogen atom instead of the C–H bond.',
    },
    {
      q: 'Q6(c)(i)',
      page: 21,
      text: 'Defining a bidentate ligand requires explicitly mentioning two lone pairs forming coordinate bonds to a central metal atom or ion.',
    },
  ],
  '9701_m26_52': [
    {
      q: 'Q1(d)(vi)',
      page: 23,
      text: 'Quantitative precipitation calculations frequently gave results incorrect by a factor of 10 because candidates neglected the 25.0 cm3 to 250 cm3 dilution scaling.',
    },
    {
      q: 'Q1(g)',
      page: 24,
      text: 'Candidates incorrectly attributed mass loss at 320 °C to physical melting or sublimation rather than chemical thermal decomposition of the precipitate.',
    },
    {
      q: 'Q2(a)(v)',
      page: 24,
      text: 'When arguing direct proportionality, candidates mistakenly cited a straight line alone without establishing that the line passes directly through the origin.',
    },
    {
      q: 'Q2(a)(vi)',
      page: 24,
      text: 'Explaining anomalously low flame emission intensity requires identifying over-dilution from measuring too small a volume of potassium chloride or too high a volume of water.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 25,
      text: 'Candidates incorrectly concluded the blood plasma sample was unhealthy because they forgot to multiply the graph concentration reading by the 100-fold dilution factor.',
    },
  ],

  // --- June 2025 (9701_s25) ---
  '9701_s25_11': [
    {
      q: 'Q13',
      page: 1,
      text: 'Ideal gas calculation errors arose from failing to select the right system values (V = 2.00 m3, n = 7.0 mol methane, T = 800 K). Applying PV = nRT gives (7.0 × 8.31 × 800) ÷ 2.00 = 23.268 kPa.',
    },
    {
      q: 'Q14',
      page: 1,
      text: 'Confusing a single 3p orbital (max 2 electrons) with the entire 3p subshell (max 6 electrons) leads to wrong electron counts. In an isolated phosphorus atom, each of the three 3p orbitals holds one unpaired electron.',
    },
    {
      q: 'Q22',
      page: 2,
      text: 'Missing that sodium has a giant metallic structure with a lower melting point than simple molecular sulfur gives the wrong comparison of Period 3 melting points. Phosphorus and sulfur fail to conduct electricity because both have simple molecular structures.',
    },
    {
      q: 'Q35',
      page: 2,
      text: 'Both percentage yield and hydrolysis rate are easily misjudged: 0.14 mol of 2-methylbutan-2-ol from 0.200 mol of 2-bromo-2-methylbutane is a 70% yield. The C–Br bond is longer and weaker than C–Cl, so the bromoalkane hydrolyses faster.',
    },
    {
      q: 'Q36',
      page: 2,
      text: 'Oxidative cleavage with hot concentrated acidified KMnO4(aq) turns methylpropene into propanone and CO2. Only the symmetrical alkene 2,5-dimethylhex-3-ene yields methylpropanoic acid as the sole carbon-containing product.',
    },
  ],
  '9701_s25_12': [
    {
      q: 'Q6',
      page: 3,
      text: 'Enthalpy of formation via combustion data requires summing 1 mol C, 2 mol H2 and 0.5 mol O2: −394 + (2 × −286) = −966 kJ mol−1. Subtracting the combustion enthalpy of methanol (−726) gives −240 kJ mol−1.',
    },
    {
      q: 'Q9',
      page: 3,
      text: 'Rate calculations lose accuracy when stoichiometry and units are missed: 120 cm3 of O2 at room conditions (5.00 × 10−3 mol) corresponds to 1.00 × 10−2 mol H2O2 decomposed in 50 cm3. That is a 0.20 mol dm−3 drop over 120 s, giving 0.0017 mol dm−3 s−1.',
    },
    {
      q: 'Q18',
      page: 4,
      text: 'Both AlCl3 and PCl5 hydrolyse in water to release acidic HCl that turns moist blue litmus red. Only AlCl3 gives an aqueous solution forming a white precipitate with NaOH(aq) that dissolves in excess.',
    },
    {
      q: 'Q37',
      page: 4,
      text: 'Elimination from 2-chlorobutane (from butane) produces two alkenes, but-1-ene and but-2-ene, whereas methylpropane gives only methylpropene. Oxidative cleavage of methylpropene with hot concentrated acidified KMnO4 yields CO2 and propanone.',
    },
    {
      q: 'Q38',
      page: 4,
      text: 'Counting isomers of C2H2Br2 fails when geometrical isomers are overlooked. Including both cis- and trans-1,2-dibromoethene alongside 1,1-dibromoethene gives three isomers in total.',
    },
  ],
  '9701_s25_13': [
    {
      q: 'Q15',
      page: 5,
      text: 'Forgetting to multiply moles of H2SO4 by 2 for H2SO4 + 2NaHCO3 → Na2SO4 + 2CO2 + 2H2O halves the answer. Using 7.15 × 10−4 mol × 2 gives 1.43 × 10−3 mol (0.120 g) NaHCO3, or 12% by mass.',
    },
    {
      q: 'Q18',
      page: 5,
      text: 'Magnesium hydroxide does not react with steam, and calcium oxide reacts with water to form calcium hydroxide without producing hydrogen. Strontium oxide reacts directly with water to form Sr(OH)2.',
    },
    {
      q: 'Q20',
      page: 6,
      text: 'Aluminium oxide does not dissolve in water and silicon dioxide is not hydrolysed by water. Across Period 3 oxides, the highest oxidation state is shown by sulfur in SO3.',
    },
    {
      q: 'Q29',
      page: 6,
      text: 'Ethanal reacting with KCN is nucleophilic addition rather than substitution. The intermediate CH3CH(CN)O− gains a proton from HCN to form CH3CH(CN)OH.',
    },
    {
      q: 'Q32',
      page: 6,
      text: 'Overlooking optical isomerism undercounts alcohols that give a positive iodoform test. Both pentan-2-ol and 3-methylbutan-2-ol exist as enantiomeric pairs, totalling four alcohols.',
    },
  ],
  '9701_s25_14': [
    {
      q: 'Q8',
      page: 7,
      text: 'Temperature changes reshape the Boltzmann distribution in opposite directions: raising temperature flattens the curve, whereas lowering temperature increases the height of the peak.',
    },
    {
      q: 'Q10',
      page: 8,
      text: 'Increasing pressure by 10% from 1.50 mol NO2 requires a 0.150 mol net increase in gas moles. From 2NO2 → N2 + 2O2, decomposing 0.300 mol NO2 yields 0.150 mol N2 and 0.300 mol (9.60 g) O2.',
    },
    {
      q: 'Q36',
      page: 8,
      text: 'Omitting chirality undercounts C5H10O2 esters formed from methanoic acid. The ester from butan-2-ol has a chiral carbon and gives two enantiomers, bringing the total with the other three alcohols to five.',
    },
    {
      q: 'Q37',
      page: 8,
      text: 'Neutralisation stoichiometry requires two steps: 0.060 mol Na2CO3 reacts with 0.120 mol of –COOH groups (2H+ + CO32− → CO2 + H2O). Because citric acid has three –COOH groups per molecule, 0.040 mol citric acid is present.',
    },
  ],
  '9701_s25_21': [
    {
      q: 'Q1(a)(iii)',
      page: 10,
      text: 'Explaining conductivity of molten or aqueous ionic compounds by referencing electrons or negative ions alone loses credit; movement of both positive and negative ions must be stated.',
    },
    {
      q: 'Q2(d)',
      page: 11,
      text: 'Ionisation energy equations require state symbols on both sides, starting from gaseous Fe(g) rather than solid Fe(s), and must avoid extra electrons or unbalanced charges.',
    },
    {
      q: 'Q3(a)(i)',
      page: 11,
      text: 'A Boltzmann distribution curve at higher temperature must not share the original peak height, sit to its left, or cross/rejoin the original curve; its peak must be lower and shifted right with a higher tail.',
    },
    {
      q: 'Q3(b)',
      page: 11,
      text: 'Le Chatelier’s principle is frequently misdefined as dynamic equilibrium, catalysis, or Hess’s Law, or stated inaccurately as a shift that completely negates the imposed change rather than opposing it.',
    },
    {
      q: 'Q4(b)(ii)',
      page: 12,
      text: 'Back-titration scaling fails when the dilution factor of 40 is omitted after multiplying moles of I2 by Mr 176, or when 0.0997 is prematurely rounded to 0.01.',
    },
  ],
  '9701_s25_22': [
    {
      q: 'Q1(b)(i)',
      page: 14,
      text: 'Hydrolysis of PCl5 in an excess of water forms H3PO4, not POCl3; equations also failed when using incorrect formulae for phosphorus or silicon reactants and products.',
    },
    {
      q: 'Q2(b)',
      page: 15,
      text: 'Applying Hund’s rule to Fe2+ requires placing electrons unpaired in separate d-orbitals before pairing occurs; zero, three, and six were frequent wrong unpaired-electron counts.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 15,
      text: 'In electrophilic addition of HBr to an alkene, curly arrows must start from a specific bond or lone pair. Common flaws include dipoles on C=C, reversed H–Br dipoles, or intermediates missing a positive charge.',
    },
    {
      q: 'Q3(c)',
      page: 16,
      text: 'Bond-energy enthalpy calculations regularly went wrong by miscounting bonds broken and formed, particularly omitting or miscounting the H–H bond energy required.',
    },
    {
      q: 'Q5(b)(ii)',
      page: 17,
      text: 'Ignoring that only a 25 cm3 aliquot of total solution L was titrated prevents accurate scaling to the vitamin C content of the 150 g sample, and expressing the mass as a percentage does not answer the question.',
    },
  ],
  '9701_s25_23': [
    {
      q: 'Q1(b)(i)',
      page: 19,
      text: 'State symbols are assumed required in all equations representing ionisation energy processes, even when not explicitly prompted in the question stem.',
    },
    {
      q: 'Q2(b)',
      page: 19,
      text: 'Balancing the reaction of phosphorus(V) oxide with excess NaOH requires recognising that Na3PO4 is the product formed.',
    },
    {
      q: 'Q4(a)(i)',
      page: 20,
      text: 'Drawing tangents calculates instantaneous rate rather than the requested average rate, and rate units should be expressed using indices as mol dm−3 s−1.',
    },
    {
      q: 'Q6(b)',
      page: 21,
      text: 'In organic mechanism templates, the middle box holds the intermediate rather than repeated reagents, and curly arrows must originate from electron pairs rather than electron-deficient centres.',
    },
    {
      q: 'Q6(c)(iii)',
      page: 21,
      text: 'Under acidic conditions, the nitrogen-containing product is protonated as NH4+ rather than released as neutral NH3.',
    },
  ],
  '9701_s25_24': [
    {
      q: 'Q1(b)',
      page: 22,
      text: 'Metallic electrical conductivity requires mentioning that delocalised electrons move; vague alternatives such as ‘free electrons’ or ‘sea of electrons’ earn no credit.',
    },
    {
      q: 'Q1(c)(iii)',
      page: 22,
      text: 'The steep drop in third ionisation energy from Mg to Al arises because the third electron is removed from a 2p orbital in Mg (and Na) but from a 3s orbital in Al.',
    },
    {
      q: 'Q3(d)(iii)',
      page: 23,
      text: 'When estimating Kc for a dissociation equilibrium written in the reverse direction to the given HI equation, failing to take the reciprocal of the given Kc produces an inverted constant.',
    },
    {
      q: 'Q4(d)(iii)',
      page: 24,
      text: 'Forming chloromethane with HCl requires specifying HCl gas, and converting to a nitrile requires KCN or NaCN in ethanol with heat—not HCN, which forms a hydroxynitrile from a carbonyl.',
    },
    {
      q: 'Q6(c)(iii)',
      page: 25,
      text: 'Omitting the positive charge (+) on a mass spectrum fragment formula loses credit because only positively charged ions are detected in a mass spectrometer.',
    },
  ],
  '9701_s25_31': [
    {
      q: 'Q1(b)(i)',
      page: 26,
      text: 'Calculating moles of CO2 collected fails when using 0.500 mol dm−3 HCl instead of dividing the gas volume by 24 000 cm3 mol−1, or failing to equate CO2 moles to CaCO3 moles.',
    },
    {
      q: 'Q1(b)(ii)',
      page: 27,
      text: 'Percentage purity cannot be calculated directly from moles of CaCO3; it must first be converted to mass using Mr = 100.1.',
    },
    {
      q: 'Q2(c)(iii)',
      page: 27,
      text: 'Dilutions from FA 3 to FA 5 are frequently mishandled by failing to carry the NaOH moles from (c)(ii) forward instead of calculating total HCl originally used to make FA 3.',
    },
    {
      q: 'Q3(a)(i)',
      page: 28,
      text: 'Qualitative tests lose marks for omitting precipitate solubility in excess NaOH, failing to test ammonia gas with litmus, or performing unrequested extra tests such as adding NH3(aq) to AgNO3.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 28,
      text: 'Describing limewater as turning ‘milky’ fails to earn credit for carbon dioxide detection; the formation of a white precipitate must be stated.',
    },
  ],
  '9701_s25_32': [
    {
      q: 'Q1(d)',
      page: 30,
      text: 'Comparing burette and pipette precision requires noting that each burette reading carries ±0.05 cm3 uncertainty and a titre uses two readings, giving greater total uncertainty than a pipette.',
    },
    {
      q: 'Q2(b)(i)',
      page: 30,
      text: 'Energy change calculations go wrong when adding or substituting the mass of solid FB 4 instead of using 30 g of water, or substituting c = 4.2 instead of the given 4.18 kJ kg−1 K−1.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 31,
      text: 'Molar enthalpy errors include dividing energy by 1 mol instead of actual experimental moles, omitting division by 1000 for J to kJ, or assigning a negative sign to ΔH1.',
    },
    {
      q: 'Q3(a)(i)',
      page: 31,
      text: 'Aqueous iodine is neither ‘red’, ‘orange’, nor a precipitate. Reagents must be added dropwise then to excess unless instructed otherwise, and no extra NH3(aq) should be added where forbidden.',
    },
    {
      q: 'Q3(b)(i)',
      page: 32,
      text: 'Test descriptions lose marks for writing OH− instead of NaOH(aq), omitting warming or which acid distinguishes NO2− from NO3−, or failing to test KMnO4(aq) on a fresh separate sample of FB 7.',
    },
  ],
  '9701_s25_33': [
    {
      q: 'Q1(c)(iv)',
      page: 34,
      text: 'Omitting the dilution factor reports the concentration of H2O2 in diluted solution FA 4 rather than in the original solution FA 1 as requested.',
    },
    {
      q: 'Q1(d)',
      page: 34,
      text: 'Arguing about pipette versus measuring cylinder precision misses that the acid is already in excess; any excess-acid calculation must also account for sulfuric acid being diprotic.',
    },
    {
      q: 'Q2(b)(i)',
      page: 34,
      text: 'Using c = 4.2 instead of the supplied 4.18 kJ kg−1 K−1, or adding 273 to the temperature change ΔT, corrupts the calculated energy change.',
    },
    {
      q: 'Q3(b)(i)',
      page: 35,
      text: 'Describing Fe(OH)3(s) or I2(aq) as ‘orange’, recording ‘turns purple’ instead of ‘remains purple’ when KMnO4(aq) does not react, or omitting fizzing and gas tests loses qualitative marks.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 35,
      text: 'Adding unrequested aqueous ammonia after silver nitrate violates instructions during the halide test; examine the precipitate at the base of the tube beneath the coloured solution.',
    },
  ],
  '9701_s25_34': [
    {
      q: 'Q1(c)(iii)',
      page: 37,
      text: 'Multiplying by the stoichiometric factor of 5 is insufficient without also scaling by 1000 ÷ 25 to obtain concentration in mol dm−3.',
    },
    {
      q: 'Q1(d)',
      page: 37,
      text: 'Justifying a suggested acid substitution requires recognising that both acids are strong (or comparing their proticities) rather than giving redox arguments.',
    },
    {
      q: 'Q2(c)(ii)',
      page: 38,
      text: 'Applying q = mcΔT fails most frequently when forgetting that the total liquid volume combined in each experiment is 20.00 cm3.',
    },
    {
      q: 'Q3(b)(i)',
      page: 38,
      text: 'Carbon dioxide confirmed with limewater must be recorded as a white precipitate rather than ‘cloudy’ or ‘milky’.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 38,
      text: 'Halide precipitates must be stated unambiguously as white, cream, or pale yellow; hedged descriptions such as ‘cream-white’ or ‘creamy white’ receive no credit.',
    },
  ],
  '9701_s25_35': [
    {
      q: 'Q1(b)(i)',
      page: 40,
      text: 'Moles of collected CO2 must be calculated by dividing the gas volume by the molar gas volume provided in the paper—not by 44 (the Mr of CO2).',
    },
    {
      q: 'Q2(c)(ii)',
      page: 41,
      text: 'The mass 7.26 g cannot be converted to moles before identifying Group 1 metal Z; instead, multiply the 25 cm3 aliquot moles by 40 to get moles in 1 dm3.',
    },
    {
      q: 'Q2(e)',
      page: 41,
      text: 'Evaluating error requires considering balances and pipettes alongside burettes and measuring cylinders, plus gas escaping before inserting the bung and CO2 dissolving in water.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 42,
      text: 'Using KMnO4(aq) to distinguish sulfate from sulfite fails for FA 6 because Fe2+ oxidises and gives a false positive; sulfuric acid also invalidates the BaSO4 solubility test by adding sulfate ions.',
    },
    {
      q: 'Q3(b)(i)',
      page: 42,
      text: 'Identifying organic liquid FA 8 as an alkene conflicts with the single C/H/O functional group stated, and carboxylic acids generally cannot be credited for decolourising KMnO4(aq).',
    },
  ],
  '9701_s25_37': [
    {
      q: 'Q1(c)(iv)',
      page: 44,
      text: 'Omitting the dilution factor reports the concentration of H2O2 in diluted solution FA 4 rather than in the original solution FA 1 as requested.',
    },
    {
      q: 'Q1(d)',
      page: 44,
      text: 'Arguing about pipette versus measuring cylinder precision misses that the acid is already in excess; any excess-acid calculation must also account for sulfuric acid being diprotic.',
    },
    {
      q: 'Q2(b)(i)',
      page: 44,
      text: 'Using c = 4.2 instead of the supplied 4.18 kJ kg−1 K−1, or adding 273 to the temperature change ΔT, corrupts the calculated energy change.',
    },
    {
      q: 'Q3(b)(i)',
      page: 45,
      text: 'Describing Fe(OH)3(s) or I2(aq) as ‘orange’, recording ‘turns purple’ instead of ‘remains purple’ when KMnO4(aq) does not react, or omitting fizzing and gas tests loses qualitative marks.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 45,
      text: 'Adding unrequested aqueous ammonia after silver nitrate violates instructions during the halide test; examine the precipitate at the base of the tube beneath the coloured solution.',
    },
  ],
  '9701_s25_38': [
    {
      q: 'Q1(c)(iii)',
      page: 47,
      text: 'Multiplying by the stoichiometric factor of 5 is insufficient without also scaling by 1000 ÷ 25 to obtain concentration in mol dm−3.',
    },
    {
      q: 'Q1(d)',
      page: 47,
      text: 'Justifying a suggested acid substitution requires recognising that both acids are strong (or comparing their proticities) rather than giving redox arguments.',
    },
    {
      q: 'Q2(c)(ii)',
      page: 48,
      text: 'Applying q = mcΔT fails most frequently when forgetting that the total liquid volume combined in each experiment is 20.00 cm3.',
    },
    {
      q: 'Q3(b)(i)',
      page: 48,
      text: 'Carbon dioxide confirmed with limewater must be recorded as a white precipitate rather than ‘cloudy’ or ‘milky’.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 48,
      text: 'Halide precipitates must be stated unambiguously as white, cream, or pale yellow; hedged descriptions such as ‘cream-white’ or ‘creamy white’ receive no credit.',
    },
  ],
  '9701_s25_41': [
    {
      q: 'Q3(a)(ii)',
      page: 50,
      text: 'In the Ksp solubility calculation for Cr(OH)3, setting [Cr3+] = x requires [OH−] = 3x, and the final solubility must be converted from mol dm−3 to g dm−3 as instructed.',
    },
    {
      q: 'Q3(b)(iii)',
      page: 51,
      text: 'Adding NaOH to a butanoic acid buffer converts some CH3CH2CH2COOH into CH3CH2CH2COONa; both acid and salt moles must be updated before finding the new pH.',
    },
    {
      q: 'Q4(b)',
      page: 51,
      text: 'Evaluating ΔG = ΔH − TΔS fails when using 25 °C instead of 298 K or leaving ΔS as 0.1745 kJ K−1 mol−1 instead of converting to 174.5 J K−1 mol−1.',
    },
    {
      q: 'Q5(b)(ii)',
      page: 51,
      text: 'Copper(II) ligand-exchange equations lose marks when left unbalanced or when giving incorrect products such as [Cu(NH3)2(H2O)4]2+ or [Cu(NH3)6]2+.',
    },
    {
      q: 'Q8(a)(ii)',
      page: 52,
      text: 'Overlooking that the bromination takes place in the dark leads to describing side-chain substitution (C6H5CH2Br) instead of ring substitution (3-bromomethylbenzene).',
    },
  ],
  '9701_s25_42': [
    {
      q: 'Q2(d)(ii)',
      page: 55,
      text: 'Redox titration calculations frequently missed key factors: multiplying MnO4− moles by 5, multiplying by 6, converting grams to milligrams (×1000), or dividing by 2 for a single tablet.',
    },
    {
      q: 'Q3(c)',
      page: 55,
      text: 'Gibbs free energy calculations failed when inserting 273 K or 298 K instead of 723 K, or forgetting to multiply by 1000 to convert ΔS into J K−1 mol−1.',
    },
    {
      q: 'Q6(a)(ii)',
      page: 56,
      text: 'In benzene nitration, direct the ring arrow specifically to N of +NO2, exclude the sp3 carbon and its positive charge from the horseshoe, start the restoring arrow on the C–H bond, and end with H+ rather than H or ½H2.',
    },
    {
      q: 'Q6(f)(iii)',
      page: 57,
      text: 'Reacting salbutamol with SOCl2 substitutes only the aliphatic alcohol groups, leaving the phenolic –OH unchanged.',
    },
    {
      q: 'Q7(c)(ii)',
      page: 58,
      text: 'Polyamide repeat units must show exactly one unit with continuation bonds on both sides, display the amide link and all H atoms, and avoid placing oxygen inside the main chain as –N–O–C–.',
    },
  ],
  '9701_s25_43': [
    {
      q: 'Q3(a)(ii)',
      page: 60,
      text: 'In the Ksp solubility calculation for Cr(OH)3, setting [Cr3+] = x requires [OH−] = 3x, and the final solubility must be converted from mol dm−3 to g dm−3 as instructed.',
    },
    {
      q: 'Q3(b)(iii)',
      page: 61,
      text: 'Adding NaOH to a butanoic acid buffer converts some CH3CH2CH2COOH into CH3CH2CH2COONa; both acid and salt moles must be updated before finding the new pH.',
    },
    {
      q: 'Q4(b)',
      page: 61,
      text: 'Evaluating ΔG = ΔH − TΔS fails when using 25 °C instead of 298 K or leaving ΔS as 0.1745 kJ K−1 mol−1 instead of converting to 174.5 J K−1 mol−1.',
    },
    {
      q: 'Q5(b)(ii)',
      page: 61,
      text: 'Copper(II) ligand-exchange equations lose marks when left unbalanced or when giving incorrect products such as [Cu(NH3)2(H2O)4]2+ or [Cu(NH3)6]2+.',
    },
    {
      q: 'Q8(a)(ii)',
      page: 62,
      text: 'Overlooking that the bromination takes place in the dark leads to describing side-chain substitution (C6H5CH2Br) instead of ring substitution (3-bromomethylbenzene).',
    },
  ],
  '9701_s25_44': [
    {
      q: 'Q1(b)(i)',
      page: 64,
      text: 'Transition-metal ion electronic configurations fail when losing 3d electrons before 4s electrons, miscounting total electrons, or writing the neutral atom instead of the ion.',
    },
    {
      q: 'Q2(a)(iv)',
      page: 65,
      text: 'Evaluating ΔG = ΔH − TΔS breaks down when introducing sign errors on ΔH, inserting 25 °C instead of 298 K, or omitting division of ΔS by 1000.',
    },
    {
      q: 'Q3(a)(i)',
      page: 66,
      text: 'A solubility product expression for Ni(IO3)2 must exclude solid [Ni(IO3)2] and include the charges on the dissolved ions.',
    },
    {
      q: 'Q6(b)(ii)',
      page: 67,
      text: 'Elimination reactions must not be labelled condensation; condensation specifically joins two molecules together while losing a small molecule.',
    },
    {
      q: 'Q7(c)(ii)',
      page: 68,
      text: 'In the acyl chloride + alcohol mechanism, the intermediate carries –O+RH rather than –O+H2, and breaking the O–H bond directs electrons away from H rather than forming a hydride ion.',
    },
  ],
  '9701_s25_51': [
    {
      q: 'Q1(c)(i)',
      page: 69,
      text: 'Cooling water must enter the condenser at the bottom rather than the top to maintain effective condensation.',
    },
    {
      q: 'Q1(h)',
      page: 70,
      text: 'Separating-funnel layers depend on the relative densities of the solvents (ethoxyethane is less dense than water), not on the density of the dissolved organic product.',
    },
    {
      q: 'Q1(i)(i)',
      page: 70,
      text: 'Percentage yield requires first verifying that bromobenzene is the limiting reagent; moles of ethanal must be found from its given density and 3 cm3 volume rather than assumed from product moles.',
    },
    {
      q: 'Q2(c)(iv)',
      page: 71,
      text: 'Gradient calculations must use two points on the line of best fit spanning at least half its length and retain significant zeros (writing −0.0120, not −0.012).',
    },
    {
      q: 'Q2(d)',
      page: 71,
      text: 'The rate constant k follows from the gradient equal to −k ÷ 2.303 with the intercept (~1.53) as the constant—not the gradient value itself—and converting min−1 to s−1 divides by 60 rather than multiplying.',
    },
  ],
  '9701_s25_52': [
    {
      q: 'Q1(a)(ii)',
      page: 72,
      text: 'When making a standard solution, avoid pipettes or burettes for transferring into the volumetric flask (pre-rinsing discards solute), use a 500 cm3 flask rather than 250 cm3, and invert the stoppered flask rather than stirring.',
    },
    {
      q: 'Q1(f)',
      page: 73,
      text: 'Shaking the flask before sampling ensures each withdrawn aliquot is representative of the mixture so adsorption rate is unaffected—not to alter reaction rate or dissolve carbon.',
    },
    {
      q: 'Q1(g)(v)',
      page: 73,
      text: 'In a continuous experiment, a single anomalous point reflects withdrawing that sample at the wrong time; stopping or starting the stopwatch incorrectly would shift all subsequent points.',
    },
    {
      q: 'Q1(i)',
      page: 74,
      text: 'When testing agreement within a quoted 6.5% experimental error, compare against 6.5% of the experimental value rather than 6.5% of the data book value.',
    },
    {
      q: 'Q2(e)',
      page: 74,
      text: 'Measuring-cylinder percentage error uses a single reading uncertainty (half of 5 cm3, not doubled) divided by the measured volume (320 cm3), not the cylinder capacity (500 cm3).',
    },
  ],
  '9701_s25_53': [
    {
      q: 'Q1(c)(i)',
      page: 75,
      text: 'Cooling water must enter the condenser at the bottom rather than the top to maintain effective condensation.',
    },
    {
      q: 'Q1(h)',
      page: 76,
      text: 'Separating-funnel layers depend on the relative densities of the solvents (ethoxyethane is less dense than water), not on the density of the dissolved organic product.',
    },
    {
      q: 'Q1(i)(i)',
      page: 76,
      text: 'Percentage yield requires first verifying that bromobenzene is the limiting reagent; moles of ethanal must be found from its given density and 3 cm3 volume rather than assumed from product moles.',
    },
    {
      q: 'Q2(c)(iv)',
      page: 77,
      text: 'Gradient calculations must use two points on the line of best fit spanning at least half its length and retain significant zeros (writing −0.0120, not −0.012).',
    },
    {
      q: 'Q2(d)',
      page: 77,
      text: 'The rate constant k follows from the gradient equal to −k ÷ 2.303 with the intercept (~1.53) as the constant—not the gradient value itself—and converting min−1 to s−1 divides by 60 rather than multiplying.',
    },
  ],
  '9701_s25_54': [
    {
      q: 'Q1(b)(i)',
      page: 78,
      text: 'Holding the flask containing vaporised Y in boiling water for 3 minutes ensures the vapour equilibrates to 100 °C—not to finish evaporating liquid or drive a chemical reaction.',
    },
    {
      q: 'Q1(c)(i)',
      page: 79,
      text: 'For a 3-decimal-place balance (±0.0005 g per reading), a mass found by difference combines two readings for ±0.001 g total absolute uncertainty.',
    },
    {
      q: 'Q2(b)',
      page: 80,
      text: 'Do not heat hydrated Cu(NO3)2·3H2O to remove water before preparing a standard solution; dissolve the solid completely before transferring to a volumetric flask, then invert solely to homogenise.',
    },
    {
      q: 'Q2(c)',
      page: 80,
      text: 'Ions—not electrons—move across the salt bridge to maintain electrical neutrality, whereas electrons travel exclusively through the external circuit.',
    },
    {
      q: 'Q2(g)(iii)',
      page: 80,
      text: 'When calculating n from Nernst gradient = 2.303RT ÷ nF, n represents the electrons transferred in the redox process and must be interpreted as a whole number.',
    },
  ],

  // --- November 2025 (9701_w25) ---
  // Note: 9701_w25_41 (p. 54) and 9701_w25_51 (p. 70) had too few candidates for a meaningful report.
  '9701_w25_11': [
    {
      q: 'Q13',
      page: 1,
      text: 'Reading a strong acid–strong alkali titration curve requires matching equal concentrations with volumes: 20 cm3 of acid P neutralised by 10 cm3 of alkali Q requires a 2:1 ratio, such as 2HCl + Ba(OH)2 → BaCl2 + 2H2O.',
    },
    {
      q: 'Q29',
      page: 1,
      text: 'In a catalytic converter, NO2 is removed by reduction rather than oxidation, while unburnt hydrocarbons are oxidised to CO2 and H2O and carbon monoxide is oxidised to CO2.',
    },
    {
      q: 'Q33',
      page: 2,
      text: 'Each aldehyde group takes one [O] to give –COOH with no H2O formed, each primary alcohol takes two [O] forming H2O, and each secondary alcohol takes one [O] forming a ketone and H2O. Only two aldehyde groups plus one secondary alcohol uses three [O] and produces one H2O.',
    },
    {
      q: 'Q34',
      page: 2,
      text: 'Reacting propan-1-ol with sodium forms the alkoxide sodium propoxide (CH3CH2CH2O−Na+), not the carboxylate salt sodium propanoate (CH3CH2CO2−Na+).',
    },
    {
      q: 'Q39',
      page: 2,
      text: 'Comparing complete combustion products requires checking H2O:CO2 ratios from molecular formulae. C6H12O gives 6CO2 + 6H2O (equal moles), whereas C6H14O gives 6CO2 + 7H2O.',
    },
  ],
  '9701_w25_12': [
    {
      q: 'Q5',
      page: 3,
      text: 'Hybridisation conserves total orbital count: one s and three p orbitals form two sp hybrid orbitals and two unchanged p orbitals. In N2, the unchanged p orbitals form the two π bonds while sp orbitals form the σ bond and each lone pair.',
    },
    {
      q: 'Q16',
      page: 3,
      text: 'Although NO2 is more directly linked to acid rain, NO also contributes because it reacts with atmospheric oxygen to increase NO2 levels.',
    },
    {
      q: 'Q21',
      page: 4,
      text: 'Disproportionation stoichiometry is 3Cl2 → 5NaCl + NaClO3, not 1:1. Therefore 0.600 mol Cl2 produces 0.200 mol NaClO3, with a mass of 21.3 g.',
    },
    {
      q: 'Q22',
      page: 4,
      text: 'Only bromide and iodide reduce concentrated H2SO4; chloride does not reduce it, so NaCl + concentrated H2SO4 cannot produce chlorine gas.',
    },
    {
      q: 'Q38',
      page: 4,
      text: 'Reducing one mole of a nitrile requires two moles of H2, not one. Thus 0.500 g (0.00725 mol) of butanenitrile reacts with 0.0145 mol H2, occupying 348 cm3 at room conditions.',
    },
  ],
  '9701_w25_13': [
    {
      q: 'Q13',
      page: 5,
      text: 'Reading a strong acid–strong alkali titration curve requires matching equal concentrations with volumes: 20 cm3 of acid P neutralised by 10 cm3 of alkali Q requires a 2:1 ratio, such as 2HCl + Ba(OH)2 → BaCl2 + 2H2O.',
    },
    {
      q: 'Q29',
      page: 5,
      text: 'In a catalytic converter, NO2 is removed by reduction rather than oxidation, while unburnt hydrocarbons are oxidised to CO2 and H2O and carbon monoxide is oxidised to CO2.',
    },
    {
      q: 'Q33',
      page: 6,
      text: 'Each aldehyde group takes one [O] to give –COOH with no H2O formed, each primary alcohol takes two [O] forming H2O, and each secondary alcohol takes one [O] forming a ketone and H2O. Only two aldehyde groups plus one secondary alcohol uses three [O] and produces one H2O.',
    },
    {
      q: 'Q34',
      page: 6,
      text: 'Reacting propan-1-ol with sodium forms the alkoxide sodium propoxide (CH3CH2CH2O−Na+), not the carboxylate salt sodium propanoate (CH3CH2CO2−Na+).',
    },
    {
      q: 'Q39',
      page: 6,
      text: 'Comparing complete combustion products requires checking H2O:CO2 ratios from molecular formulae. C6H12O gives 6CO2 + 6H2O (equal moles), whereas C6H14O gives 6CO2 + 7H2O.',
    },
  ],
  '9701_w25_14': [
    {
      q: 'Q3',
      page: 7,
      text: 'Total final gas volume must include unreacted excess gas: 10 cm3 methanethiol reacts with 30 cm3 O2, leaving 30 cm3 O2 plus 10 cm3 CO2 and 10 cm3 SO2 for a 50 cm3 total.',
    },
    {
      q: 'Q5',
      page: 8,
      text: 'Group 15 hydrides have a lone pair so are not planar, and C3H6 (propene or cyclopropane) contains tetrahedral sp3 carbon(s) so is not planar. Ethene, CO2, and H2O each have all atoms in one plane.',
    },
    {
      q: 'Q25',
      page: 8,
      text: 'An alkene containing a C=C double bond is unsaturated and undergoes electrophilic addition, whereas an alkane such as CH3CH(CH3)CH2CH3 is a saturated hydrocarbon.',
    },
    {
      q: 'Q30',
      page: 8,
      text: 'Hydrolysis of primary 1-bromobutane with NaOH(aq) follows SN2 (direct OH− attack on Cδ+), not the SN1 carbocation pathway taken by tertiary 2-bromomethylpropane.',
    },
    {
      q: 'Q37',
      page: 8,
      text: 'Dilute HCl hydrolyses nitriles and esters to give ethanoic acid, but it does not oxidise aldehydes such as ethanal to ethanoic acid.',
    },
  ],
  '9701_w25_21': [
    {
      q: 'Q1(c)(i)',
      page: 9,
      text: 'Oxidation number of Cr in Cr2O72− is +6, not +7 or +12; wrong values invalidate explanations of why Cr is reduced to Cr3+.',
    },
    {
      q: 'Q1(c)(iv)',
      page: 10,
      text: 'Methanal is liquid at −30 °C due to permanent dipole–dipole intermolecular forces rather than hydrogen bonding, and comparisons must address forces between molecules—not breaking covalent bonds.',
    },
    {
      q: 'Q2(d)(ii)',
      page: 10,
      text: 'Thermal decomposition of Group 2 nitrates yields the metal oxide plus both NO2 and O2; omitting O2 or substituting N2 or CO2 is incorrect.',
    },
    {
      q: 'Q3(d)(ii)',
      page: 11,
      text: 'Multi-step enthalpy cycles fail when not incorporating all provided bond/enthalpy data to find ΔH for reaction 1 before evaluating ΔH2.',
    },
    {
      q: 'Q4(a)(iii)',
      page: 11,
      text: 'Alkene-forming elimination from a halogenoalkane requires ethanolic NaOH and heat (not aqueous NaOH), and equations must include both NaOH as reactant and H2O as product.',
    },
  ],
  '9701_w25_22': [
    {
      q: 'Q2(b)',
      page: 14,
      text: 'Explaining Period 3 melting points requires linking giant covalent silicon to breaking covalent bonds and simple molecular non-metals to intermolecular forces—not vice versa.',
    },
    {
      q: 'Q2(e)(iii)',
      page: 14,
      text: 'Evaluating pressure effects on equilibrium position must count only gaseous moles, not the total moles of reactants and products across all states.',
    },
    {
      q: 'Q3(d)(ii)',
      page: 14,
      text: 'Lower boiling points of branched alkane isomers depend on weaker intermolecular forces requiring less energy to overcome—not inductive effects or breaking covalent bonds.',
    },
    {
      q: 'Q4(a)(ii)',
      page: 15,
      text: 'In free-radical substitution propagation steps, step 1 produces HCl (not Cl2) and step 2 regenerates Cl• (not H•).',
    },
    {
      q: 'Q4(d)(iii)',
      page: 15,
      text: 'Calculating carbon count from M+ and [M+1]+ peak abundances breaks down when inverting the ratio (e.g. 4.7 ÷ 3.1 instead of using the 1.1% 13C factor).',
    },
  ],
  '9701_w25_23': [
    {
      q: 'Q1(c)(i)',
      page: 16,
      text: 'Oxidation number of Cr in Cr2O72− is +6, not +7 or +12; wrong values invalidate explanations of why Cr is reduced to Cr3+.',
    },
    {
      q: 'Q1(c)(iv)',
      page: 17,
      text: 'Methanal is liquid at −30 °C due to permanent dipole–dipole intermolecular forces rather than hydrogen bonding, and comparisons must address forces between molecules—not breaking covalent bonds.',
    },
    {
      q: 'Q2(d)(ii)',
      page: 17,
      text: 'Thermal decomposition of Group 2 nitrates yields the metal oxide plus both NO2 and O2; omitting O2 or substituting N2 or CO2 is incorrect.',
    },
    {
      q: 'Q3(d)(ii)',
      page: 18,
      text: 'Multi-step enthalpy cycles fail when not incorporating all provided bond/enthalpy data to find ΔH for reaction 1 before evaluating ΔH2.',
    },
    {
      q: 'Q4(a)(iii)',
      page: 18,
      text: 'Alkene-forming elimination from a halogenoalkane requires ethanolic NaOH and heat (not aqueous NaOH), and equations must include both NaOH as reactant and H2O as product.',
    },
  ],
  '9701_w25_24': [
    {
      q: 'Q1(a)(iii)',
      page: 20,
      text: 'Iodine vapour is purple, and hydrogen halides appear as steamy/white fumes only in moist air—not inside an enclosed dry container with no water present.',
    },
    {
      q: 'Q1(c)(i)',
      page: 21,
      text: 'Concentrated H2SO4 undergoes an acid-base reaction with chlorides even though no redox occurs, so claiming ‘no reaction’ or predicting green Cl2 gas is incorrect.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 21,
      text: 'Equilibrium Kc calculations fail when forgetting to divide equilibrium moles by volume, omitting the 1CO:2H2 stoichiometry, assuming 0.4 mol initial CH3OH instead of 0, or using mole fractions.',
    },
    {
      q: 'Q2(b)(iii)',
      page: 22,
      text: 'Only temperature changes the value of Kc; claiming Kc increases simply because the equilibrium shifts to the right is incorrect.',
    },
    {
      q: 'Q3(b)(iii)',
      page: 22,
      text: 'Comparing hydrolysis rates of 2-bromopropane and 2-chloropropane depends on C–X bond strength (not bond polarity or H–X bonds), and bonds are covalent—not ionic.',
    },
  ],
  '9701_w25_31': [
    {
      q: 'Q1(c)(iv)',
      page: 25,
      text: 'When finding the Mr of hydrated ethanedioic acid (COOH)2·xH2O, x is unknown so atomic masses cannot be summed to 90; divide mass per dm3 (6.20 g) by the concentration from (c)(iii).',
    },
    {
      q: 'Q1(d)',
      page: 25,
      text: 'Sulfuric acid FA 3 supplies H+ ions as a reactant in the redox titration—calling it a catalyst or buffer is incorrect.',
    },
    {
      q: 'Q2(a)',
      page: 25,
      text: 'Do not label heated residue as ‘FA 4’ after decomposition, always heat twice to confirm constant mass, and distinguish initial mass of FA 4 added from mass lost on heating.',
    },
    {
      q: 'Q3(a)(i)',
      page: 26,
      text: 'Cation/anion precipitation tests require first dissolving solid FA 5 in water, never adding solid straight to alkali or barium reagent; mass loss alone does not prove water of crystallisation, and H2SO4 invalidates sulfate tests.',
    },
    {
      q: 'Q3(c)(iii)',
      page: 28,
      text: 'Identifying the metal as Mn across FA 6–9 must be paired with the correct oxidation states in each compound, recognising purple FA 7 as oxidising KMnO4.',
    },
  ],
  '9701_w25_33': [
    {
      q: 'Q1(c)',
      page: 30,
      text: 'Graphs must distinguish ‘proportional’ from ‘directly proportional’ (a straight line passing through the origin), supported by drawing a line of best fit.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 30,
      text: 'Use the provided specific heat capacity c = 4.18 (not 4.2) and the mass of water—never the mass of solid—in q = mcΔT.',
    },
    {
      q: 'Q2(c)',
      page: 30,
      text: 'Finding an indirect enthalpy change requires selecting a valid complementary reaction for a Hess’s cycle rather than dehydration of a hydrated salt or enthalpy of formation.',
    },
    {
      q: 'Q3(a)(i)',
      page: 30,
      text: 'Record limewater testing as ‘white ppt.’ rather than ‘turns milky’, report ‘no change’ (not ‘turns purple’) for unchanged KMnO4, include excess reagent effects, and omit forbidden extra acid tests.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 31,
      text: 'Methanoic acid does not give a positive iodoform (triiodomethane) test, and identifying unknown organic compounds requires citing supporting experimental evidence.',
    },
  ],
  '9701_w25_34': [
    {
      q: 'Q1(b)(ii)',
      page: 33,
      text: 'Apply q = mcΔT using the 20 g mass of distilled water and supplied c = 4.18 kJ kg−1 K−1—never adding solid FB 2/FB 3 mass or substituting c = 4.2.',
    },
    {
      q: 'Q1(b)(iv)',
      page: 33,
      text: 'In Hess’s cycle calculations for NaHCO3, failing to both reverse the sign of ΔH2 and double it for the 2 mol of NaHCO3 in the equation causes wrong ΔH values.',
    },
    {
      q: 'Q2(c)(iii)',
      page: 34,
      text: 'Scaling errors arise from forgetting to multiply the 25 cm3 sample mass by 40 to get mass in 1 dm3, and forgetting to subtract from 17.20 when computing percentage purity.',
    },
    {
      q: 'Q3(a)(ii)',
      page: 34,
      text: 'When testing a sample containing carbonate for halide impurity, carbonate ions must be removed first before adding aqueous silver nitrate.',
    },
    {
      q: 'Q3(c)(i)',
      page: 34,
      text: 'When purple KMnO4(aq) is added to a colourless solution and decolourises, state ‘purple to colourless’ rather than ‘remaining colourless’.',
    },
  ],
  '9701_w25_35': [
    {
      q: 'Q1(c)(iv)',
      page: 37,
      text: 'When finding the Mr of hydrated ethanedioic acid (COOH)2·xH2O, x is unknown so atomic masses cannot be summed to 90; divide mass per dm3 (6.20 g) by the concentration from (c)(iii).',
    },
    {
      q: 'Q1(d)',
      page: 37,
      text: 'Sulfuric acid FA 3 supplies H+ ions as a reactant in the redox titration—calling it a catalyst or buffer is incorrect.',
    },
    {
      q: 'Q2(a)',
      page: 37,
      text: 'Do not label heated residue as ‘FA 4’ after decomposition, always heat twice to confirm constant mass, and distinguish initial mass of FA 4 added from mass lost on heating.',
    },
    {
      q: 'Q3(a)(i)',
      page: 38,
      text: 'Cation/anion precipitation tests require first dissolving solid FA 5 in water, never adding solid straight to alkali or barium reagent; mass loss alone does not prove water of crystallisation, and H2SO4 invalidates sulfate tests.',
    },
    {
      q: 'Q3(c)(iii)',
      page: 40,
      text: 'Identifying the metal as Mn across FA 6–9 must be paired with the correct oxidation states in each compound, recognising purple FA 7 as oxidising KMnO4.',
    },
  ],
  '9701_w25_36': [
    {
      q: 'Q1(a)',
      page: 42,
      text: 'Gravimetric heating tables lose marks by omitting the 4th balance reading, skipping calculated masses (especially mass lost), or confusing mass lost with the remaining residue.',
    },
    {
      q: 'Q2(c)(iii)',
      page: 43,
      text: 'Scaling titration results to concentration requires multiplying by 1000 ÷ 25; ignoring titration data in favour of the stated hydrated salt mass loses calculation marks.',
    },
    {
      q: 'Q2(d)',
      page: 43,
      text: 'Sulfuric acid is added in excess in the titration—arguing in terms of measurement uncertainties or calling the acid a catalyst ignores the stoichiometry.',
    },
    {
      q: 'Q3(a)(i)',
      page: 43,
      text: 'Describe colour fading to ‘colourless’ rather than ‘clear’ or ‘transparent’, test evolved gases (H2), and record temperature increases during exothermic reactions.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 44,
      text: 'After adding barium chloride/nitrate, confirm the identity of the precipitate by adding a named dilute acid and checking for effervescence before ruling out carbonate vs sulfate/sulfite.',
    },
  ],
  '9701_w25_37': [
    {
      q: 'Q1(c)(iv)',
      page: 46,
      text: 'When finding the Mr of hydrated ethanedioic acid (COOH)2·xH2O, x is unknown so atomic masses cannot be summed to 90; divide mass per dm3 (6.20 g) by the concentration from (c)(iii).',
    },
    {
      q: 'Q1(d)',
      page: 46,
      text: 'Sulfuric acid FA 3 supplies H+ ions as a reactant in the redox titration—calling it a catalyst or buffer is incorrect.',
    },
    {
      q: 'Q2(a)',
      page: 46,
      text: 'Do not label heated residue as ‘FA 4’ after decomposition, always heat twice to confirm constant mass, and distinguish initial mass of FA 4 added from mass lost on heating.',
    },
    {
      q: 'Q3(a)(i)',
      page: 47,
      text: 'Cation/anion precipitation tests require first dissolving solid FA 5 in water, never adding solid straight to alkali or barium reagent; mass loss alone does not prove water of crystallisation, and H2SO4 invalidates sulfate tests.',
    },
    {
      q: 'Q3(c)(iii)',
      page: 49,
      text: 'Identifying the metal as Mn across FA 6–9 must be paired with the correct oxidation states in each compound, recognising purple FA 7 as oxidising KMnO4.',
    },
  ],
  '9701_w25_38': [
    {
      q: 'Q1(a)',
      page: 51,
      text: 'Gravimetric heating tables lose marks by omitting the 4th balance reading, skipping calculated masses (especially mass lost), or confusing mass lost with the remaining residue.',
    },
    {
      q: 'Q2(c)(iii)',
      page: 52,
      text: 'Scaling titration results to concentration requires multiplying by 1000 ÷ 25; ignoring titration data in favour of the stated hydrated salt mass loses calculation marks.',
    },
    {
      q: 'Q2(d)',
      page: 52,
      text: 'Sulfuric acid is added in excess in the titration—arguing in terms of measurement uncertainties or calling the acid a catalyst ignores the stoichiometry.',
    },
    {
      q: 'Q3(a)(i)',
      page: 52,
      text: 'Describe colour fading to ‘colourless’ rather than ‘clear’ or ‘transparent’, test evolved gases (H2), and record temperature increases during exothermic reactions.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 53,
      text: 'After adding barium chloride/nitrate, confirm the identity of the precipitate by adding a named dilute acid and checking for effervescence before ruling out carbonate vs sulfate/sulfite.',
    },
  ],
  '9701_w25_42': [
    {
      q: 'Q2(c)',
      page: 56,
      text: 'A reaction that is first order in NO2 and first order in CH3CHO is overall second order, so it does not exhibit a constant half-life.',
    },
    {
      q: 'Q3(d)(iii)',
      page: 56,
      text: 'In the saturated Mn(OH)2 solubility calculation, [OH−] is twice [Mn2+]; omitting the factor of 2 gives the wrong solubility product result.',
    },
    {
      q: 'Q5(b)(i)',
      page: 57,
      text: 'The Nernst equation uses E° (not Ecell) and reads E = E° + (0.059/z)log([ox]/[red])—not multiplied by (0.059/z) or adding log separately.',
    },
    {
      q: 'Q8(e)',
      page: 59,
      text: 'Hot NaOH(aq) hydrolyses amide groups (–CONH2) as well as neutralising –COOH groups, forming –COO−Na+ at both functional sites.',
    },
    {
      q: 'Q9(h)',
      page: 59,
      text: 'Electron-withdrawing substituents deactivate the benzene ring during electrophilic substitution; describe them as ‘3,5-directing’, never as ‘activating the 3,5-positions’.',
    },
  ],
  '9701_w25_43': [
    {
      q: 'Q1(e)(i)',
      page: 61,
      text: 'In the Ksp expression for mercury(I) salt, writing (Hg2+) or (Hg+) instead of the dimeric ion, or omitting charges on ions inside concentration brackets, loses credit.',
    },
    {
      q: 'Q3(b)(i)',
      page: 61,
      text: 'Comparing Experiments 1 and 2 alone cannot equate the orders with respect to [I−] and [H2O2]; deduce the order in [I−] first, then use it to find [H2O2] and [H+], and include the rate equation.',
    },
    {
      q: 'Q4(b)(iii)',
      page: 62,
      text: 'Nernst equation errors include using z = 1 instead of z = 2 (giving −0.80 V) or inverting the concentration ratio to log(1 ÷ 0.25) (giving −0.74 V).',
    },
    {
      q: 'Q7(d)(i)',
      page: 63,
      text: 'In diazonium ions, place the positive charge on the inner nitrogen bonded to benzene—never on the terminal N—and draw azo coupling products with –N=N– rather than –N≡N–.',
    },
    {
      q: 'Q8(d)(ii)',
      page: 64,
      text: 'In nucleophilic acyl substitution, include the lone pair on water O and the C=O dipole; in the intermediate, direct the arrow from O− into the C–O bond (not to C) and from the C–Br bond (not C) to Br.',
    },
  ],
  '9701_w25_44': [
    {
      q: 'Q2(d)(ii)',
      page: 66,
      text: 'Explaining why the second electron affinity is endothermic requires mentioning repulsion between the negative ion and the electron being gained—general ‘electron–electron repulsion’ also occurs in the first electron affinity.',
    },
    {
      q: 'Q4(c)(iii)',
      page: 67,
      text: 'Explaining the high activation energy of the uncatalysed S2O82− + I− reaction requires specifically citing repulsion between negative ions.',
    },
    {
      q: 'Q5(c)(iii)',
      page: 67,
      text: 'In benzene electrophilic substitution, start the ring arrow on the delocalised circle (not inside it or on a hexagon line), target the C+ atom, and span the Wheland horseshoe across exactly 5 carbons excluding the sp3 carbon.',
    },
    {
      q: 'Q8(b)(ii)',
      page: 68,
      text: 'A molecule with n = 3 chiral centres has 2^3 = 8 optical isomers, not 3.',
    },
    {
      q: 'Q8(c)',
      page: 68,
      text: 'Hydrolysis conditions here cleave the amide link, the cyclic ester link, and the nitrile group; check the mark allocation to avoid leaving one reactive group unhydrolysed.',
    },
  ],
  '9701_w25_52': [
    {
      q: 'Q1(b)',
      page: 71,
      text: 'Preparing a standard solution requires rinsing the beaker into the volumetric flask, never using a pipette/burette to transfer the solution, filling only to the graduation mark with distilled water, and inverting to homogenise.',
    },
    {
      q: 'Q1(c)(i)',
      page: 72,
      text: 'Sealing the flask with a bung limits atmospheric oxygen entry that would oxidise Fe2+ ions—no gas is formed in the reaction, so claiming it traps gas products is incorrect.',
    },
    {
      q: 'Q1(d)(ii)',
      page: 72,
      text: 'Percentage error of a titre uses 2 × 0.05 = 0.10 cm3 in the numerator because two burette readings are required, not a single ±0.05 cm3 reading.',
    },
    {
      q: 'Q1(e)(ii)',
      page: 72,
      text: 'Finding [Fe3+(aq)] at equilibrium requires using the equilibrium balance expression rather than equating [Fe3+(aq)] directly to [Ag+(aq)].',
    },
    {
      q: 'Q2(e)(iv)',
      page: 74,
      text: 'Residual water trapped in the BaSO4 residue inflates the apparent residue mass and therefore gives an overestimated SO42−(aq) concentration—not a diluted, lower value.',
    },
  ],
  '9701_w25_53': [
    {
      q: 'Q1(b)(ii)',
      page: 75,
      text: 'Barium as a Group 2 metal forms only Ba2+ and cannot be oxidised further; chromate ions react with Ba2+ to precipitate an insoluble salt rather than oxidising it.',
    },
    {
      q: 'Q1(c)(ii)',
      page: 76,
      text: 'Each burette reading has an uncertainty of ±0.05 cm3 (not ±0.005 cm3), doubled for two readings per titre when computing maximum percentage error.',
    },
    {
      q: 'Q1(d)(ii)',
      page: 76,
      text: 'After applying the 1:2 BaCl2:AgNO3 ratio to get moles in 20 cm3, scale up by 250 ÷ 20 to obtain total moles in the 250 cm3 solution.',
    },
    {
      q: 'Q2(b)(ii)',
      page: 76,
      text: 'The dependent variable is the directly measured effusion time, not the derived rate of effusion plotted on the y-axis.',
    },
    {
      q: 'Q2(g)(ii)',
      page: 77,
      text: 'An average mixture molar mass (16.7–17.4) exceeding methane’s (16) implies heavier other gases (>17.4)—not a gas with Mr equal to 17.4 − 16 = 1.4 such as hydrogen.',
    },
  ],
  '9701_w25_54': [
    {
      q: 'Q1(b)',
      page: 78,
      text: 'Standard-solution descriptions must explicitly name a ‘100 cm3 volumetric flask’ and state that the stoppered flask is inverted several times after topping up to 100 cm3 with distilled water.',
    },
    {
      q: 'Q1(f)(iii)',
      page: 79,
      text: 'Dilution scaling must use the initial 250 cm3 sample volume of solution Z—using the 500 cm3 flask volume halves the correct final answer.',
    },
    {
      q: 'Q2(b)',
      page: 79,
      text: 'When three decimal places are requested, retain trailing zeros (0.120, not 0.12) to show the required measurement precision.',
    },
    {
      q: 'Q2(c)(ii)',
      page: 79,
      text: 'Explaining an anomalous mass reading requires linking directly to the experiment (reading taken before 200 s) using values from the graph.',
    },
    {
      q: 'Q2(d)',
      page: 79,
      text: 'Calculate the gradient using two points on the line of best fit spanning over half its length, reading to the nearest half square (0.0025 g)—not table points that miss the line.',
    },
  ],

  // --- March 2024 (9701_m24) ---
  '9701_m24_12': [
    {
      q: 'Q9',
      page: 1,
      text: 'Hess’s law combustion calculations from enthalpies of formation must multiply every species’ enthalpy of formation by 2 when the target equation contains 2 mol of C2H6 rather than 1 mol.',
    },
    {
      q: 'Q22',
      page: 2,
      text: 'NO2 evolved from nitrate decomposition is an acidic gas, so it changes Universal Indicator from green to red.',
    },
    {
      q: 'Q25',
      page: 2,
      text: 'A C=C double bond inside a non-planar six-membered ring (as in cholesterol) cannot show cis/trans isomerism because the alternative isomer cannot form without structural changes.',
    },
    {
      q: 'Q27',
      page: 2,
      text: 'Neither the diol formed from but-2-ene with cold dilute acidified KMnO4 nor ethanoic acid contains an aldehyde or ketone group.',
    },
    {
      q: 'Q33',
      page: 2,
      text: 'Testing with alkaline I2(aq) distinguishes ethanol (forms a yellow solid) from propanal (does not react), whereas pairs where both react or neither reacts give identical observations.',
    },
  ],
  '9701_m24_22': [
    {
      q: 'Q1(e)',
      page: 4,
      text: 'Final scaling steps are frequently missed in titration calculations—omitting ×40 to scale a 25 cm3 aliquot to 1 dm3 or ×10 (1000 ÷ 100) for concentration.',
    },
    {
      q: 'Q2(a)',
      page: 4,
      text: 'Aqueous NaCl is neutral (pH 7); writing NaCl + H2O → HCl + NaOH as a hydrolysis equation is incorrect.',
    },
    {
      q: 'Q2(d)(i)',
      page: 4,
      text: 'Mechanism curly arrows must be double-headed and originate from a specific bond centre or electron pair (not loosely from a negative charge), and partial dipoles must not be written as full formal charges.',
    },
    {
      q: 'Q3(c)(iii)',
      page: 5,
      text: 'When a question highlights ‘rate’, discussing equilibrium yield or position earns no credit; collision-theory explanations must specify collision frequency (per unit time), not just number of collisions.',
    },
    {
      q: 'Q4(c)(ii)',
      page: 6,
      text: 'Confirming an ester via IR requires more than a single absorption inside the overlapping 1710–1750 cm−1 C=O window; corroborate using the C–O stretch and absence of an O–H stretch, and assign each band to a bond.',
    },
  ],
  '9701_m24_33': [
    {
      q: 'Q1(a)',
      page: 7,
      text: 'Rate experiments require keeping total solution volume constant across runs, recording times to the nearest whole second (not 39.0 s), and giving rate units as s−1.',
    },
    {
      q: 'Q2(b)(i)',
      page: 8,
      text: 'Energy-change calculations go wrong by adding solid FA 4 mass to the water mass, substituting c = 4.2 or 4.81 instead of the supplied value, or adding 273 to ΔT.',
    },
    {
      q: 'Q2(b)(iii)',
      page: 8,
      text: 'Molar enthalpy calculations must divide energy by the moles of the limiting reagent—not the reagent in excess or the sum of moles of FA 3 and FA 4.',
    },
    {
      q: 'Q3(a)',
      page: 9,
      text: 'Report unchanged KMnO4 as ‘remains purple’ or ‘no change’ (never ‘stays colourless’ or ‘goes purple’), write effervescence instead of ‘gas evolved’, and avoid forbidden extra acid tests.',
    },
    {
      q: 'Q3(b)(ii)',
      page: 9,
      text: 'Confirming CO2 with limewater requires recording formation of a white precipitate—‘turns milky’ or ‘cloudy’ is not accepted.',
    },
  ],
  '9701_m24_42': [
    {
      q: 'Q1(a)(ii)',
      page: 10,
      text: 'Questions targeting thermodynamic feasibility via entropy must be answered using entropy changes rather than lattice and hydration energies.',
    },
    {
      q: 'Q1(d)(i)',
      page: 11,
      text: 'Writing K+(aq) + e− → K(s) overlooks that the electrolysis takes place in an aqueous solution.',
    },
    {
      q: 'Q2(b)(iii)',
      page: 11,
      text: 'An increase in Kw at 30 °C does not make water alkaline; calculate [OH−] in the neutral solution and compare it to [H+] at pH 7.',
    },
    {
      q: 'Q5(a)(ii)',
      page: 13,
      text: 'In electrophilic aromatic substitution, include step 1’s curly arrow, exclude the sp3 carbon and positive charge from the horseshoe, start the restoring arrow on the C–H bond (not H), and form H+ rather than HCl.',
    },
    {
      q: 'Q6(b)(iii)',
      page: 14,
      text: 'Reduction here converts both the carboxylic acid to a primary alcohol and the amide to an amine; leaving either functional group unreduced loses credit.',
    },
  ],
  '9701_m24_52': [
    {
      q: 'Q1(a)',
      page: 15,
      text: 'Weighing by difference means recording the boat plus solid before transfer followed by the boat plus any residual solid after transfer—not weighing an empty boat first.',
    },
    {
      q: 'Q1(b)',
      page: 15,
      text: 'When preparing a standard solution, always rinse the beaker into the volumetric flask and never transfer the solution with a burette or volumetric pipette, which leaves solute behind.',
    },
    {
      q: 'Q1(h)(iv)',
      page: 16,
      text: 'Half a burette graduation is ±0.05 cm3 (not ±0.005 cm3), and the percentage error working must explicitly show (0.05 × 2) for the two readings forming a titre.',
    },
    {
      q: 'Q2(b)',
      page: 17,
      text: 'Quenching 2.00 cm3 of reaction mixture in 150 cm3 of iced water slows the reaction for two distinct reasons: lowering temperature and drastically reducing reactant concentration by dilution.',
    },
    {
      q: 'Q2(c)(i)',
      page: 17,
      text: 'Volume data must first subtract the 11.40 cm3 of NaOH neutralising the H+ catalyst from every titre reading before calculating Vt and V∞ − Vt.',
    },
  ],
};

/**
 * Returns verified ER traps for a given paper if indexed, otherwise undefined.
 */
export function getVerifiedErTraps(paperId: string): ErTrap[] | undefined {
  return ER_TRAPS[paperId];
}
