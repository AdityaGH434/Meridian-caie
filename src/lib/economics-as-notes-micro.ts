import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Economics (9708) 2026–2028 Syllabus (Version 2)
 * Topics 1–3 (Microeconomics): Basic economic ideas & resource allocation,
 * The price system & the microeconomy, and Government microeconomic intervention.
 * Strictly AS Level only — zero A2-only topics (7–11) included.
 */
export const ECONOMICS_9708_AS_NOTES_MICRO: Record<string, SyllabusSubtopicNote[]> = {
  '9708-1': [
    {
      code: '1.1',
      title: 'Scarcity, choice and opportunity cost',
      summary:
        'The fundamental economic problem arises because human wants are unlimited while productive resources are finite. Because resources are scarce, every economic agent (individuals, firms, governments) must make choices, creating an opportunity cost.',
      definitions: [
        {
          term: 'Scarcity',
          text: 'The fundamental economic problem where unlimited human wants exceed the limited (finite) resources available to satisfy them.',
          keywords: ['unlimited human wants', 'limited', 'finite', 'resources'],
        },
        {
          term: 'Opportunity cost',
          text: 'The value of the next best alternative forgone when a choice is made.',
          keywords: ['next best alternative forgone', 'choice'],
        },
      ],
      points: [
        'Three basic economic questions of resource allocation: (1) What to produce (and in what quantities)? (2) How to produce (which combination of factors — e.g. labour- vs capital-intensive)? (3) For whom to produce (how output/income is distributed)?',
        'Chain of analysis: Finite resources + unlimited wants → scarcity → choice required by households/firms/governments → opportunity cost incurred.',
        'Evaluation trigger: Opportunity cost is measured in real terms (goods/services forgone), not always money; a "free" public service (e.g. state healthcare) still carries an opportunity cost because tax revenue could fund education or infrastructure instead.',
        'Examiner trap: Never write "all other alternatives forgone" — opportunity cost is strictly the single NEXT best alternative forgone.',
      ],
    },
    {
      code: '1.2',
      title: 'Economic methodology',
      summary:
        'Economics operates as a social science studying human behaviour using simplifying assumptions such as ceteris paribus and distinct time horizons.',
      definitions: [
        {
          term: 'Positive statement',
          text: 'An objective statement of fact that can be tested against empirical evidence to verify whether it is true or false.',
          keywords: ['objective', 'fact', 'tested', 'empirical evidence'],
        },
        {
          term: 'Normative statement',
          text: 'A subjective statement based on value judgements or opinions that cannot be scientifically tested or proven true/false.',
          keywords: ['subjective', 'value judgements', 'cannot be scientifically tested'],
        },
        {
          term: 'Ceteris paribus',
          text: 'A Latin assumption meaning "all other factors remaining equal (unchanged)", used to isolate the effect of a single variable.',
          keywords: ['all other factors remaining equal', 'isolate'],
        },
      ],
      table: {
        caption: 'Time periods in economic analysis (AS 1.2.4)',
        headers: ['Time period', 'Factor mobility / variability', 'Example'],
        rows: [
          ['Short run', 'At least one factor of production is fixed (usually capital/land); output changes via variable factors (e.g. labour).', 'Hiring overtime workers in an existing factory.'],
          ['Long run', 'All factors of production are variable; technology/state of knowledge remains constant.', 'Building a new factory or expanding floor space.'],
          ['Very long run', 'All factors of production AND key underlying conditions (technology, institutions, government policy) can change.', 'Industry-wide automation or AI adoption over decades.'],
        ],
      },
      points: [
        'Positive statements are NOT defined by being "true" — a false factual claim (e.g. "unemployment is 0%") is still positive because it can be tested and disproven.',
        'Watch for normative signal words: "should", "ought", "fairer", "better", "desirable", "too high".',
        'Evaluation trigger: Real-world economies rarely satisfy ceteris paribus; other variables (incomes, tastes, exchange rates) change simultaneously, weakening textbook predictions.',
      ],
    },
    {
      code: '1.3',
      title: 'Factors of production',
      summary:
        'Resources used to produce goods and services fall into four categories, each earning a distinct factor reward. Specialisation and division of labour raise productivity but carry human and structural risks.',
      table: {
        caption: 'Four factors of production and their rewards',
        headers: ['Factor', 'Definition', 'Factor reward'],
        rows: [
          ['Land', 'All natural resources (renewable and non-renewable) provided by nature — e.g. minerals, fertile soil, water, timber.', 'Rent'],
          ['Labour', 'The physical and mental human effort applied to production (quality = human capital).', 'Wages / salaries'],
          ['Capital', 'Man-made aids to production (physical capital: machinery, factories, tools) used to make other goods.', 'Interest'],
          ['Enterprise', 'The entrepreneur who organises land, labour, and capital and bears uninsurable risk in pursuit of profit.', 'Profit'],
        ],
      },
      points: [
        'Physical capital (tangible assets like machines, roads, factories) vs human capital (skills, education, training, and health embodied in workers that increase productivity).',
        'Division of labour & specialisation: breaking production into narrow repetitive tasks → workers gain dexterity, less time lost switching tools, easier automation → higher output per worker and lower unit costs.',
        'Chain of analysis (drawbacks): Over-specialisation → monotony/boredom → higher absenteeism and turnover → lower productivity; also high interdependence means a single bottleneck halts the entire production line.',
        'Evaluation trigger: Whether specialisation raises living standards depends on market size (to absorb mass output), worker motivation, and whether firms reinvest gains into training.',
        'Examiner trap: In economics, "capital" does NOT mean money — money is a financial asset, not a physical factor of production.',
      ],
    },
    {
      code: '1.4',
      title: 'Resource allocation in different economic systems',
      summary:
        'Societies answer "what, how, and for whom to produce" through three main systems differing in private vs state ownership and reliance on the price mechanism.',
      table: {
        caption: 'Comparison of market, planned and mixed economic systems',
        headers: ['System', 'Ownership & allocation', 'Key strengths', 'Key limitations'],
        rows: [
          ['Market economy', 'Private ownership; price mechanism (D & S) driven by profit motive and consumer sovereignty.', 'Strong incentives for efficiency, innovation, and consumer choice.', 'Non-provision of public goods, merit/demerit market failure, wide income inequality.'],
          ['Planned economy', 'State ownership; central planning directs quotas, prices, and wages.', 'Can direct resources to public/merit goods and reduce extreme inequality.', 'Lack of profit incentive, bureaucracy, shortages/surpluses, poor responsiveness to preferences.'],
          ['Mixed economy', 'Combination of private sector (price mechanism) and public sector (government intervention & regulation).', 'Balances market efficiency with public goods, merit provision, and safety nets.', 'Risk of excessive taxation, bureaucracy, or inefficient state intervention.'],
        ],
      },
      points: [
        'Pure market and pure planned economies are theoretical extremes — virtually all real economies are mixed, differing in the size of the public sector.',
        'Evaluation trigger: Shifting from planned to market allocation often raises efficiency and choice in the long run, but transitional periods can bring unemployment, inflation, and widening inequality.',
      ],
    },
    {
      code: '1.5',
      title: 'Production possibility curves',
      summary:
        'A PPC illustrates the maximum combinations of two goods an economy can produce with its existing resources and technology over a given period, assuming full and efficient employment.',
      definitions: [
        {
          term: 'Production possibility curve (PPC)',
          text: 'A curve showing the maximum possible output combinations of two goods or services that an economy can produce when all resources are fully and efficiently employed, with fixed technology.',
          keywords: ['maximum possible output', 'two goods', 'fully and efficiently employed', 'fixed technology'],
        },
      ],
      points: [
        'Shape of the PPC: concave (bowed outwards) → increasing opportunity cost because resources are NOT equally suited (imperfectly substitutable) to producing both goods; straight line → constant opportunity cost (resources equally adaptable).',
        'Points: inside PPC = inefficient / unemployed resources (actual output < potential); on PPC = productively efficient (full employment); outside PPC = unattainable with current resources and technology.',
        'Outward shift (increase in productive capacity / potential growth): more or better-quality land/labour/capital, improved technology, higher education/human capital, net immigration. Inward shift: natural disaster, war, emigration, capital depreciation exceeding investment.',
        'Pivot outward along one axis: technological improvement or resource discovery specific to one industry only (e.g. consumer goods only).',
        'Chain of analysis (current vs future trade-off): Choosing more capital goods today reduces current consumer goods (lower current living standards), but shifts the PPC outward faster in the future (higher future consumption).',
        'Examiner trap: Moving from a point INSIDE the PPC to ON the curve shows reduced unemployment / higher actual output — NOT an increase in productive capacity (which requires an outward shift).',
      ],
      diagramIds: ['econ-ppc-shifts'],
    },
    {
      code: '1.6',
      title: 'Classification of goods and services',
      summary:
        'Goods are classified by scarcity (free vs economic/private) and by rivalry and excludability (private vs public), plus information failure (merit vs demerit).',
      definitions: [
        {
          term: 'Free good',
          text: 'A good that is unlimited in supply at zero price and therefore has zero opportunity cost of production (e.g. sunlight, air in open spaces).',
          keywords: ['unlimited in supply', 'zero opportunity cost'],
        },
        {
          term: 'Public good',
          text: 'A good that is both non-rival (consumption by one person does not reduce availability to others) and non-excludable (non-payers cannot be prevented from benefiting), causing the free-rider problem.',
          keywords: ['non-rival', 'non-excludable', 'free-rider problem'],
        },
        {
          term: 'Merit good',
          text: 'A good that is under-consumed in a free market because imperfect information causes consumers to underestimate its true benefits (e.g. vaccinations, education).',
          keywords: ['under-consumed', 'imperfect information', 'underestimate'],
        },
        {
          term: 'Demerit good',
          text: 'A good that is over-consumed in a free market because imperfect information causes consumers to underestimate its harmful effects (e.g. tobacco, sugary drinks).',
          keywords: ['over-consumed', 'imperfect information', 'harmful'],
        },
      ],
      table: {
        caption: 'Four-way classification of goods (AS 1.6)',
        headers: ['Type', 'Rival?', 'Excludable?', 'Market outcome'],
        rows: [
          ['Private (economic) good', 'Yes', 'Yes', 'Provided profitably by the price mechanism (e.g. bread, laptop).'],
          ['Pure public good', 'No', 'No', 'Complete non-provision by free market (free-rider problem; e.g. lighthouse, street lighting).'],
          ['Merit good', 'Usually yes', 'Usually yes', 'Under-consumed / under-provided due to imperfect information.'],
          ['Demerit good', 'Usually yes', 'Usually yes', 'Over-consumed / over-provided due to imperfect information.'],
        ],
      },
      points: [
        'Quasi-public goods (e.g. congested roads, parks) possess characteristics of both private and public goods (non-excludable but can become rival when crowded).',
        'Examiner trap: "Free" at the point of use (e.g. state schools, public libraries) is NOT a free good in economics — it uses scarce labour/capital and has an opportunity cost. Purely being "government-provided" does NOT make a good a public good!',
        'Note on diagram: The welfare-loss triangles below preview how under- and over-consumption generate deadweight loss; formal MSC/MSB/MEC/MEB externality analysis is an A2 Topic 7.4 requirement, not AS.',
      ],
      diagramIds: ['econ-externalities-dwl'],
    },
  ],

  '9708-2': [
    {
      code: '2.1',
      title: 'Demand and supply curves',
      summary:
        'Effective demand and supply capture willingness and ability across price levels. Always distinguish rigorously between movements along a curve (caused ONLY by a change in the good’s own price) and shifts of the entire curve.',
      definitions: [
        {
          term: 'Effective demand',
          text: 'The quantity of a good or service that consumers are willing AND able to buy at each possible price over a given period of time, ceteris paribus.',
          keywords: ['willing', 'able', 'given period of time', 'ceteris paribus'],
        },
        {
          term: 'Supply',
          text: 'The quantity of a good or service that producers are willing AND able to offer for sale at each possible price over a given period of time, ceteris paribus.',
          keywords: ['willing', 'able', 'offer for sale', 'ceteris paribus'],
        },
      ],
      table: {
        caption: 'Determinants causing SHIFTS in demand and supply curves',
        headers: ['Demand shifters (non-price)', 'Supply shifters (non-price)'],
        rows: [
          ['Income (normal ↑D, inferior ↓D)', 'Costs of production (wages, raw materials, energy)'],
          ['Price of substitutes (↑Psub → ↑D) & complements (↑Pcomp → ↓D)', 'Technology / productivity improvements'],
          ['Tastes, preferences, advertising & fashion trends', 'Indirect taxes (left/up shift) & subsidies (right/down shift)'],
          ['Population size, demographics & expectations of future prices', 'Weather/harvests, natural shocks & number of firms in market'],
        ],
      },
      points: [
        'Individual vs market curves: market demand (or supply) is the horizontal summation of all individual consumers’ (or firms’) demand (or supply) curves at every price.',
        'Movement ALONG D/S (extension/contraction): caused ONLY by a change in the product’s own price.',
        'Shift OF D/S (increase/decrease): caused by any non-price determinant (shown above).',
        'Examiner trap: Write "quantity demanded increases" (extension along D) when price falls — never "demand increases" (which means the entire curve shifts right).',
      ],
      diagramIds: ['econ-sd-surplus'],
    },
    {
      code: '2.2',
      title: 'Price, income and cross elasticity of demand (PED, YED, XED)',
      summary:
        'Elasticities measure the responsiveness of quantity demanded to changes in own price, income, or the price of another good. Formulae are NOT provided in 9708 exam papers — memorise signs and magnitude rules exactly.',
      definitions: [
        {
          term: 'Price elasticity of demand (PED)',
          text: 'The responsiveness of quantity demanded of a good to a change in its own price, measured as the percentage change in quantity demanded divided by the percentage change in price, ceteris paribus.',
          keywords: ['responsiveness', 'percentage change', 'ceteris paribus'],
        },
        {
          term: 'Income elasticity of demand (YED)',
          text: 'The responsiveness of quantity demanded of a good to a change in consumers’ income, ceteris paribus.',
          keywords: ['responsiveness', 'income', 'ceteris paribus'],
        },
        {
          term: 'Cross elasticity of demand (XED)',
          text: 'The responsiveness of quantity demanded of good A to a change in the price of good B, ceteris paribus.',
          keywords: ['responsiveness', 'good A', 'price of good B', 'ceteris paribus'],
        },
      ],
      equations: [
        { label: 'PED', expr: 'PED = %ΔQd / %ΔP', note: 'Normally negative; magnitude |PED| gives elasticity class', example: 'If P rises +10% and Qd falls −4%: PED = −4 / 10 = −0.4 (price inelastic).' },
        { label: 'YED', expr: 'YED = %ΔQd / %ΔY', note: 'Sign MUST be stated: + normal, − inferior', example: 'If income rises +5% and Qd rises +12%: YED = +12 / 5 = +2.4 (normal luxury).' },
        { label: 'XED', expr: 'XED = %ΔQd_A / %ΔP_B', note: 'Sign MUST be stated: + substitute, − complement', example: 'If P_B rises +10% and Qd_A rises +8%: XED = +8 / 10 = +0.8 (substitute).' },
        { label: 'Total expenditure / revenue', expr: 'TR = P × Q', note: 'Inelastic |PED|<1: P↑ → TR↑; Elastic |PED|>1: P↑ → TR↓', example: 'At P = $10, Q = 100 ⇒ TR = $1,000; if P = $11 and Q = 96, TR = $1,056 (rises).' },
      ],
      table: {
        caption: 'Sign conventions, magnitude rules & worked interpretations',
        headers: ['Measure & value', 'Classification', 'Worked interpretation'],
        rows: [
          ['|PED| = 0', 'Perfectly inelastic', 'Vertical D; Qd completely unchanged regardless of price change.'],
          ['0 < |PED| < 1', 'Price inelastic', '%ΔP = +10%, %ΔQd = −4% → PED = −0.4; TR rises when P rises.'],
          ['|PED| = 1', 'Unitary elastic', '%ΔQd matches %ΔP; TR stays constant (max point on linear D).'],
          ['1 < |PED| < ∞', 'Price elastic', '%ΔP = +10%, %ΔQd = −25% → PED = −2.5; TR falls when P rises.'],
          ['|PED| = ∞', 'Perfectly elastic', 'Horizontal D; any tiny rise in P drops Qd to zero.'],
          ['YED > +1 / 0 < YED < +1', 'Normal luxury / necessity', 'Income +5%, Qd +12% → YED = +2.4 (luxury); +2% → +0.4 (necessity).'],
          ['YED < 0', 'Inferior good', 'Income +5%, Qd −3% → YED = −0.6 (consumers switch to better options).'],
          ['XED > 0 / XED < 0 / XED = 0', 'Substitute / complement / unrelated', 'P_B +10%, Qd_A +8% → XED = +0.8 (substitute); −8% → −0.8 (complement).'],
        ],
      },
      points: [
        'Straight-line demand curve rule: slope is constant, NOT elasticity! At high prices / low Q, |PED| > 1; at the midpoint, |PED| = 1 (TR maximised); at low prices / high Q, |PED| < 1.',
        'Determinants of PED (SPLAT): Substitutes (closeness & availability), Proportion of income spent, Luxury vs necessity, Addictiveness/habit, Time period (more elastic in long run).',
        'Determinants of YED: whether consumers view the good as a necessity, luxury, or inferior good (also varies with country income level).',
        'Determinants of XED: closeness of substitute/complement relationship and strength of brand loyalty.',
        'Business & government decision-making: firms raise prices on inelastic goods to grow TR, cut prices on elastic goods; plan output across booms/recessions using YED; anticipate competitor pricing via XED. Governments tax inelastic goods (fuel, tobacco) for reliable tax revenue.',
        'Evaluation trigger: Elasticity estimates rely on historical data, assume ceteris paribus, and differ between short run and long run (consumers find substitutes over time).',
        'Examiner trap: Always state the "+" or "−" sign for YED and XED! Dropping the minus sign loses marks immediately for inferior goods and complements.',
      ],
      diagramIds: ['econ-elasticity-slopes'],
    },
    {
      code: '2.3',
      title: 'Price elasticity of supply (PES)',
      summary:
        'PES measures how quickly and strongly producers can adjust quantity supplied when the market price changes. It is always positive (law of supply).',
      definitions: [
        {
          term: 'Price elasticity of supply (PES)',
          text: 'The responsiveness of quantity supplied of a good to a change in its price, measured as the percentage change in quantity supplied divided by the percentage change in price, ceteris paribus.',
          keywords: ['responsiveness', 'quantity supplied', 'percentage change', 'ceteris paribus'],
        },
      ],
      equations: [
        { label: 'PES', expr: 'PES = %ΔQs / %ΔP', note: 'Always positive (+); 0 = perfectly inelastic, ∞ = perfectly elastic', example: 'If P rises +20% and Qs rises +8%: PES = +8 / 20 = +0.4 (inelastic).' },
      ],
      table: {
        caption: 'PES magnitude rules and geometric shortcuts',
        headers: ['Value', 'Description', 'Linear supply curve test'],
        rows: [
          ['PES = 0', 'Perfectly inelastic', 'Vertical line (fixed supply, e.g. concert seats tonight).'],
          ['0 < PES < 1', 'Inelastic supply', 'Upward-sloping line cutting the horizontal Q-axis.'],
          ['PES = 1', 'Unitary elastic', 'Any straight line passing through the origin (0, 0).'],
          ['PES > 1', 'Elastic supply', 'Upward-sloping line cutting the vertical P-axis.'],
          ['PES = ∞', 'Perfectly elastic', 'Horizontal line (unlimited supply at fixed price).'],
        ],
      },
      points: [
        'Worked interpretation: if P rises +20% and Qs rises +8%, PES = +0.4 (inelastic — steep price spike when demand rises).',
        'Key determinants of PES: (1) Time period (momentary = inelastic; long run = elastic), (2) Spare production capacity, (3) Level of stocks/inventories & perishability, (4) Mobility/availability of factors of production, (5) Length/complexity of production lag (e.g. agriculture vs manufacturing).',
        'Implications: when PES is inelastic (e.g. primary commodities, housing), demand shifts trigger sharp price volatility with small quantity changes. Firms try to hold buffer stocks and flexible capacity to respond faster.',
        'Evaluation trigger: Do not assume a flatter supply curve ALWAYS has higher PES — check which axis the linear line intersects!',
      ],
    },
    {
      code: '2.4',
      title: 'The interaction of demand and supply',
      summary:
        'Prices adjust automatically to clear markets. When quantity demanded equals quantity supplied, the market rests in equilibrium with no tendency for price to change.',
      definitions: [
        {
          term: 'Market equilibrium',
          text: 'A state where quantity demanded equals quantity supplied at the ruling price, so the market clears with no tendency for price to change, ceteris paribus.',
          keywords: ['quantity demanded equals quantity supplied', 'market clears', 'no tendency'],
        },
        {
          term: 'Disequilibrium',
          text: 'A situation where quantity demanded does not equal quantity supplied, producing either excess demand (shortage) or excess supply (surplus).',
          keywords: ['excess demand', 'excess supply'],
        },
      ],
      table: {
        caption: 'Market interrelationships (AS 2.4.3)',
        headers: ['Relationship', 'Meaning', 'Chain of analysis example'],
        rows: [
          ['Joint demand (complements)', 'Goods consumed together.', 'P(printers) ↓ → Qd(printers) ↑ → D(ink cartridges) shifts right → P(ink) ↑.'],
          ['Alternative demand (substitutes)', 'Goods competing for the same want.', 'P(coffee) ↑ → Qd(coffee) ↓ → D(tea) shifts right → P(tea) ↑.'],
          ['Derived demand', 'Demand for a factor/input driven by demand for the final good.', 'D(new houses) ↑ → D(bricklayers/steel) shifts right → wages/price ↑.'],
          ['Joint supply', 'One production process yields two or more goods.', 'D(beef) ↑ → P(beef) ↑ → Qs(beef) ↑ → S(leather) shifts right → P(leather) ↓.'],
        ],
      },
      points: [
        'Adjustment chain (excess demand): D shifts right → at original P₁, Qd > Qs → shortage → consumers bid price up → contraction in Qd & extension in Qs → new higher equilibrium (P₂, Q₂).',
        'Three functions of price (RSI): (1) Rationing — higher price allocates scarce goods to those willing and able to pay; (2) Signalling — rising price transmits consumer preferences/scarcity information to producers; (3) Incentivising — higher price raises potential profit, motivating firms to expand output.',
        'Evaluation trigger: When BOTH demand and supply shift simultaneously, either price OR quantity becomes indeterminate — state which outcome depends on the relative size of the shifts.',
      ],
    },
    {
      code: '2.5',
      title: 'Consumer and producer surplus',
      summary:
        'Surplus measures the net welfare gains accruing to buyers and sellers from participating in a market exchange.',
      definitions: [
        {
          term: 'Consumer surplus',
          text: 'The difference between the highest price a consumer is willing and able to pay for a good and the actual market price paid.',
          keywords: ['willing and able to pay', 'actual market price paid'],
        },
        {
          term: 'Producer surplus',
          text: 'The difference between the actual market price received by a producer and the minimum price they are willing and able to accept to supply the good.',
          keywords: ['actual market price received', 'minimum price', 'willing and able to accept'],
        },
      ],
      equations: [
        { label: 'Linear consumer surplus', expr: 'CS = ½ × (P_max − Pₑ) × Qₑ', note: 'Area below D curve and above market price Pₑ', example: 'P_max = $20, Pₑ = $10, Qₑ = 100 ⇒ CS = ½ × (20 − 10) × 100 = $500.' },
        { label: 'Linear producer surplus', expr: 'PS = ½ × (Pₑ − P_min) × Qₑ', note: 'Area above S curve and below market price Pₑ', example: 'Pₑ = $10, P_min = $2, Qₑ = 100 ⇒ PS = ½ × (10 − 2) × 100 = $400.' },
      ],
      points: [
        'Impact of shifts: rightward supply shift lowers Pₑ and raises Qₑ → consumer surplus expands (existing buyers pay less AND new buyers enter). Rightward demand shift raises Pₑ and Qₑ → producer surplus expands.',
        'Role of elasticity: the MORE inelastic demand is, the steeper D is → a given supply shift causes a larger change in Pₑ and a larger change in consumer surplus. The MORE inelastic supply is, the steeper S is → a demand shift causes a larger change in producer surplus.',
        'Evaluation trigger: Total surplus (CS + PS) is maximised at free-market equilibrium only in the absence of market failure (e.g. imperfect information or non-provision of public goods).',
      ],
    },
  ],

  '9708-3': [
    {
      code: '3.1',
      title: 'Reasons for government intervention in markets',
      summary:
        'Governments intervene in microeconomic markets to correct resource allocation failures arising from public goods, merit/demerit goods, and unaffordable or volatile prices.',
      points: [
        '1. Non-provision of public goods: because public goods are non-rival and non-excludable, rational individuals free-ride rather than pay → zero revenue incentive → private firms will not supply them → state funds provision through taxation.',
        '2. Over-consumption of demerit goods & under-consumption of merit goods: imperfect information leads consumers to misjudge private/long-term benefits and harms (e.g. neglecting vaccination benefits or underestimating health harms of smoking).',
        '3. Controlling prices in markets: keeping essential staples/housing affordable for low-income households (maximum price) or protecting farm/producer incomes and discouraging demerit consumption (minimum price).',
        'Evaluation trigger: State intervention can reduce market failure, but governments also face imperfect information, administrative costs, and unintended side effects — always weigh intervention against the scale of the original failure.',
      ],
    },
    {
      code: '3.2',
      title: 'Methods and effects of government intervention in markets',
      summary:
        'Each microeconomic policy tool shifts price, quantity, budget balance, and stakeholder welfare differently. Elasticity (PED vs PES) determines who bears the burden of a tax or captures the benefit of a subsidy.',
      table: {
        caption: 'AS microeconomic intervention toolkit: mechanism & key trade-offs',
        headers: ['Policy tool', 'Diagrammatic effect', 'Key evaluation / unintended consequence'],
        rows: [
          ['Specific indirect tax', 'Vertical upward parallel shift of S by tax per unit (t). Raises price P₁→P₂, cuts Q₁→Q₂.', 'Tax incidence falls mostly on consumers if |PED| < PES. Regressive impact on poor; black markets/smuggling if too high.'],
          ['Unit subsidy', 'Vertical downward parallel shift of S by subsidy per unit (s). Lowers P₁→P₂, expands Q₁→Q₂.', 'High fiscal opportunity cost; if |PED| is inelastic, price falls sharply; if elastic, producers capture more of the gain.'],
          ['Direct provision', 'Government funds & supplies free/subsidised (e.g. public goods, schools, clinics).', 'Guarantees universal access, but risk of excess demand/waiting lists, inefficiency, and heavy tax burden.'],
          ['Maximum price (ceiling)', 'Legal cap BELOW Pₑ (binding). Causes excess demand (shortage = Qd − Qs).', 'Non-binding if set above Pₑ. Binding cap creates queues, black markets, rationing, and lower quality.'],
          ['Minimum price (floor)', 'Legal floor ABOVE Pₑ (binding). Causes excess supply (surplus = Qs − Qd).', 'Non-binding if set below Pₑ. Government must buy surplus (or waste occurs); can raise unemployment (minimum wage).'],
          ['Buffer stock scheme', 'Agency buys surplus when P drops to floor, sells stocks when P hits ceiling.', 'Stabilises prices/incomes, but high storage/admin costs, perishable goods spoil, runs out of cash or stock if demand shifts permanently.'],
          ['Provision of information', 'Shifts D right (merit) or left (demerit) by correcting imperfect information.', 'Addresses root cause directly without black markets, but slow/uncertain behavioural response (addiction/habit).'],
        ],
      },
      equations: [
        { label: 'Total tax revenue', expr: 'Revenue = t × Q₂', note: 'Consumer share = (P₂ − P₁) × Q₂; Producer share = (P₁ − Pᵣ) × Q₂', example: 'Tax t = $4/unit, Q₂ = 80 ⇒ Revenue = $320 ($160 consumer + $160 producer if P moves $2).' },
        { label: 'Total subsidy cost', expr: 'Cost = s × Q₂', note: 'Where s = vertical distance between S₁ and S₁ − sub', example: 'Subsidy s = $3/unit, Q₂ = 120 ⇒ total government cost = 3 × 120 = $360.' },
      ],
      points: [
        'Tax incidence rule: if |PED| < PES (inelastic demand, elastic supply), consumers bear the larger burden of an indirect tax. If |PED| > PES, producers bear the larger burden.',
        'Examiner trap: A maximum price set ABOVE equilibrium (or minimum price BELOW equilibrium) is NON-BINDING and has ZERO market effect! Always state whether the price control is binding.',
        'Paper 2 evaluation checklist: compare short-run vs long-run elasticity, opportunity cost of government budget, administrative/enforcement costs, and impact on equity/regressive burden.',
      ],
      diagramIds: ['econ-price-controls', 'econ-tax-subsidy'],
    },
    {
      code: '3.3',
      title: 'Addressing income and wealth inequality',
      summary:
        'Distinguish income (flow) from wealth (stock), explain market-based causes of inequality, and evaluate redistributive policies. Note: Gini coefficient calculation and Lorenz curve derivation are NOT required at AS Level.',
      definitions: [
        {
          term: 'Income',
          text: 'A flow concept representing the monetary earnings received by households over a period of time (e.g. wages, rent, interest, dividends, transfer payments).',
          keywords: ['flow concept', 'period of time'],
        },
        {
          term: 'Wealth',
          text: 'A stock concept representing the total market value of assets owned by an individual or household at a specific point in time (e.g. property, shares, savings).',
          keywords: ['stock concept', 'assets', 'point in time'],
        },
        {
          term: 'Gini coefficient',
          text: 'A summary index ranging from 0 (perfect equality) to 1 (complete inequality) measuring the degree of income inequality in an economy. (AS: concept only; calculation NOT required.)',
          keywords: ['0', '1', 'income inequality'],
        },
      ],
      points: [
        'Economic reasons for inequality: differences in human capital/education/skills, bargaining power & labour demand, ownership of inherited wealth/capital assets, uneven regional growth, discrimination, and regressive tax systems.',
        'Policies to redistribute income and wealth: (1) National minimum wage (lifts pay of lowest earners, but risk of unemployment if set far above market wage), (2) Transfer payments (benefits, pensions paid without corresponding current output — direct targeting, but risk of disincentive to work), (3) Progressive income, inheritance & capital taxes (higher income/wealth bears higher % tax), (4) State provision of essential merit goods (education/healthcare reduces inequality of opportunity).',
        'Evaluation trigger: Redistribution involves a trade-off between equity and incentives — very high top marginal tax rates may discourage work effort, entrepreneurship, or prompt tax avoidance/capital flight.',
        'Examiner trap: Confusing income (e.g. monthly salary) with wealth (e.g. house equity or bank savings) — income is per period, wealth is at a point in time. Higher wealth generates future income (dividends, rent), reinforcing inequality.',
      ],
    },
  ],
};
