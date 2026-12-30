import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Economics (9708) 2026–2028 Syllabus (Version 2)
 * A2 Macroeconomics & International — Topics 9, 10 & 11:
 *   9. The macroeconomy (9.1–9.4)
 *  10. Government macroeconomic intervention (10.1–10.3)
 *  11. International economic issues (11.1–11.6)
 * Strictly A2 Level only — zero AS-only duplicates.
 */
export const ECONOMICS_9708_A2_NOTES_MACRO: Record<string, SyllabusSubtopicNote[]> = {
  '9708-9': [
    {
      code: '9.1',
      title: 'The circular flow of income (Keynesian multiplier & accelerator)',
      summary:
        'A2 quantifies how an autonomous change in injections (I, G, X) generates a magnified change in equilibrium national income through the Keynesian multiplier process.',
      definitions: [
        {
          term: 'Keynesian multiplier (k)',
          text: 'The ratio of the final change in equilibrium national income (ΔY) to the initial autonomous change in injections or aggregate demand (ΔJ).',
          keywords: ['ratio', 'final change', 'equilibrium national income', 'initial autonomous change'],
        },
        {
          term: 'Inflationary gap',
          text: 'The excess of planned aggregate expenditure over the level needed to maintain full-employment national income (equilibrium Y > Yfe).',
          keywords: ['excess', 'planned aggregate expenditure', 'full-employment'],
        },
        {
          term: 'Deflationary gap',
          text: 'The shortfall of planned aggregate expenditure below the level required to achieve full-employment national income (equilibrium Y < Yfe).',
          keywords: ['shortfall', 'planned aggregate expenditure', 'full-employment'],
        },
      ],
      equations: [
        { label: 'Closed economy (no govt)', expr: 'k = 1 / (1 − MPC) = 1 / MPS', note: 'MPC + MPS = 1', example: 'MPC = 0.8 (MPS = 0.2) ⇒ k = 1 / 0.2 = 5.' },
        { label: 'Closed economy (with govt)', expr: 'k = 1 / (MPS + MRT)', note: 'MRT (MPT) = marginal rate of tax', example: 'MPS = 0.2, MRT = 0.2 ⇒ k = 1 / (0.2 + 0.2) = 2.5.' },
        { label: 'Open economy (with govt)', expr: 'k = 1 / (MPS + MRT + MPM) = 1 / MPW', note: 'MPW = marginal propensity to withdraw', example: 'MPS = 0.2, MRT = 0.1, MPM = 0.2 ⇒ MPW = 0.5 ⇒ k = 1 / 0.5 = 2.' },
        { label: 'Income change', expr: 'ΔY = k × ΔJ', note: 'Autonomous ΔJ = ΔI, ΔG, or ΔX', example: 'With k = 2 and ΔG = +$50m ⇒ ΔY = 2 × $50m = +$100m.' },
        { label: 'Propensities', expr: 'APC = C/Y · MPC = ΔC/ΔY · APS = S/Y · MPS = ΔS/ΔY · APM = M/Y · MPM = ΔM/ΔY', note: 'Average = total ratio; Marginal = change ratio', example: 'Y = $1000, C = $800 ⇒ APC = 0.8; ΔY = +$100, ΔC = +$75 ⇒ MPC = 0.75, MPS = 0.25.' },
      ],
      points: [
        'Worked numerical example: in an open economy with MPS = 0.2, MRT = 0.1, MPM = 0.2 → MPW = 0.5 → k = 1 / 0.5 = 2. If government raises infrastructure spending by +$50m, final ΔY = 2 × $50m = +$100m (assuming spare capacity and constant PL!).',
        'Consumption & savings functions: C = a + bY (a = autonomous consumption at Y = 0; b = MPC). S = −a + (1 − b)Y. Investment: autonomous (independent of Y — driven by confidence/interest rates) vs induced (driven by ΔY via the accelerator principle: Iₜ = v · ΔY, where small % changes in consumer demand trigger amplified swings in capital goods investment).',
        'Paper 4 evaluation (real-world multiplier limits): assumes constant prices, spare capacity across ALL sectors, constant propensities, no crowding out, and ignores time lags for successive rounds of spending. Near Yfe, a higher AD boosts inflation rather than real Y!',
        'Examiner trap: In an open economy with government, the denominator is MPW = MPS + MRT + MPM — NEVER just MPS!',
      ],
    },
    {
      code: '9.2',
      title: 'Economic growth and sustainability',
      summary:
        'A2 differentiates actual vs potential growth, positive vs negative output gaps, business cycle phases, inclusive growth, and environmental sustainability.',
      definitions: [
        {
          term: 'Output gap',
          text: 'The difference between actual real GDP and potential (trend) real GDP. Positive output gap: actual > potential (overheating/inflation). Negative output gap: actual < potential (spare capacity/unemployment).',
          keywords: ['actual real GDP', 'potential', 'trend'],
        },
        {
          term: 'Inclusive economic growth',
          text: 'Economic growth that distributes gains fairly across society, creating opportunities for all income groups and reducing poverty and inequality.',
          keywords: ['distributes gains fairly', 'all income groups', 'poverty and inequality'],
        },
        {
          term: 'Sustainable economic growth',
          text: 'Economic growth that meets the needs of the present generation without compromising the ability of future generations to meet their own needs (preserving natural capital).',
          keywords: ['present generation', 'without compromising', 'future generations'],
        },
      ],
      points: [
        'Business (trade) cycle phases: Boom/peak → Downturn/recession (2+ consecutive quarters of negative real GDP growth) → Trough/slump → Recovery/expansion. Causes: swings in confidence, accelerator investment volatility, external shocks, credit cycles.',
        'Automatic stabilisers: fiscal mechanisms that automatically cushion the cycle WITHOUT new legislation — in a boom, progressive taxes rise & welfare payouts fall (cooling AD); in a recession, tax receipts fall & benefits rise (supporting AD).',
        'Policies for sustainable growth: carbon taxes, tradable emissions permits, green infrastructure subsidies, renewable R&D, circular economy regulations. Evaluate short-run competitiveness loss & regressive energy prices vs long-run climate resilience.',
      ],
    },
    {
      code: '9.3',
      title: 'Employment and unemployment',
      summary:
        'Analyse full employment, equilibrium vs disequilibrium unemployment, hysteresis, voluntary vs involuntary joblessness, and the natural rate of unemployment (NRU).',
      definitions: [
        {
          term: 'Natural rate of unemployment (NRU)',
          text: 'The equilibrium rate of unemployment that exists when the labour market clears (where aggregate demand for labour equals aggregate supply of labour), consisting of frictional and structural unemployment.',
          keywords: ['labour market clears', 'frictional', 'structural'],
        },
        {
          term: 'Hysteresis',
          text: 'A phenomenon where a prolonged period of high cyclical unemployment permanently raises the natural rate because long-term unemployed workers lose skills, confidence, and employability.',
          keywords: ['prolonged', 'permanently raises', 'lose skills'],
        },
      ],
      points: [
        'Equilibrium (voluntary) unemployment: occurs at the market-clearing wage when workers choose not to accept prevailing wage offers (frictional search, generous benefits, structural mismatch). Disequilibrium (involuntary) unemployment: workers are willing to work at the going wage but cannot find jobs (real-wage/classical unemployment above market wage, or cyclical/Keynesian demand-deficient unemployment).',
        'Determinants of NRU: unemployment benefit replacement ratio, tax wedge, trade union strength, minimum wage levels, geographical/occupational labour mobility, and quality of education/retraining.',
        'Policy implication: demand-side reflation cuts cyclical unemployment, NOT structural/NRU — cutting NRU requires supply-side reforms (skills, housing affordability, transport, job-matching portals).',
      ],
    },
    {
      code: '9.4',
      title: 'Money and banking',
      summary:
        'Master the Quantity Theory of Money (MV = PT), commercial bank credit creation, quantitative easing, liquidity preference, and loanable funds vs Keynesian interest rate theories.',
      equations: [
        { label: 'Quantity Theory of Money (Fisher)', expr: 'M · V = P · T', note: 'M = money supply, V = velocity, P = price level, T = transactions', example: 'With V and T fixed, a +10% rise in M ($100bn → $110bn) raises P by +10%.' },
        { label: 'Bank credit multiplier', expr: 'Credit multiplier = 1 / reserve ratio (r)', note: 'ΔTotal deposits = ΔInitial deposit × (1 / r)', example: 'r = 10% (0.10) ⇒ k = 10; $100m deposit creates up to $1,000m total deposits.' },
      ],
      table: {
        caption: 'Three motives for holding money (Keynesian Liquidity Preference)',
        headers: ['Motive', 'Driver', 'Interest elasticity'],
        rows: [
          ['Transactions motive', 'Everyday spending; rises with nominal income (Y).', 'Interest inelastic (vertical).'],
          ['Precautionary motive', 'Unexpected emergencies/bills; rises with Y.', 'Interest inelastic.'],
          ['Speculative motive', 'Holding cash vs bonds expecting interest rates to rise (bond prices fall).', 'Interest elastic (downward sloping).'],
        ],
      },
      points: [
        'Four functions of money: medium of exchange, unit of account (measure of value), store of value, standard of deferred payment. Characteristics: portable, divisible, durable, uniform, scarce, generally acceptable.',
        'Worked MV = PT interpretation: Monetarists assume V and T are stable in the short/long run (T fixed at Yfe) → a +10% rise in M translates directly into a +10% rise in P (inflation is "always and everywhere a monetary phenomenon"). Worked credit multiplier: r = 10% (0.10) → k_c = 10 → $100m new deposit creates up to $1,000m total deposits ($900m new loans).',
        'Causes of money supply growth: commercial bank lending/credit creation, central bank open-market operations / Quantitative Easing (QE — buying govt bonds injects bank reserves to lower long-term yields & spur lending), government deficit financing (borrowing from banking sector), and BoP surplus inflows.',
        'Commercial bank objectives trade-off: Profitability (illiquid long-term loans) vs Liquidity (low-return cash/T-bills) vs Security (capital ratio buffer against bad loans).',
        'Interest rate theories: Loanable funds theory (Classical: equilibrium r balances savings supply & investment demand) vs Liquidity preference theory (Keynesian: r determined by money supply Ms [vertical] vs money demand Md [downward-sloping, flattening into a liquidity trap near 0% where extra Ms is hoarded as cash rather than lent/spent]).',
        'Examiner trap: The credit multiplier 1 / r is a theoretical MAXIMUM — real-world lending is smaller if households hold cash (cash drain), banks hoard excess reserves (low confidence), or creditworthy borrowers are scarce!',
      ],
    },
  ],

  '9708-10': [
    {
      code: '10.1',
      title: 'Government macroeconomic policy objectives',
      summary:
        'A2 expands AS objectives to encompass low inflation, low unemployment, sustainable & inclusive economic growth, balance of payments stability, development, and income/wealth redistribution.',
      points: [
        'Macroeconomic objectives often clash: e.g. rapid growth vs price stability (demand-pull inflation); low unemployment vs low inflation (SRPC); rapid growth vs BoP current account stability (import surge); fast growth vs environmental sustainability and equity.',
        'Evaluation framework: state explicitly which objective a government prioritises given its current cycle phase (recession vs overheating), institutional mandate (independent central bank inflation target), and normative value judgements.',
      ],
    },
    {
      code: '10.2',
      title: 'Links between macroeconomic problems and their interrelatedness',
      summary:
        'Evaluate internal vs external value of money, growth–inflation–BoP linkages, and the expectations-augmented Phillips curve (SRPC vs vertical LRPC at NAIRU).',
      definitions: [
        {
          term: 'Internal vs external value of money',
          text: 'Internal value = domestic purchasing power of money (falls when domestic inflation rises). External value = exchange rate (amount of foreign currency one unit buys).',
          keywords: ['purchasing power', 'exchange rate'],
        },
        {
          term: 'NAIRU',
          text: 'Non-Accelerating Inflation Rate of Unemployment — the equilibrium rate of unemployment consistent with constant inflation (the vertical LRPC position).',
          keywords: ['constant inflation', 'vertical LRPC'],
        },
      ],
      points: [
        'Interrelatedness chains: higher domestic inflation erodes export competitiveness → ↓(X − M) → BoP deficit → depreciation pressure → higher imported input costs → cost-push inflation (vicious circle). Strong growth pulls in imports (worsening BoP) and closes negative output gaps (raising demand-pull inflation).',
        'Traditional Phillips curve (1958): empirical inverse trade-off between unemployment (U) and nominal wage/price inflation (π).',
        'Expectations-augmented Phillips curve (Friedman/Phelps): expansionary AD moves economy A → B along SRPC₁ (lower U, higher π because real wages briefly fall). Workers then adapt expectations upward, demanding higher nominal wages → firms cut hiring → SRPC₁ shifts UP to SRPC₂ → economy ends at C (same natural rate Uₙ = NAIRU, permanently HIGHER inflation π₂!).',
        'Paper 4 evaluation: long-run money neutrality implies demand policy cannot hold U < NAIRU permanently — only supply-side reforms shift LRPC left. However, if expectations are anchored (credible central bank), or under hysteresis / deep spare capacity, the curve can stay relatively flat.',
        'Examiner trap: Never draw a downward-sloping LRPC! In Monetarist/expectations-augmented theory, LRPC is strictly VERTICAL at Uₙ (NAIRU), and SRPC shifts upward ONLY when inflation expectations rise.',
      ],
      diagramIds: ['econ-a2-phillips'],
    },
    {
      code: '10.3',
      title: 'Effectiveness of policy options to meet all macroeconomic objectives',
      summary:
        'A2 Paper 4 evaluates fiscal (including the Laffer curve), monetary, supply-side (market-based vs interventionist), exchange rate, and trade policies — plus macroeconomic government failure.',
      points: [
        'Fiscal policy & Laffer curve: cutting income/corporate tax rates boosts incentives to work, save, invest, and reduces tax avoidance/evasion. If current tax rate lies ABOVE optimal rate t* (prohibitive zone), cutting taxes can actually RAISE tax revenue. Below t*, cutting taxes REDUCES revenue and widens the budget deficit.',
        'Crowding out: financial crowding out (deficit borrowing pushes up market interest rates, squeezing private C & I) vs resource crowding out (near Yfe, extra G simply bids away scarce workers/materials from the private sector).',
        'Monetary policy effectiveness: hampered by recognition/transmission lags (6–18m), liquidity trap (rates near zero), commercial bank risk aversion, and conflict with exchange rate / external competitiveness.',
        'Supply-side policies: market-based (deregulation, privatisation, tax cuts, labour market flexibility — faster private response, risks higher inequality/Gini) vs interventionist (education, infrastructure, R&D subsidies — fixes market failures & promotes inclusive growth, but long lags and heavy fiscal cost).',
        'Macroeconomic government failure: poor/lagged economic data causing pro-cyclical policy mistakes, political business cycles (pre-election spending booms), unexpected external shocks, and conflicting targets between government and central bank.',
        '20-Mark Paper 4 Evaluation Blueprint: contrast SR vs LR effects · assess spare capacity & elasticity of AS · weigh crowding out & national debt sustainability · consider liquidity trap / confidence · account for external retaliation & policy conflicts · deliver a justified conditional conclusion.',
      ],
      diagramIds: ['econ-a2-laffer'],
    },
  ],

  '9708-11': [
    {
      code: '11.1',
      title: 'Policies to correct disequilibrium in the balance of payments',
      summary:
        'A2 adds the Capital Account and Financial Account to the Current Account and distinguishes expenditure-reducing from expenditure-switching remedies.',
      table: {
        caption: 'Full balance of payments structure (A2 11.1.1)',
        headers: ['Account', 'Contents'],
        rows: [
          ['Current account', 'Trade in goods, trade in services, primary income (wages/dividends/interest), secondary income (remittances/aid).'],
          ['Capital account', 'Capital transfers (debt forgiveness, migrant assets) & non-produced/non-financial assets (patents/copyrights).'],
          ['Financial account', 'FDI, portfolio investment (shares/bonds), other investment (loans), official reserve assets.'],
        ],
      },
      points: [
        'Balance identity: Current + Capital + Financial + Net errors & omissions = 0 (a persistent current account deficit must be financed by a net financial/capital account surplus or running down FX reserves).',
        'Expenditure-reducing policies: contractionary fiscal (↑T, ↓G) or monetary (↑r) → lowers AD and domestic incomes → cuts imports (M). Side effect: recession, unemployment, lower growth.',
        'Expenditure-switching policies: tariffs/quotas, exchange rate depreciation/devaluation, export subsidies → shifts domestic & foreign spending away from imports towards domestic goods. Side effect: imported inflation, retaliation, requires elastic demand.',
        'Evaluation: supply-side competitiveness reforms avoid the recession/inflation conflict but require years to show results.',
      ],
    },
    {
      code: '11.2',
      title: 'Exchange rates (nominal/real, fixed/managed, Marshall–Lerner & J-curve)',
      summary:
        'Evaluate fixed, managed float, and floating systems, distinguish devaluation/revaluation from depreciation/appreciation, and apply Marshall–Lerner and J-curve conditions.',
      definitions: [
        {
          term: 'Real exchange rate',
          text: 'The nominal exchange rate adjusted for differences in relative price levels (inflation) between two countries, measuring true price competitiveness.',
          keywords: ['nominal exchange rate', 'relative price levels', 'competitiveness'],
        },
        {
          term: 'Trade-weighted exchange rate',
          text: 'An index measuring the value of a currency against a basket of foreign currencies, weighted by the proportion of total trade conducted with each partner.',
          keywords: ['basket of foreign currencies', 'weighted', 'proportion of total trade'],
        },
        {
          term: 'Devaluation vs revaluation',
          text: 'Official policy adjustments by a government/central bank under a FIXED exchange rate system: lowering the peg (devaluation) or raising the peg (revaluation).',
          keywords: ['fixed exchange rate', 'lowering', 'raising'],
        },
      ],
      equations: [
        { label: 'Real exchange rate', expr: 'RER = Nominal ER × (P_domestic / P_foreign)', note: 'Rising RER = loss of export competitiveness', example: 'Nominal ER = 1.25, P_dom = 108, P_for = 100 ⇒ RER = 1.25 × (108 / 100) = 1.35.' },
        { label: 'Marshall–Lerner condition', expr: '|PED_X| + |PED_M| > 1', note: 'Condition for depreciation/devaluation to improve CAB', example: '|PED_X| = 0.7 and |PED_M| = 0.5 ⇒ sum = 1.2 > 1 (depreciation improves CAB).' },
      ],
      points: [
        'Fixed exchange rate: central bank pegs currency via buying/selling FX reserves and changing domestic interest rates. Strength: eliminates FX volatility, anchors low inflation. Weakness: huge FX reserves needed, loses independent monetary policy ("impossible trinity"). Managed float: currency floats inside target band with occasional intervention to smooth shocks.',
        'J-curve effect: immediately after a depreciation/devaluation, the current account deficit often WORSENS first because export/import volumes are locked into contracts and inelastic in the short run (|PED_X| + |PED_M| < 1), while import prices rise instantaneously. Over time (long run), consumers/firms switch suppliers so elasticities rise above 1 and CAB improves.',
        'Evaluation: depreciation fails to fix a BoP deficit if domestic inflation erodes the gain (wage-price spiral), if capacity is full (cannot expand export volume), or if exports consist of price-inelastic primary commodities.',
      ],
    },
    {
      code: '11.3',
      title: 'Economic development and indicators',
      summary:
        'Contrast monetary indicators (GDP/GNI/PPP) with composite indicators (HDI, MEW, MPI) and interpret the Kuznets curve.',
      definitions: [
        {
          term: 'Purchasing Power Parity (PPP)',
          text: 'An exchange rate conversion method adjusting nominal income statistics for differences in the local cost of living (price levels) between countries.',
          keywords: ['differences', 'cost of living', 'price levels'],
        },
        {
          term: 'Kuznets curve',
          text: 'An inverted-U hypothesis suggesting that income inequality initially rises during early industrialisation before peaking and falling at higher levels of GDP per capita as welfare/education expand.',
          keywords: ['inverted-U', 'inequality', 'initially rises', 'falling'],
        },
      ],
      table: {
        caption: 'Key economic development indicators (A2 11.3.3)',
        headers: ['Indicator', 'Dimensions measured', 'Key blind spot / limitation'],
        rows: [
          ['Real GDP / GNI per capita (PPP)', 'Average material output / income per head.', 'Ignores inequality, health, education, informal sector & environment.'],
          ['HDI (0–1)', 'Equal geometric mean of health (life exp.), education (schooling yrs), GNI/cap (PPP).', 'Ignores income distribution, political freedom, pollution & gender gaps.'],
          ['MPI (Multidimensional Poverty Index)', 'Headcount × intensity of deprivation in health, education & living standards.', 'Data lags; misses intra-household inequality & relative poverty.'],
          ['MEW (Measure of Economic Welfare)', 'Adjusts GDP + leisure/non-market output − regrettables/pollution.', 'Highly subjective valuation of leisure & environmental damage.'],
        ],
      },
      points: [
        'Comparisons over time & between countries: adjust for inflation (real), population (per capita), cost of living (PPP), exchange rate swings, informal/subsistence production, and data quality differences.',
        'Economies classified by development (high/middle/low income — World Bank thresholds) and structural indicators (primary vs secondary vs tertiary output share).',
      ],
    },
    {
      code: '11.4',
      title: 'Characteristics of countries at different levels of development',
      summary:
        'Cover demographic transition, optimum population, urbanisation, exact Gini coefficient/Lorenz curve calculation, and structural/trade patterns.',
      definitions: [
        {
          term: 'Optimum population',
          text: 'The size of population that, given existing resources and technology, maximises real GDP (output) per capita.',
          keywords: ['existing resources', 'maximises', 'output per capita'],
        },
        {
          term: 'Gini coefficient',
          text: 'Ratio of the area between the 45° line of perfect equality and the Lorenz curve (A) to the total area under the 45° line (A + B).',
          keywords: ['45° line', 'Lorenz curve', 'A + B'],
        },
      ],
      equations: [
        { label: 'Gini coefficient calculation', expr: 'Gini = A / (A + B)', note: '0 = perfect equality; 1 = one person holds all income', example: 'Area A = 0.18, total area A + B = 0.50 ⇒ Gini = 0.18 / 0.50 = 0.36.' },
        { label: 'Natural population change', expr: 'Growth = Birth rate − Death rate + Net migration', note: 'Dependency ratio = (youth + elderly) / working age', example: 'BR 18 − DR 8 + net migration +2 = +12 per 1,000 (+1.2%).' },
      ],
      points: [
        'Worked Gini interpretation: if area A between the 45° line and Lorenz curve is 0.18 and total area under the 45° line (A + B) is 0.50 → Gini = 0.18 / 0.50 = 0.36 (moderate inequality). A Gini of 0.58 signals stark inequality.',
        'Demographic transition & urbanisation: high birth/falling death rates in low-income economies produce high youth dependency ratios; ageing populations raise old-age dependency in high-income economies. Rapid rural-to-urban migration creates agglomeration gains alongside congestion, slums, and informal employment.',
        'Economic structure & trade patterns: low-income economies rely heavily on primary commodities (volatile prices, low YED, deteriorating terms of trade / Prebisch–Singer risk, Dutch disease); middle/high-income economies transition to manufacturing and high-value tertiary services.',
      ],
    },
    {
      code: '11.5',
      title: 'Relationship between countries at different levels of development',
      summary:
        'Evaluate international aid, FDI, multinational companies (MNCs), external debt burdens, and the distinct mandates of the IMF and World Bank.',
      table: {
        caption: 'Key institutions & external flows in development (A2 11.5)',
        headers: ['Flow / body', 'Primary purpose / benefit', 'Major drawback / critique'],
        rows: [
          ['International aid (bilateral/multilateral)', 'Humanitarian relief, infrastructure, health/education without market interest.', 'Aid dependency, corruption, tied aid forcing purchases from donor firms.'],
          ['FDI / MNCs', 'Closes savings & FX gap, creates jobs, technology/skill transfer, tax revenue.', 'Profit repatriation, transfer pricing tax avoidance, crowding out local firms, environmental harm.'],
          ['External debt', 'Finances capital investment & development faster than domestic saving allows.', 'Debt-service outflow crowds out health/education; currency depreciation raises real debt burden.'],
          ['IMF', 'Short-term BoP liquidity & exchange rate stability (structural adjustment loans).', 'Austerity conditions (cuts to subsidies/spending) can deepen recessions & poverty.'],
          ['World Bank', 'Long-term concessionary development loans for poverty reduction & infrastructure.', 'Project governance risks & policy conditionality debates.'],
        ],
      },
      points: [
        'Paper 4 evaluation ("aid vs trade"): trade builds sustainable income, employment, and autonomy without dependency, while aid remains indispensable for immediate crises and public goods where private returns are too low.',
        'Dutch disease / resource curse: a commodity export boom causes currency appreciation, hurting competitiveness of domestic manufacturing and agriculture.',
      ],
    },
    {
      code: '11.6',
      title: 'Globalisation and economic integration',
      summary:
        'Analyse drivers/consequences of globalisation, the ladder of trading blocs, and trade creation vs trade diversion.',
      table: {
        caption: 'Stages of regional economic integration (ascending depth)',
        headers: ['Stage', 'Internal tariffs', 'Common external tariff (CET)', 'Factor mobility / single currency'],
        rows: [
          ['Free Trade Area (FTA)', 'Removed (rules of origin)', 'No (own tariffs)', 'No / No'],
          ['Customs Union', 'Removed', 'Yes', 'No / No'],
          ['Common / Single Market', 'Removed', 'Yes', 'Yes (free L & K) / No'],
          ['Monetary Union (e.g. Eurozone)', 'Removed', 'Yes', 'Yes / Single currency & central bank'],
          ['Full Economic Union', 'Removed', 'Yes', 'Yes / Harmonised fiscal + monetary'],
        ],
      },
      definitions: [
        {
          term: 'Trade creation',
          text: 'Occurs inside a customs union when production shifts from a higher-cost domestic producer to a lower-cost member-country producer (welfare gain).',
          keywords: ['higher-cost domestic', 'lower-cost member-country', 'welfare gain'],
        },
        {
          term: 'Trade diversion',
          text: 'Occurs when a common external tariff causes imports to shift from a lower-cost non-member country to a higher-cost member country (welfare loss).',
          keywords: ['lower-cost non-member', 'higher-cost member', 'welfare loss'],
        },
      ],
      points: [
        'Causes of globalisation: falling transport/ICT costs, WTO trade liberalisation, capital market deregulation, MNC global supply chains. Consequences: lower consumer prices, economies of scale, tech diffusion & poverty reduction vs structural job losses in high-wage industries, rising inequality, tax base erosion, contagion during crises, and carbon emissions from global freight.',
        'Paper 4 evaluation (customs unions): net welfare impact depends on whether trade creation exceeds trade diversion (more likely when member economies are competitive/complementary and external tariffs are low).',
      ],
    },
  ],
};
