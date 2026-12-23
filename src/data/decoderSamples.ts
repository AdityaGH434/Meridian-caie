import type { DecoderSample } from '../types/caie';

export const DECODER_SAMPLES: DecoderSample[] = [
  {
    id: 'sample-sn2',
    subject: '9701',
    paperCode: '9701/22/M/J/24 Q1(b)',
    topicId: '9701-15',
    title: 'Nucleophilic Substitution (SN2) Mechanism',
    marksAvailable: 4,
    questionText:
      'Draw and explain the SN2 mechanism for 1-bromopropane reacting with warm aqueous NaOH, including dipoles, lone pairs, and curly arrows.',
    markSchemeText:
      'M1: Cδ+–Brδ- dipole on C–Br bond. M2: Curly arrow from lone pair on O of OH- to C atom. M3: Curly arrow from C–Br bond to Br atom. A1: Products propan-1-ol and Br-.',
    studentAnswer:
      'OH- attacks the carbon of 1-bromopropane with a curly arrow from the H of OH- to the carbon. Then Br leaves because the C-Br bond breaks and makes propan-1-ol.',
    sampleAnalysis: {
      marksAwarded: 1,
      marksAvailable: 4,
      detectedTopicId: '9701-15',
      examinerSummary:
        'Missing dipole labels, misdirected nucleophilic arrow origin, and incomplete leaving-group notation capped this response at 1/4.',
      markBreakdown: [
        { code: 'M1', awarded: false, reason: 'Partial charges Cδ+ and Brδ- were omitted from the C–Br bond.' },
        { code: 'M2', awarded: false, reason: 'Curly arrow must originate from the lone pair on the oxygen atom of OH-, not the hydrogen atom.' },
        { code: 'M3', awarded: false, reason: 'No curly arrow shown starting on the C–Br bond pointing to the Br atom.' },
        { code: 'A1', awarded: true, reason: 'Final organic product propan-1-ol correctly identified (benefit of the doubt, though Br- should also be stated).' },
      ],
      keywordAudit: [
        { term: 'propan-1-ol', status: 'accepted', note: 'Correct organic product named.' },
        { term: 'dipole (Cδ+–Brδ-)', status: 'missing', note: 'Required to justify electrophilic carbon.' },
        { term: 'lone pair on oxygen', status: 'missing', note: 'Mandatory origin of the nucleophilic attack arrow.' },
        { term: 'curly arrow C–Br → Br', status: 'missing', note: 'Explicit heterolytic fission must be drawn.' },
        { term: 'Br- leaving group', status: 'missing', note: 'Show full inorganic product alongside the alcohol.' },
      ],
      rejectionReason:
        'In 9701/22/M/J/24, examiners strictly penalised students who drew the curly arrow from the H atom or minus sign on the wrong side of OH-. Cambridge only awards M2 when the tail touches the lone pair on O.',
      modelAnswer:
        'Label Cδ+ and Brδ- on the C–Br bond of 1-bromopropane. Draw a curly arrow from the lone pair on the oxygen atom of :OH- to the Cδ+ carbon atom (backside attack). Simultaneously draw a curly arrow from the C–Br bond directly onto the Brδ- atom, showing heterolytic fission. The reaction yields propan-1-ol (CH3CH2CH2OH) and a bromide ion (:Br-).',
      isSample: true,
    },
  },
  {
    id: 'sample-econ-ped',
    subject: '9708',
    paperCode: '9708/22/M/J/24 Q2(a)',
    topicId: '9708-2',
    title: 'PED & Long-Run Pricing Strategy',
    marksAvailable: 6,
    questionText:
      'Explain why price elasticity of demand (PED) usually becomes more elastic over time and explain the impact on a firm’s total revenue if it keeps prices high.',
    markSchemeText:
      'B1: Define PED as %ΔQd / %ΔP, ceteris paribus. M1: More close substitutes and time to break habits. A1: Elastic demand (>1) means higher price lowers total revenue.',
    studentAnswer:
      'PED is the change in demand over change in price. Over time people find cheaper goods elsewhere so demand becomes elastic. If a firm keeps price high, people leave and sales fall.',
    sampleAnalysis: {
      marksAwarded: 2,
      marksAvailable: 6,
      detectedTopicId: '9708-2',
      examinerSummary:
        'Good economic intuition, but informal phrasing omits percentage terms, ceteris paribus, and explicit total revenue mechanics.',
      markBreakdown: [
        { code: 'B1', awarded: false, reason: 'Missing "percentage change" and "ceteris paribus" in the PED definition.' },
        { code: 'M1', awarded: true, reason: 'Identifies consumers switching to substitutes over time.' },
        { code: 'A1', awarded: true, reason: 'Recognises falling quantity demanded at higher prices, though total revenue direction is vague.' },
      ],
      keywordAudit: [
        { term: 'close substitutes', status: 'accepted', note: 'Credited as a valid long-run elasticity factor.' },
        { term: 'ceteris paribus', status: 'missing', note: 'Required precision condition in 9708 definitions.' },
        { term: 'percentage change', status: 'missing', note: 'Raw "change in demand" fails AO1.' },
        { term: 'total revenue (P × Q)', status: 'missing', note: 'Distinguish falling sales volume from falling total revenue.' },
        { term: 'inelastic vs elastic (|PED| > 1)', status: 'missing', note: 'Quantify why %ΔQd exceeds %ΔP.' },
      ],
      rejectionReason:
        'Cambridge examiners warn that writing "sales fall" is not equivalent to "total revenue falls". If demand is inelastic, sales volume falls yet total revenue still rises.',
      modelAnswer:
        'PED measures the responsiveness of quantity demanded to a change in price (%ΔQd / %ΔP), ceteris paribus. Over time, demand becomes more price elastic (|PED| > 1) because consumers have time to locate close substitutes, alter habits, and exit fixed contracts. Consequently, keeping prices high causes a proportionally larger fall in quantity demanded than the rise in price, reducing the firm’s total revenue (P × Q).',
      isSample: true,
    },
  },
  {
    id: 'sample-phys-units',
    subject: '9702',
    paperCode: '9702/22/M/J/24 Q1(a)',
    topicId: '9702-1',
    title: 'SI Base Units of Viscosity (η)',
    marksAvailable: 3,
    questionText:
      'Using F = 6πηrv, find the SI base units of the viscosity coefficient η.',
    markSchemeText:
      'M1: [F] = kg m s-2. M2: Rearrange η = F/(6πrv) and substitute r in m, v in m s-1. A1: kg m-1 s-1.',
    studentAnswer:
      'η = F / 6πrv = N / (m * m/s) = N s m-2 = Pa s.',
    sampleAnalysis: {
      marksAwarded: 1,
      marksAvailable: 3,
      detectedTopicId: '9702-1',
      examinerSummary:
        'Algebraic rearrangement is correct, but the final answer stops at derived units (Pa s) rather than SI base units.',
      markBreakdown: [
        { code: 'M1', awarded: false, reason: 'Force F was left as N instead of decomposing into kg m s-2.' },
        { code: 'M2', awarded: true, reason: 'Correct algebraic rearrangement and substitution of m and m s-1.' },
        { code: 'A1', awarded: false, reason: 'Final answer must be strictly kg m-1 s-1, not Pa s or N s m-2.' },
      ],
      keywordAudit: [
        { term: 'rearrangement F / (6πrv)', status: 'accepted', note: 'Correct subject isolation.' },
        { term: 'kg m s-2', status: 'missing', note: 'Decompose Newton into SI base units.' },
        { term: '6π dimensionless', status: 'missing', note: 'Briefly state constants have no units.' },
        { term: 'kg m-1 s-1', status: 'missing', note: 'Mandatory final base unit expression.' },
      ],
      rejectionReason:
        'Stopping at "Pa s" is the single most common error on 9702 Paper 2 Question 1. Derived units (N, J, Pa, W, C) do not earn A1 when the prompt says "SI base units".',
      modelAnswer:
        '6π is dimensionless. Substituting SI base units: [F] = kg m s-2, [r] = m, and [v] = m s-1. Therefore [η] = (kg m s-2) / (m × m s-1) = kg m-1 s-1.',
      isSample: true,
    },
  },
];
