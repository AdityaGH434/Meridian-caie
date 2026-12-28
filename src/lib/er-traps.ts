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
};

/**
 * Returns verified ER traps for a given paper if indexed, otherwise undefined.
 */
export function getVerifiedErTraps(paperId: string): ErTrap[] | undefined {
  return ER_TRAPS[paperId];
}
