import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Economics (9708) 2026–2028 Syllabus (Version 2)
 * A2 Microeconomics — Topics 7 & 8:
 *   7. The price system and the microeconomy (7.1–7.8)
 *   8. Government microeconomic intervention (8.1–8.3)
 * Strictly A2 Level only — zero AS-only duplicates.
 */
export const ECONOMICS_9708_A2_NOTES_MICRO: Record<string, SyllabusSubtopicNote[]> = {
  '9708-7': [
    {
      code: '7.1',
      title: 'Utility',
      summary:
        'Marginal utility theory models rational consumer choice using cardinal satisfaction units (utils) to derive the downward-sloping individual demand curve.',
      definitions: [
        {
          term: 'Total utility (TU)',
          text: 'The total satisfaction gained by a consumer from consuming a given quantity of a good or service over a period of time.',
          keywords: ['total satisfaction', 'given quantity', 'period of time'],
        },
        {
          term: 'Marginal utility (MU)',
          text: 'The extra (additional) satisfaction gained from consuming one additional unit of a good or service.',
          keywords: ['extra', 'additional satisfaction', 'one additional unit'],
        },
        {
          term: 'Law of diminishing marginal utility',
          text: 'As a consumer consumes additional units of a good within a given time period, the marginal utility derived from each extra unit eventually declines, ceteris paribus.',
          keywords: ['additional units', 'marginal utility', 'declines', 'ceteris paribus'],
        },
      ],
      equations: [
        { label: 'Marginal utility', expr: 'MU = ΔTU / ΔQ', note: 'TU is maximised when MU = 0', example: 'TU rises from 30 to 42 when Q increases from 2 to 3 ⇒ MU = (42 − 30) / 1 = 12 utils.' },
        { label: 'Equi-marginal principle', expr: 'MU_A / P_A = MU_B / P_B = MU_n / P_n', note: 'Last $1 spent on every good yields equal extra satisfaction', example: 'MU_A/P_A = 40/$4 = 10 > MU_B/P_B = 30/$5 = 6 ⇒ shift spending from B to A.' },
        { label: 'Single-good optimum', expr: 'MU = P', note: 'In money terms, consumer buys until MU equals price', example: 'If P = $5, buy unit 3 if MU₃ = $7 (> $5), but stop before unit 4 if MU₄ = $4 (< $5).' },
      ],
      points: [
        'Worked equi-marginal example: suppose MU_A = 40, P_A = $4 (MU/P = 10 utils/$) and MU_B = 30, P_B = $5 (MU/P = 6 utils/$). Since 10 > 6, the rational consumer reallocates spending FROM B TO A until MU_A falls and MU_B rises so both ratios equalise.',
        'Deriving the individual demand curve: starting at MU_A/P_A = MU_B/P_B, if P_A falls, then MU_A/P_A > MU_B/P_B → consumer buys MORE of A until MU_A declines back to equilibrium → higher Qd at lower P = downward-sloping demand curve.',
        'Paper 4 evaluation (limitations): utility is subjective/unmeasurable in utils; assumes perfect information, rational optimising behaviour, constant tastes, ceteris paribus, and ignores behavioural biases/habit/peer effects and imperfect divisibility of goods.',
      ],
    },
    {
      code: '7.2',
      title: 'Indifference curves and budget lines',
      summary:
        'Indifference curve analysis removes the need to measure utility numerically (ordinal ranking). Decomposing a price change into substitution effect (SE) and income effect (IE) explains normal, inferior, and Giffen goods.',
      definitions: [
        {
          term: 'Indifference curve (IC)',
          text: 'A curve showing all combinations of two goods that yield the same total level of satisfaction (utility) to a consumer.',
          keywords: ['all combinations', 'two goods', 'same total level of satisfaction'],
        },
        {
          term: 'Marginal rate of substitution (MRS)',
          text: 'The rate at which a consumer is willing to give up good Y for one extra unit of good X while remaining on the same indifference curve (the slope of the IC).',
          keywords: ['willing to give up', 'one extra unit', 'same indifference curve'],
        },
        {
          term: 'Budget line',
          text: 'A line showing all maximum combinations of two goods a consumer can purchase with a given money income and given market prices.',
          keywords: ['maximum combinations', 'given money income', 'given market prices'],
        },
      ],
      equations: [
        { label: 'Budget constraint', expr: 'P_X · X + P_Y · Y = Income', note: 'Slope = −P_X / P_Y', example: 'P_X = $4, P_Y = $5, Income = $40 ⇒ 4X + 5Y = 40 (e.g. 5 of X and 4 of Y; slope = −0.8).' },
        { label: 'Consumer equilibrium (tangency)', expr: 'MRS = P_X / P_Y  (i.e. MU_X / MU_Y = P_X / P_Y)', note: 'Highest reachable IC tangent to budget line', example: 'With P_X = $4 and P_Y = $5, tangency occurs where MRS = 4 / 5 = 0.8.' },
      ],
      table: {
        caption: 'Decomposition of a FALL in the price of good X (real income rises)',
        headers: ['Good type', 'Substitution effect (SE)', 'Income effect (IE)', 'Net price effect (Qd)'],
        rows: [
          ['Normal good', '+ (buy more X, relatively cheaper)', '+ (higher real income → buy more X)', 'Strongly + (Q₂ > Xₛ > X₁)'],
          ['Inferior (non-Giffen) good', '+ (buy more X)', '− (higher real income → buy less X)', '+ (SE outweighs IE: Xₛ > Q₂ > X₁)'],
          ['Giffen good', '+ (buy more X)', '−− (strong negative IE dominates)', '− (Q₂ < X₁; upward-sloping D!)'],
        ],
      },
      points: [
        'Properties of ICs: slope downward (more of both raises utility), convex to origin (diminishing MRS), higher ICs = higher utility, never intersect (transitivity of preferences).',
        'Budget line shifts: parallel outward shift = higher nominal income (or equal % fall in both prices); pivot outward along X-axis = fall in P_X only.',
        'Diagrammatic method to isolate SE and IE: draw an imaginary parallel budget line BL* (with the NEW price ratio slope) tangent to the ORIGINAL indifference curve IC₁. Move along IC₁ (X₁ → Xₛ) = SE; jump to IC₂ (Xₛ → X₂) = IE.',
        'Paper 4 evaluation: real consumers buy thousands of goods (not 2), face imperfect information, bounded rationality, switching costs, and changing preferences; Giffen goods are extremely rare empirically.',
        'Examiner trap: For Giffen goods, the negative income effect must OUTWEIGH the positive substitution effect — never confuse an ordinary inferior good with a Giffen good!',
      ],
      diagramIds: ['econ-a2-indifference-budget'],
    },
    {
      code: '7.3',
      title: 'Efficiency and market failure',
      summary:
        'Economic efficiency has static (productive, allocative, Pareto) and dynamic dimensions. Market failure occurs whenever free-market outcomes violate efficiency conditions.',
      definitions: [
        {
          term: 'Productive efficiency',
          text: 'Producing a given output at the lowest possible average cost (minimum point on ATC in the firm; on the PPC boundary in the economy).',
          keywords: ['lowest possible average cost', 'minimum point on ATC', 'PPC boundary'],
        },
        {
          term: 'Allocative efficiency',
          text: 'Allocating scarce resources to produce the exact combination of goods most desired by consumers, where price equals marginal cost (P = MC, or MSB = MSC).',
          keywords: ['most desired by consumers', 'price equals marginal cost', 'P = MC'],
        },
        {
          term: 'Pareto optimality',
          text: 'A resource allocation in which it is impossible to make anyone better off without making at least one other person worse off.',
          keywords: ['impossible', 'better off', 'worse off'],
        },
        {
          term: 'Dynamic efficiency',
          text: 'Efficiency achieved over time through investment, innovation, and R&D that lower long-run production costs and improve product quality.',
          keywords: ['over time', 'investment', 'innovation', 'R&D'],
        },
        {
          term: 'Market failure',
          text: 'A situation where the free market mechanism fails to allocate scarce resources efficiently, resulting in deadweight welfare loss.',
          keywords: ['free market mechanism fails', 'efficiently', 'deadweight welfare loss'],
        },
      ],
      points: [
        'X-inefficiency: occurs when a firm operates ABOVE its minimum possible average cost curve due to slack, weak competition, or managerial complacency (common in protected monopolies).',
        'Reasons for market failure (7.3.6): imperfect competition/monopoly power, externalities (MSC ≠ MPC / MSB ≠ MPB), public goods (free-rider problem), merit/demerit goods & asymmetric information, factor immobility, and extreme inequality.',
        'Examiner trap: Productive efficiency (P = min ATC) does NOT imply allocative efficiency (P = MC), and dynamic efficiency requires supernormal profits for R&D — which clashes with static perfect competition!',
      ],
    },
    {
      code: '7.4',
      title: 'Private costs and benefits, externalities and social costs and benefits',
      summary:
        'Externalities drive a wedge between private and social costs/benefits, causing free-market output (MPC = MPB) to diverge from socially optimal output (MSC = MSB).',
      equations: [
        { label: 'Social cost identities', expr: 'SC = PC + EC  |  MSC = MPC + MEC', note: 'MEC = marginal external cost (spillover harm to third parties)', example: 'MPC = $20/unit, pollution MEC = $6/unit ⇒ MSC = $20 + $6 = $26/unit.' },
        { label: 'Social benefit identities', expr: 'SB = PB + EB  |  MSB = MPB + MEB', note: 'MEB = marginal external benefit (spillover gain to third parties)', example: 'MPB = $15/unit, spillover MEB = $5/unit ⇒ MSB = $15 + $5 = $20/unit.' },
        { label: 'Social optimum condition', expr: 'MSB = MSC', note: 'Free market ignores MEC/MEB and settles at MPB = MPC', example: 'Socially optimal output is where MSB = MSC = $18 (smaller Q than MPB = MPC if MEC > 0).' },
      ],
      table: {
        caption: 'Four types of externality & market outcome',
        headers: ['Type', 'Wedge', 'Market vs optimum', 'Example'],
        rows: [
          ['Negative production', 'MSC > MPC', 'Over-produced (Qₘ > Q*)', 'Factory air/water pollution.'],
          ['Positive production', 'MSC < MPC', 'Under-produced (Qₘ < Q*)', 'Firm-funded worker training / R&D spillover.'],
          ['Negative consumption', 'MSB < MPB', 'Over-consumed (Qₘ > Q*)', 'Smoking, alcohol, congested driving.'],
          ['Positive consumption', 'MSB > MPB', 'Under-consumed (Qₘ < Q*)', 'Vaccinations, education, public transit.'],
        ],
      },
      points: [
        'Deadweight welfare loss (DWL) triangle rule: always point the tip of the shaded DWL triangle strictly TOWARDS the socially optimal output Q* (where MSB = MSC)!',
        'Asymmetric information: one party in a transaction holds more/better information than the other (e.g. used-car seller vs buyer), causing adverse selection. Moral hazard: after a contract/insurance is agreed, one party takes greater risks because the other bears the cost.',
        'Cost–benefit analysis (CBA): evaluates public projects by estimating total social benefits (PB + EB) vs total social costs (PC + EC), using shadow pricing for non-market items (e.g. value of saved time or clean air). (Net present value calculation is NOT required at A2.)',
        'Paper 4 evaluation: valuing external costs/benefits is inherently subjective and imprecise; shadow prices can be manipulated politically, leading to government failure.',
      ],
      diagramIds: ['econ-externalities-dwl'],
    },
    {
      code: '7.5',
      title: 'Types of cost, revenue and profit, short-run and long-run production',
      summary:
        'Connect short-run diminishing marginal returns directly to U-shaped SR cost curves, and long-run returns to scale directly to the LRAC envelope curve.',
      equations: [
        { label: 'Product curves', expr: 'AP = TP / L  |  MP = ΔTP / ΔL', note: 'Diminishing returns begin when MP starts falling', example: 'L = 4 gives TP = 40 (AP = 10); L = 5 gives TP = 45 ⇒ AP = 9, MP = 5.' },
        { label: 'Short-run cost identities', expr: 'TC = TFC + TVC  |  ATC = AFC + AVC  |  MC = ΔTC / ΔQ', note: 'MC = ΔTVC / ΔQ since TFC is fixed', example: 'Q = 5: TFC $100 + TVC $150 = $250 (ATC $50); Q = 6: TC $290 ⇒ MC = $40.' },
        { label: 'Revenue curves', expr: 'TR = P × Q  |  AR = TR / Q (= P)  |  MR = ΔTR / ΔQ', note: 'TR max when MR = 0 (|PED| = 1)', example: 'Q = 10 at $12 (TR $120); Q = 11 at $11 (TR $121) ⇒ MR = +$1.' },
        { label: 'Profit classifications', expr: 'Profit = TR − TC (incl. opportunity cost)', note: 'Normal: TR = TC; Supernormal: TR > TC; Subnormal: TR < TC', example: 'TR = $500, TC = $420 ⇒ supernormal profit = +$80.' },
      ],
      points: [
        'Law of diminishing returns (short run): adding extra units of a variable factor (labour) to a fixed factor (capital) eventually causes marginal product (MP) to fall → each extra unit of output costs more to produce → MC rises!',
        'Mandatory cost-curve rule: MC MUST intersect BOTH AVC and ATC strictly at their MINIMUM points (when MC < AC, AC falls; when MC > AC, AC rises). AFC falls continuously as Q rises, narrowing the vertical gap between ATC and AVC.',
        'Long-run returns to scale: increasing (doubling all inputs more than doubles output → falling LRAC = economies of scale), constant (flat LRAC), decreasing (rising LRAC = diseconomies of scale). Minimum Efficient Scale (MES) = lowest output where LRAC reaches its minimum.',
        'Internal economies of scale (firm grows): technical, purchasing/bulk, financial, managerial, marketing, risk-bearing. External economies of scale (industry grows): skilled labour pool, specialised suppliers, shared R&D/infrastructure. Internal diseconomies: coordination/communication failures, X-inefficiency, industrial relations friction.',
        'Normal profit definition: the minimum profit needed to keep factors of production in their current use (included inside economists’ TC as the opportunity cost of enterprise).',
        'Examiner trap: Never confuse short-run "diminishing returns" (one fixed factor) with long-run "decreasing returns to scale" (all factors variable)!',
      ],
      diagramIds: ['econ-a2-costs-returns'],
    },
    {
      code: '7.6',
      title: 'Different market structures',
      summary:
        'Compare firm conduct, pricing, profits, efficiency, and contestability across perfect competition, monopolistic competition, oligopoly, monopoly, and natural monopoly.',
      table: {
        caption: 'Market structure benchmark comparison (A2 7.6)',
        headers: ['Structure', 'Firms & barriers', 'LR profit', 'Efficiency / key feature'],
        rows: [
          ['Perfect competition', 'Many, homogeneous, zero barriers, perfect info.', 'Normal (AR = min ATC)', 'Allocatively (P = MC) & productively (P = min ATC) efficient; price taker.'],
          ['Monopolistic comp.', 'Many, differentiated, low barriers.', 'Normal (tangency)', 'Excess capacity (P > MC, Q < min ATC); non-price competition.'],
          ['Oligopoly', 'Few dominant firms, high barriers, interdependence.', 'Supernormal (possible)', 'Kinked D, collusion/cartels, Prisoner’s Dilemma, high CRₙ.'],
          ['Monopoly', 'Single dominant firm (legal/cost/market/physical barriers).', 'Supernormal (persists)', 'Pₘ > MC (DWL), X-inefficiency risk; may fund R&D (dynamic eff.).'],
          ['Natural monopoly', 'LRAC falls over entire market demand (huge MES).', 'Regulated or supernormal', 'Duplicating network wastes resources (e.g. water, rail grid).'],
        ],
      },
      equations: [
        { label: 'Profit-maximising rule', expr: 'MR = MC (with MC rising)', note: 'Output chosen first, then P read off AR curve', example: 'At Q = 50, MR = MC = $15 (rising) ⇒ produce 50 units and charge P = AR(50) (e.g. $22).' },
        { label: 'Short-run shutdown condition', expr: 'AR < AVC  (or TR < TVC)', note: 'Stay open if P covers AVC and contributes to fixed cost', example: 'AVC = $12, ATC = $18, P = $14 ⇒ stay open in SR ($2/unit helps cover fixed cost).' },
        { label: 'Long-run shutdown condition', expr: 'AR < ATC  (or TR < TC)', note: 'All costs variable in LR → exit if making subnormal profit', example: 'ATC = $18, P = $14 ⇒ exit in LR since AR ($14) < ATC ($18).' },
        { label: 'n-firm concentration ratio', expr: 'CRₙ = (Sales of top n firms / Total market sales) × 100%', note: 'CR₅ > 60% signals tight oligopoly', example: 'Top 4 firms sell $20m + $18m + $12m + $10m = $60m in a $100m market ⇒ CR₄ = 60%.' },
      ],
      points: [
        'Derivation of perfectly competitive firm’s SR supply curve: the portion of the rising MC curve lying at or ABOVE the minimum point of AVC (the shutdown point).',
        'Contestable markets (Baumol): characterised by ZERO/low sunk costs and free entry/exit. Even a single incumbent is disciplined by the threat of "hit-and-run" entry to keep price close to AC (limit pricing, lower supernormal profits).',
        'Game theory & Prisoner’s Dilemma: in a 2-firm payoff matrix (e.g. High Price vs Cut Price), mutual cheating (Nash equilibrium) yields lower joint profits than collusion — explaining why cartels are unstable without monitoring/enforcement.',
        'Worked CR₄ interpretation: if the top 4 firms sell $20m, $18m, $12m, $10m in a $100m market → CR₄ = 60% (concentrated oligopoly).',
        'Paper 4 evaluation (monopoly vs competition): static welfare loss (P > MC, DWL, X-inefficiency) MUST be weighed against dynamic efficiency (Schumpeterian creative destruction, R&D funded by supernormal profit) and natural monopoly economies of scale.',
      ],
      diagramIds: ['econ-a2-perf-comp', 'econ-a2-monopoly-dwl', 'econ-a2-kinked-oligopoly'],
    },
    {
      code: '7.7',
      title: 'Growth and survival of firms',
      summary:
        'Firms grow internally (organic) or externally (integration/mergers), and may stay small due to niche markets, owner objectives, or capital constraints.',
      table: {
        caption: 'Types of external integration (mergers & takeovers)',
        headers: ['Type', 'Definition', 'Primary motive'],
        rows: [
          ['Horizontal', 'Same stage of production, same industry.', 'Exploit economies of scale, remove rival, raise market share.'],
          ['Vertical (forward)', 'Merge with downstream distributor/retailer.', 'Secure sales outlet, capture retail margin, control brand.'],
          ['Vertical (backward)', 'Merge with upstream supplier.', 'Guarantee input supply, lower unit cost, lock out rivals.'],
          ['Conglomerate', 'Unrelated industries.', 'Risk diversification across business cycles & asset stripping.'],
        ],
      },
      points: [
        'Cartels: formal collusive agreements (e.g. OPEC) fixing price or output quotas. Effective when: few firms, homogeneous product, inelastic demand, high barriers, strong monitoring/punishment, and no cheating incentives.',
        'Principal–agent problem: divorce of ownership (shareholders = principals seeking profit/dividends) from control (managers = agents pursuing salaries, empire building, prestige, or job security), resolved partially via share options, performance bonuses, and shareholder scrutiny.',
        'Evaluation trigger: rapid external growth often disappoints in practice due to culture clashes, regulatory blocks, and diseconomies of scale.',
      ],
    },
    {
      code: '7.8',
      title: 'Differing objectives and policies of firms',
      summary:
        'Alternative business objectives deviate from MR = MC, altering equilibrium price and output. Firms also deploy price discrimination and strategic entry-deterrence pricing.',
      equations: [
        { label: 'Profit maximisation', expr: 'MR = MC', note: 'Highest profit (lowest Q, highest P among main goals)', example: 'Typically highest price and lowest output, e.g. Q = 40 at P = $20.' },
        { label: 'Revenue maximisation', expr: 'MR = 0', note: 'Peak TR (unitary elastic point |PED| = 1)', example: 'Higher output and lower price than profit max, e.g. Q = 60 at P = $15.' },
        { label: 'Sales (volume) maximisation', expr: 'AR = AC (normal profit)', note: 'Largest output sustainable without making a loss', example: 'Largest viable output with zero supernormal profit, e.g. Q = 75 at P = $12.' },
      ],
      table: {
        caption: 'Three degrees of price discrimination',
        headers: ['Degree', 'Mechanism', 'Key consequence'],
        rows: [
          ['1st degree', 'Each buyer charged their exact maximum willingness to pay.', 'Extracts 100% of consumer surplus; Q rises to allocative opt.'],
          ['2nd degree', 'Different prices by quantity/version (bulk discounts, blocks).', 'Captures part of consumer surplus via self-selection.'],
          ['3rd degree', 'Segmented markets with different PEDs (e.g. student/off-peak).', 'Higher P in inelastic market, lower P in elastic market (MR_A = MR_B = MC).'],
        ],
      },
      points: [
        'Conditions for effective price discrimination: (1) Monopoly/market power (downward-sloping D), (2) Ability to separate markets with DIFFERENT PEDs, (3) No resale/arbitrage between markets (low separation cost).',
        'Strategic pricing: Limit pricing (setting P below profit-max level to deter potential entrants), Predatory pricing (temporarily pricing below AVC to drive rivals out, often illegal), Price leadership (dominant/barometric firm sets P followed tacitly by rivals).',
        'Profit satisficing: earning "satisfactory" profit to keep shareholders happy while managers pursue other goals (sales, leisure, CSR) — driven by the principal–agent problem.',
        'Relationship between PED and revenue: on a linear downward-sloping D curve, TR rises while |PED| > 1 (MR > 0), peaks at |PED| = 1 (MR = 0), and falls when |PED| < 1 (MR < 0). On a kinked D curve, the kink creates a sharp switch from elastic to inelastic, producing the discontinuous vertical MR gap.',
      ],
    },
  ],

  '9708-8': [
    {
      code: '8.1',
      title: 'Government policies to achieve efficient resource allocation and correct market failure',
      summary:
        'A2 Paper 4 requires evaluating the full suite of market-failure remedies against the ever-present risk of government failure.',
      table: {
        caption: 'A2 intervention toolkit: mechanism, strength & failure risk',
        headers: ['Policy', 'Mechanism', 'Key limitation / evaluation'],
        rows: [
          ['Specific / ad valorem tax', 'Internalises MEC (shifts MPC → MSC). Ad valorem = % tax pivoting S.', 'Hard to value exact MEC; regressive; black markets/offshoring.'],
          ['Subsidy', 'Internalises MEB (shifts MPB → MSB) or cuts unit cost.', 'Fiscal opportunity cost; producer capture if |PED| elastic.'],
          ['Tradable pollution permits', 'Capped total emissions; market price rewards low-abatement-cost firms.', 'Over-allocation weakens price signal; monitoring/enforcement costs.'],
          ['Property rights (Coase)', 'Defines ownership so bargaining internalises externality.', 'Fails with high transaction costs or many affected parties (e.g. ocean air).'],
          ['Regulation / bans / licences', 'Legal caps, standards, or prohibitions (e.g. emissions limit).', 'No incentive to beat standard; high inspection cost; regulatory capture.'],
          ['Nationalisation / privatisation', 'State ownership vs transfer to private sector for profit incentives.', 'State: X-inefficiency & budget drain; Private: monopoly abuse without regulator.'],
          ['Behavioural "nudge" theory', 'Choice architecture (defaults, framing, plain packaging) steers decisions.', 'Low cost & preserves freedom, but uncertain/weak impact on severe addiction.'],
        ],
      },
      definitions: [
        {
          term: 'Government failure',
          text: 'When government intervention in a market leads to a net welfare loss and a worse (more inefficient) allocation of resources than the free-market outcome.',
          keywords: ['government intervention', 'net welfare loss', 'worse', 'allocation of resources'],
        },
      ],
      points: [
        'Causes of government failure (8.1.2): imperfect/asymmetric information (misjudging exact MSC/MSB), unintended consequences (black markets, perverse incentives), administrative/compliance costs exceeding welfare gains, political self-interest / short-termism, and regulatory capture.',
        'Paper 4 essay framework (20 marks): (1) Define & diagnose the market failure with MSC/MSB diagram + DWL; (2) Analyse two contrasting tools (e.g. tax vs tradable permits vs nudge); (3) Evaluate magnitude, elasticity, SR vs LR compliance, administrative costs, distributional equity, and risk of government failure; (4) Synthesise a conditional policy mix judgement.',
      ],
    },
    {
      code: '8.2',
      title: 'Equity and redistribution of income and wealth',
      summary:
        'A2 distinguishes equity (fairness, normative) from equality (identical shares, positive), absolute from relative poverty, and analyses work-disincentive traps.',
      definitions: [
        {
          term: 'Equity vs equality',
          text: 'Equality is an objective (positive) state of equal income/wealth distribution; equity is a normative concept of fairness in opportunity or outcome.',
          keywords: ['equality', 'equity', 'normative', 'fairness'],
        },
        {
          term: 'Absolute poverty',
          text: 'A condition where household income is insufficient to afford the basic necessities required for physical survival (food, clean water, shelter, basic healthcare).',
          keywords: ['basic necessities', 'physical survival'],
        },
        {
          term: 'Relative poverty',
          text: 'Having income significantly below the average living standard of society (e.g. below 50–60% of median equivalised household income).',
          keywords: ['below the average', 'median', 'society'],
        },
        {
          term: 'Poverty trap',
          text: 'A situation where low-income workers face a very high effective marginal tax rate (tax + withdrawn means-tested benefits) such that earning extra gross income leaves disposable income unchanged or lower.',
          keywords: ['effective marginal tax rate', 'means-tested benefits', 'disposable income'],
        },
      ],
      points: [
        'Equity vs efficiency trade-off: high progressive taxation and generous transfers narrow inequality (raise equity) but can blunt work effort, saving, and enterprise (lower efficiency).',
        'Redistribution policy comparison: Universal benefits (easy admin, no stigma, no poverty trap — but expensive & paid to rich); Means-tested benefits (targeted & cheaper — but creates poverty trap & lower take-up); Negative income tax (gradual cash taper below threshold eliminates sudden benefit cliffs); Universal basic income (eliminates poverty trap & boosts security — but immense fiscal cost & inflation risk).',
      ],
    },
    {
      code: '8.3',
      title: 'Labour market forces and government intervention',
      summary:
        'Wage determination and employment depend on derived demand (MRP_L), labour supply, union bargaining power, minimum wages, and monopsony market power.',
      definitions: [
        {
          term: 'Marginal revenue product of labour (MRP_L)',
          text: 'The addition to a firm’s total revenue resulting from employing one additional unit of labour.',
          keywords: ['addition to', 'total revenue', 'one additional unit of labour'],
        },
        {
          term: 'Transfer earnings',
          text: 'The minimum payment a worker must receive to keep them employed in their current occupation (their opportunity cost / next best wage).',
          keywords: ['minimum payment', 'current occupation', 'opportunity cost'],
        },
        {
          term: 'Economic rent',
          text: 'Any payment received by a factor of production (worker) ABOVE its transfer earnings.',
          keywords: ['above', 'transfer earnings'],
        },
      ],
      equations: [
        { label: 'MRP_L formula', expr: 'MRP_L = MPP_L × MR  (or = MPP_L × P in perf. comp.)', note: 'MPP_L = marginal physical product of labour', example: 'Extra worker makes 5 units/hr sold at MR = $10/unit ⇒ MRP_L = $50/hr.' },
        { label: 'Profit-max hiring rule', expr: 'MRP_L = MC_L', note: 'In competitive market, MC_L = AC_L = Wₑ', example: 'At market wage $50/hr, hire until the last worker adds MRP_L = $50/hr.' },
        { label: 'Total earnings identity', expr: 'Total wage = Transfer earnings + Economic rent', note: 'More inelastic labour supply → larger share is economic rent', example: 'Wage $800/wk with next best job paying $650/wk ⇒ transfer $650 + rent $150.' },
      ],
      points: [
        'Why D_L is derived demand: firms hire labour not for its own sake, but to produce goods consumers demand. Shifters of D_L: final product price/demand, labour productivity (MPP_L), price of capital (substitutes/complements), non-wage hiring costs.',
        'Shifters of S_L (supply): wage rate (movement), population/migration, training/qualification barriers, non-monetary/net advantages (hours, status, safety, job security).',
        'Imperfect labour markets: (1) Monopsony employer hires fewer workers (Lₘ < L𝒸) and pays a lower wage (Wₘ < MRP_L) where MC_L = MRP_L. (2) A trade union OR binding national minimum wage set BETWEEN Wₘ and the competitive wage W𝒸 can actually raise BOTH wages AND employment in a monopsony! (In a competitive labour market, a minimum wage above Wₑ causes excess supply / classical unemployment.)',
        'Paper 4 evaluation (MRP limits & wages): real wages are sticky and hard to measure via individual MRP (teamwork, public sector services like nurses/teachers have no market price); relative elasticities of D_L and S_L determine whether a minimum wage causes large job losses or minimal unemployment.',
        'Examiner trap: For a perfectly elastic (horizontal) labour supply curve, ALL earnings are transfer earnings (economic rent = 0). For a perfectly inelastic (vertical) supply curve (e.g. unique superstar athlete), ALL earnings above zero are economic rent!',
      ],
      diagramIds: ['econ-a2-mrp-labour'],
    },
  ],
};
