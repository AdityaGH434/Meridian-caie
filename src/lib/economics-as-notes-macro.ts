import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Economics (9708) 2026–2028 Syllabus (Version 2)
 * Topics 4–6 (Macroeconomics & International): The macroeconomy,
 * Government macroeconomic intervention, and International economic issues.
 * Strictly AS Level only — zero A2-only topics/formulas (multiplier, MPC/MPS,
 * Phillips curve, Marshall–Lerner/J-curve, fixed ER, Lorenz/Gini calc) included.
 */
export const ECONOMICS_9708_AS_NOTES_MACRO: Record<string, SyllabusSubtopicNote[]> = {
  '9708-4': [
    {
      code: '4.1',
      title: 'National income statistics',
      summary:
        'National income measures the total value of economic output, income, or expenditure generated over a year. Master the exact adjustments between GDP/GNI/NNI, market vs basic prices, and gross vs net.',
      definitions: [
        {
          term: 'Gross Domestic Product (GDP)',
          text: 'The total market value of all final goods and services produced within a country’s geographical borders over a specific time period (usually one year).',
          keywords: ['final goods and services', 'geographical borders', 'time period'],
        },
        {
          term: 'Gross National Income (GNI)',
          text: 'GDP plus net primary income from abroad (factor incomes earned by domestic residents overseas minus factor incomes earned by foreign residents domestically).',
          keywords: ['GDP', 'net primary income from abroad'],
        },
      ],
      equations: [
        { label: 'GNI identity', expr: 'GNI = GDP + net primary income from abroad', note: 'Also called net property income from abroad', example: 'GDP = $500bn, net primary income = +$20bn ⇒ GNI = $520bn.' },
        { label: 'Market prices → basic prices', expr: 'Basic prices = Market prices − indirect taxes + subsidies', note: 'Removes price distortions caused by government taxes/subsidies', example: 'Market $100bn − taxes $15bn + subsidies $5bn = $90bn at basic prices.' },
        { label: 'Gross → net (NNI)', expr: 'NNI = GNI − depreciation (capital consumption)', note: 'Accounts for wear and tear on capital stock', example: 'GNI = $520bn, depreciation = $40bn ⇒ NNI = $480bn.' },
      ],
      points: [
        'Three equivalent measurement methods: output (value added to avoid double counting), income (sum of wages, rent, interest, profit — excluding transfer payments!), and expenditure (C + I + G + X − M).',
        'Evaluation trigger: Comparing GDP across time or countries requires converting to real (inflation-adjusted) and per capita values; GDP excludes the informal/shadow economy, unpaid household work, and negative environmental impacts.',
        'Examiner trap: Never include transfer payments (pensions, unemployment benefits) or second-hand goods in national income — no new output is produced.',
      ],
    },
    {
      code: '4.2',
      title: 'Introduction to the circular flow of income',
      summary:
        'The circular flow tracks money moving between households, firms, government, the financial sector, and overseas economies. (Multiplier and marginal/average propensities are NOT required at AS Level.)',
      definitions: [
        {
          term: 'Injections (J)',
          text: 'Additions of spending into the circular flow of income that do not originate from domestic households: investment (I), government spending (G), and export revenue (X).',
          keywords: ['additions', 'investment', 'government spending', 'export'],
        },
        {
          term: 'Leakages / withdrawals (W)',
          text: 'Income leaving the circular flow of domestic spending: savings (S), taxation (T), and import expenditure (M).',
          keywords: ['leaving', 'savings', 'taxation', 'import'],
        },
      ],
      equations: [
        { label: 'Closed economy equilibrium', expr: 'S + T = I + G', note: 'No international trade sector (X = M = 0)', example: 'S ($60bn) + T ($40bn) = $100bn = I ($70bn) + G ($30bn).' },
        { label: 'Open economy equilibrium', expr: 'S + T + M = I + G + X', note: 'Planned withdrawals W equal planned injections J', example: 'S ($60bn) + T ($40bn) + M ($50bn) = $150bn = I ($70bn) + G ($30bn) + X ($50bn).' },
      ],
      points: [
        'Closed economy without government: S = I. With government: S + T = I + G. Open economy: S + T + M = I + G + X.',
        'Disequilibrium chain of analysis: if J > W (e.g. investment boom), national income expands until leakages rise back to match injections; if J < W (e.g. surge in saving/imports), national income contracts.',
        'AS scope reminder: do NOT bring in multiplier formulae (1 / (1 − MPC)) or MPC/APS calculations — those are A2 Topic 9.1 only.',
      ],
      diagramIds: ['econ-circular-flow'],
    },
    {
      code: '4.3',
      title: 'Aggregate Demand and Aggregate Supply (AD/AS) analysis',
      summary:
        'AD/AS models macroeconomic equilibrium — determining the overall price level (PL), real GDP (Y), and employment level.',
      definitions: [
        {
          term: 'Aggregate Demand (AD)',
          text: 'The total planned spending on domestically produced goods and services in an economy at each given average price level over a period of time.',
          keywords: ['total planned spending', 'domestically produced', 'average price level'],
        },
        {
          term: 'Aggregate Supply (AS)',
          text: 'The total planned output of goods and services that all firms in an economy are willing and able to produce at each given average price level.',
          keywords: ['total planned output', 'willing and able', 'average price level'],
        },
      ],
      equations: [
        { label: 'Aggregate Demand identity', expr: 'AD = C + I + G + (X − M)', note: 'Consumption + Investment + Gov. spending + Net exports', example: 'C $300 + I $80 + G $100 + (X $70 − M $50) = $500bn.' },
      ],
      points: [
        'Why AD slopes downward: (1) Wealth effect (higher PL lowers real value of money assets → ↓C), (2) Interest-rate effect (higher PL raises demand for money → ↑interest rates → ↓C, ↓I), (3) International trade/competitiveness effect (higher domestic PL makes exports less competitive → ↓X, ↑M).',
        'AD shifters (non-price): changes in consumer confidence, interest rates, disposable income/taxes (C); business confidence, borrowing costs (I); fiscal policy (G); foreign incomes, exchange rates (X − M).',
        'SRAS (upward-sloping): higher PL raises firm revenue while some input costs (e.g. fixed-wage contracts) stay temporarily sticky, incentivising more output. Shifts LEFT if wages, oil/raw materials, or business taxes rise; RIGHT if input costs fall or subsidies rise.',
        'LRAS shapes: Classical vertical line at full-employment output Yfe (output determined by productive capacity, independent of PL) vs Keynesian 3-section curve (horizontal/elastic with spare capacity → upward-sloping bottleneck → vertical at Yfe).',
        'Movement along vs shift: a change in average PL causes movement ALONG AD/AS; changes in C, I, G, X, M shift AD; changes in factor quantity/quality/technology shift LRAS.',
        'Evaluation trigger: The impact of a rightward AD shift on real GDP vs inflation depends critically on where the economy sits on the AS curve — large real output gain with spare capacity, mostly inflation near Yfe.',
        'Examiner trap: Label macro axes strictly as "Price Level (PL)" and "Real GDP (Y)" — NEVER "P" and "Q" (those belong to micro D/S diagrams!).',
      ],
      diagramIds: ['econ-ad-as'],
    },
    {
      code: '4.4',
      title: 'Economic growth',
      summary:
        'Economic growth measures the expansion in an economy’s real output (actual growth) or productive potential (potential growth) over time.',
      definitions: [
        {
          term: 'Economic growth',
          text: 'An increase in the real value of goods and services produced in an economy over a period of time (actual growth), or an expansion in productive capacity (potential growth).',
          keywords: ['real value', 'goods and services', 'productive capacity'],
        },
        {
          term: 'Real GDP',
          text: 'GDP measured at constant prices, adjusted to remove the distorting effect of inflation.',
          keywords: ['constant prices', 'inflation'],
        },
      ],
      equations: [
        { label: 'Annual real GDP growth rate', expr: 'Growth (%) = ((Real GDP₂ − Real GDP₁) / Real GDP₁) × 100%', note: 'Always use REAL, not nominal, GDP', example: 'Real GDP rises from $400bn to $412bn ⇒ (12 / 400) × 100% = +3.0%.' },
        { label: 'Nominal → Real GDP', expr: 'Real GDP = (Nominal GDP / Price Index) × 100', note: 'Base year price index = 100', example: 'Nominal GDP $420bn, price index 105 ⇒ (420 / 105) × 100 = $400bn.' },
      ],
      points: [
        'Causes of actual growth (AD shifts right): rising C, I, G, or (X − M). Causes of potential growth (LRAS shifts right / PPC shifts out): capital investment, technological innovation, human capital improvements, resource discovery, productivity gains.',
        'Benefits: higher average incomes/living standards, lower cyclical unemployment, stronger tax revenues (fiscal dividend) enabling better public services.',
        'Costs: demand-pull inflation if approaching Yfe, current account deterioration (higher income pulls in imports), environmental degradation/resource depletion, wider income inequality.',
        'Evaluation trigger: Rapid growth does NOT guarantee higher welfare for everyone — check real GDP per capita, income distribution, inflation, and environmental sustainability.',
      ],
    },
    {
      code: '4.5',
      title: 'Unemployment',
      summary:
        'Unemployment represents an under-utilisation of labour (a position inside the PPC), carrying economic, fiscal, and social costs.',
      definitions: [
        {
          term: 'Unemployment',
          text: 'People of working age who are without a job, willing and able to work, and actively seeking employment at the current wage rate.',
          keywords: ['working age', 'willing and able', 'actively seeking'],
        },
      ],
      equations: [
        { label: 'Unemployment rate', expr: 'Rate (%) = (Unemployed / Labour Force) × 100%', note: 'Labour force = employed + unemployed', example: '2 million unemployed out of a 40 million labour force ⇒ (2 / 40) × 100% = 5.0%.' },
      ],
      table: {
        caption: 'Five types of unemployment (AS 4.5.3)',
        headers: ['Type', 'Cause', 'Primary remedy'],
        rows: [
          ['Frictional', 'Short-term search time between jobs or entering the workforce.', 'Better job information & recruitment matching.'],
          ['Structural', 'Long-term mismatch between worker skills/location and shrinking industries.', 'Retraining, education & labour mobility schemes.'],
          ['Cyclical (demand-deficient)', 'Downturn in the economic cycle causing AD to fall below Yfe.', 'Expansionary fiscal or monetary policy to boost AD.'],
          ['Seasonal', 'Predictable fluctuations in demand across seasons (e.g. tourism, harvest).', 'Diversification into off-season industries.'],
          ['Technological', 'Automation or AI displacing workers performing routine tasks.', 'Upskilling/reskilling towards complementary roles.'],
        ],
      },
      points: [
        'Measurement difficulties: claimant count (excludes those ineligible for benefits) vs labour force survey (ILO — expensive, sampling error); both struggle with hidden unemployment (discouraged workers), underemployment (part-time wanting full-time), and informal-sector work.',
        'Consequences: lost real output (inside PPC), lower tax receipts & higher welfare spending (budget deficit), skill erosion during long-term unemployment, and social hardship/inequality.',
      ],
    },
    {
      code: '4.6',
      title: 'Price stability',
      summary:
        'Price stability means low, predictable inflation. Distinguish precisely between inflation, disinflation, and deflation, and between nominal (money) and real data.',
      definitions: [
        {
          term: 'Inflation',
          text: 'A sustained rise in the general (average) price level of goods and services over time, causing a fall in the purchasing power of money.',
          keywords: ['sustained rise', 'general', 'price level', 'purchasing power'],
        },
        {
          term: 'Disinflation',
          text: 'A fall in the RATE of inflation (e.g. from 6% to 3%) — the average price level is STILL rising, just more slowly.',
          keywords: ['fall in the rate', 'still rising'],
        },
        {
          term: 'Deflation',
          text: 'A sustained fall in the general price level (negative inflation rate), increasing the real value of money and debt.',
          keywords: ['sustained fall', 'negative inflation'],
        },
      ],
      equations: [
        { label: 'CPI inflation rate', expr: 'Inflation (%) = ((CPI₂ − CPI₁) / CPI₁) × 100%', note: 'Weighted basket index; base year = 100', example: 'CPI rises from 120 to 123 ⇒ (3 / 120) × 100% = 2.5%.' },
        { label: 'Real vs nominal value', expr: 'Real change ≈ Nominal change − Inflation rate', note: 'e.g. +4% wage rise with +6% inflation ≈ −2% real wage', example: 'Nominal savings interest +5% minus inflation 3% ≈ +2% real return.' },
      ],
      points: [
        'CPI measurement: household survey tracks representative basket of goods/services, weighted by proportion of household expenditure, compared to base year (100). Difficulties: outdated weights, quality improvements not captured, new products lag, individual households differ from the "average" basket.',
        'Demand-pull inflation: AD shifts right faster than AS (excess aggregate demand near full capacity Yfe).',
        'Cost-push inflation: SRAS shifts left due to rising production costs (wages above productivity, imported energy/raw materials, indirect taxes).',
        'Consequences of high inflation: menu costs, shoe-leather costs, eroded real savings/fixed incomes, falling export competitiveness, wage-price spirals, investment uncertainty. Consequences of deflation: delayed consumption (waiting for lower prices), rising real debt burden, falling output and rising unemployment.',
        'Examiner trap: NEVER write "deflation" when inflation slows from 5% to 2% — that is DISINFLATION (prices still rose by 2%).',
      ],
    },
  ],

  '9708-5': [
    {
      code: '5.1',
      title: 'Government macroeconomic policy objectives',
      summary:
        'At AS Level, focus on three core macroeconomic objectives — price stability, low unemployment, and sustainable economic growth — and how fiscal, monetary, and supply-side instruments target them. (Policy conflicts/trade-offs and the Phillips curve are A2 Topic 10.)',
      table: {
        caption: 'Core AS macroeconomic objectives',
        headers: ['Objective', 'Why it matters'],
        rows: [
          ['Price stability', 'Low, steady inflation preserves purchasing power, supports export competitiveness, and aids business investment planning.'],
          ['Low unemployment', 'Minimises lost output, reduces welfare budget pressure, and avoids social costs of joblessness.'],
          ['Economic growth', 'Raises real GDP per capita and living standards while boosting tax receipts for public services.'],
        ],
      },
      points: [
        'Evaluation trigger: Policy effectiveness depends on the initial state of the economy (spare capacity vs full employment), consumer/business confidence, and implementation/time lags.',
      ],
    },
    {
      code: '5.2',
      title: 'Fiscal policy',
      summary:
        'Fiscal policy uses government taxation (T) and government spending (G) via the annual budget to influence aggregate demand, output, price level, and employment.',
      definitions: [
        {
          term: 'Government budget',
          text: 'An annual financial statement comparing planned government tax revenue and planned government expenditure.',
          keywords: ['tax revenue', 'government expenditure'],
        },
        {
          term: 'Budget deficit vs surplus',
          text: 'A deficit occurs when government expenditure exceeds tax revenue (G > T), requiring borrowing; a surplus occurs when revenue exceeds expenditure (T > G).',
          keywords: ['expenditure exceeds tax revenue', 'borrowing'],
        },
        {
          term: 'National debt',
          text: 'The cumulative total stock of past government budget deficits that remains owed to domestic and foreign lenders.',
          keywords: ['cumulative total stock', 'past government budget deficits'],
        },
      ],
      equations: [
        { label: 'Average rate of tax (art)', expr: 'art = (Total tax paid / Total income) × 100%', note: 'Proportion of total income paid in tax', example: '$10,000 tax paid on $50,000 income ⇒ (10,000 / 50,000) × 100% = 20%.' },
        { label: 'Marginal rate of tax (mrt)', expr: 'mrt = (ΔTax paid / ΔIncome) × 100%', note: 'Tax paid on the last extra unit of income', example: 'Extra $3,000 tax on an extra $10,000 income ⇒ (3,000 / 10,000) × 100% = 30%.' },
      ],
      table: {
        caption: 'Tax structures (AS 5.2.4)',
        headers: ['Structure', 'Relationship between mrt & art', 'Effect as income rises'],
        rows: [
          ['Progressive (e.g. banded income tax)', 'mrt > art', '% of income paid in tax RISES as income rises.'],
          ['Proportional (flat tax)', 'mrt = art', '% of income paid in tax stays CONSTANT.'],
          ['Regressive (e.g. specific VAT/excise)', 'mrt < art', '% of income paid in tax FALLS as income rises (hits poor harder).'],
        ],
      },
      points: [
        'Direct taxes (levied directly on income/wealth, e.g. income tax, corporation tax) vs Indirect taxes (levied on expenditure, e.g. VAT/GST, excise duties). Reasons for taxation: raise revenue for public/merit goods, redistribute income, discourage demerit goods, manage AD.',
        'Capital spending (long-term assets/infrastructure: roads, hospitals — boosts BOTH AD and LRAS) vs Current spending (day-to-day running costs: wages, maintenance, benefits — mostly AD).',
        'Expansionary fiscal policy: ↑G and/or ↓T → ↑AD → shifts AD right → higher real GDP & employment (risks higher PL if near Yfe, plus bigger budget deficit/national debt). Contractionary fiscal policy: ↓G and/or ↑T → ↓AD → reduces demand-pull inflation (risks slower growth / higher unemployment).',
        'Evaluation trigger: Fiscal policy faces time lags, high existing national debt constraints, and possible crowding out (government borrowing raises interest rates and reduces private investment).',
      ],
    },
    {
      code: '5.3',
      title: 'Monetary policy',
      summary:
        'Monetary policy is conducted by the central bank using interest rates, money supply, and credit regulations to manage aggregate demand and maintain price stability.',
      definitions: [
        {
          term: 'Monetary policy',
          text: 'The use of interest rates, the money supply, and credit regulations by a central bank to influence aggregate demand, inflation, output, and employment.',
          keywords: ['interest rates', 'money supply', 'credit regulations', 'central bank'],
        },
      ],
      points: [
        'Three AS tools: (1) Base interest rate (cost of borrowing & reward for saving), (2) Money supply (availability of liquidity in the banking system), (3) Credit regulations (controls on bank lending, loan-to-income rules, reserve/margin limits).',
        'Expansionary monetary policy chain: ↓interest rate / ↑money supply / looser credit → cheaper borrowing & lower incentive to save → ↑C and ↑I → AD shifts right → higher real GDP & employment (and upward pressure on PL near Yfe).',
        'Contractionary monetary policy chain: ↑interest rate / tighter credit → higher mortgage/loan repayments & higher reward for saving → ↓C and ↓I → AD shifts left → cools demand-pull inflation (risks slower growth and unemployment).',
        'Evaluation trigger: Time lags (6–18 months for rate changes to filter through), weak potency when business/consumer confidence is depressed during a recession (or rates are already near 0%), and uneven impact across indebted vs saver households.',
      ],
    },
    {
      code: '5.4',
      title: 'Supply-side policy',
      summary:
        'Supply-side policies aim to increase long-run productivity and productive capacity, shifting the LRAS curve rightward to achieve non-inflationary economic growth.',
      definitions: [
        {
          term: 'Supply-side policy',
          text: 'Government measures designed to increase the productivity, efficiency, and productive capacity of an economy, shifting the LRAS curve to the right.',
          keywords: ['productivity', 'productive capacity', 'LRAS', 'right'],
        },
      ],
      table: {
        caption: 'Key AS supply-side policy tools & transmission',
        headers: ['Tool', 'Mechanism shifting LRAS right'],
        rows: [
          ['Education & training', 'Builds human capital → higher labour productivity and lower structural unemployment.'],
          ['Infrastructure investment', 'Better roads, rail, power & broadband lower firms’ transport/logistics costs and attract FDI.'],
          ['Support for R&D / technology', 'Subsidies or tax credits spur innovation, automation, and efficiency gains.'],
          ['Deregulation & competition policy', 'Lowers barriers to entry, removes restrictive red tape, forces firms to innovate and cut costs.'],
          ['Income/corporate tax cuts', 'Stronger incentive to work, invest, and take entrepreneurial risk (also raises AD in SR).'],
        ],
      },
      points: [
        'AD/AS outcome: LRAS shifts right (Yfe₁ → Yfe₂) → higher real output and employment with LOWER average price level (PL₁ → PL₂) — avoiding the inflation bottleneck caused by demand-side policy alone.',
        'Evaluation trigger: Very LONG time lags (years/decades for education or rail projects to take effect), heavy short-run fiscal opportunity cost (for interventionist spending), and potential equity concerns (e.g. deregulation or cutting top taxes may widen inequality).',
      ],
    },
  ],

  '9708-6': [
    {
      code: '6.1',
      title: 'The reasons for international trade',
      summary:
        'Countries trade to consume beyond their domestic PPC by specialising where they hold comparative advantage. Always support advantage arguments with a simple numerical output table.',
      definitions: [
        {
          term: 'Absolute advantage',
          text: 'When a country can produce more of a good than another country using the same quantity of resources (or the same output using fewer resources).',
          keywords: ['more of a good', 'same quantity of resources'],
        },
        {
          term: 'Comparative advantage',
          text: 'When a country can produce a good at a lower opportunity cost than another country.',
          keywords: ['lower opportunity cost'],
        },
        {
          term: 'Terms of trade',
          text: 'The ratio of an index of a country’s average export prices to an index of its average import prices, multiplied by 100.',
          keywords: ['index of', 'export prices', 'import prices', '100'],
        },
      ],
      equations: [
        { label: 'Terms of trade (ToT)', expr: 'ToT = (Export price index / Import price index) × 100', note: 'Base year = 100; >100 = improvement (more imports per export unit)', example: 'Export index 112, Import index 105 ⇒ (112 / 105) × 100 = 106.7 (improvement).' },
      ],
      points: [
        'Trading possibility curve (TPC): sits outside the domestic PPC when trade occurs at mutually beneficial terms of trade (between each country’s domestic opportunity cost ratio), proving consumers enjoy combinations unattainable in autarky.',
        'Worked ToT interpretation: if Export Price Index rises to 112 and Import Price Index rises to 105 → ToT = (112/105) × 100 = 106.7 (improvement — each export unit buys 6.7% more imports). Causes: rising export demand/commodity prices, cost-push inflation at home, or currency appreciation.',
        'Limitations of comparative advantage: assumes zero transport costs, constant opportunity costs, perfect factor mobility within a country (immobile across borders), free trade with zero tariffs, and ignores over-specialisation/strategic vulnerability.',
        'Examiner trap: An "improvement" in the terms of trade (higher export prices relative to import prices) does NOT automatically improve the current account balance — if export demand is price elastic, total export revenue may actually fall!',
      ],
    },
    {
      code: '6.2',
      title: 'Protectionism',
      summary:
        'Protectionism restricts free international trade to shield domestic industries from foreign competition, at the cost of higher consumer prices and reduced allocative efficiency.',
      table: {
        caption: 'Five tools of protectionism (AS 6.2.2)',
        headers: ['Tool', 'How it works', 'Key effect / drawback'],
        rows: [
          ['Tariff', 'Tax on imported goods raising world price Pw → Pw+t.', 'Raises govt revenue & domestic output; cuts imports & consumer surplus; causes 2 DWL triangles.'],
          ['Import quota', 'Physical limit on the volume/value of imports allowed.', 'Raises domestic price to Pq; no guaranteed govt revenue (quota rent goes to importers/licences).'],
          ['Export subsidy', 'Govt payment per unit to domestic exporters.', 'Lowers export price & expands X, but heavy fiscal cost & risk of foreign retaliation.'],
          ['Embargo', 'Complete legal ban on trade in a product or with a country.', 'Used for political, health, or safety grounds; eliminates imports completely.'],
          ['Red tape (admin barriers)', 'Complex safety standards, customs checks, or licensing.', 'Disguised non-tariff barrier raising import compliance costs & delays.'],
        ],
      },
      points: [
        'Arguments FOR protectionism: infant industry protection, preventing structural unemployment / protecting sunset industries, anti-dumping, safeguarding strategic/essential goods (food, defence), correcting a current account deficit, raising tariff revenue (developing economies).',
        'Arguments AGAINST protectionism: higher prices & less choice for consumers, higher input costs for domestic firms, risk of trade-war retaliation, loss of comparative advantage efficiency, reduced incentive for protected firms to innovate.',
        'Evaluation trigger: Protectionism is easiest to justify temporarily (e.g. infant industries) — in the long run, protected firms often remain inefficient and dependent on state support.',
      ],
      diagramIds: ['econ-tariff-quota'],
    },
    {
      code: '6.3',
      title: 'Current account of the balance of payments',
      summary:
        'The current account records all cross-border flows of goods, services, primary income, and secondary income over a year. (Capital & financial accounts are A2 Topic 11.1.)',
      equations: [
        { label: 'Balance of trade in goods', expr: 'Goods balance = Export of goods − Import of goods', note: 'Visible trade balance', example: 'Exports $80bn − Imports $95bn = −$15bn (deficit).' },
        { label: 'Balance of trade in services', expr: 'Services balance = Export of services − Import of services', note: 'Invisible trade (tourism, banking, shipping)', example: 'Exports $40bn − Imports $30bn = +$10bn (surplus).' },
        { label: 'Goods & services balance', expr: 'Trade balance = Goods balance + Services balance', note: 'Equals net exports (X − M) in AD', example: '−$15bn + $10bn = −$5bn overall trade deficit.' },
        { label: 'Current Account Balance (CAB)', expr: 'CAB = Trade in goods + Trade in services + Primary income + Secondary income', note: 'Deficit if CAB < 0; Surplus if CAB > 0', example: '−$15bn + $10bn + $4bn + (−$2bn) = −$3bn current account deficit.' },
      ],
      table: {
        caption: 'Four components of the current account (AS 6.3.1)',
        headers: ['Component', 'Examples of credit (+) / debit (−) flows'],
        rows: [
          ['Trade in goods', 'Physical merchandise: cars, grain, electronics, oil.'],
          ['Trade in services', 'Intangibles: tourism, insurance, finance, consultancy, freight.'],
          ['Primary income', 'Wages, dividends, interest, profits earned on cross-border labour/investments.'],
          ['Secondary income', 'Current transfers without return: remittances, foreign aid, EU/UN contributions.'],
        ],
      },
      points: [
        'Causes of a current account deficit: strong domestic GDP growth (pulling in imports), high domestic inflation / lost competitiveness, overvalued/appreciated exchange rate, structural decline in export industries, high interest/dividend outflows.',
        'Consequences: persistent deficit reduces net exports (X − M) → shifts AD left → downward pressure on GDP and jobs, and requires external financing/borrowing; persistent surplus boosts AD but may stoke demand-pull inflation and trade partner tensions.',
        'Examiner trap: A deficit on trade in goods alone does NOT guarantee a current account deficit — a large services or primary income surplus can offset it!',
      ],
    },
    {
      code: '6.4',
      title: 'Exchange rates',
      summary:
        'A floating exchange rate is determined purely by demand and supply in the foreign exchange market without central bank intervention. (Fixed/managed systems, Marshall–Lerner, and J-curve are A2 Topic 11.2.)',
      definitions: [
        {
          term: 'Exchange rate',
          text: 'The price of one currency expressed in terms of another currency (e.g. £1 = $1.25).',
          keywords: ['price of one currency', 'another currency'],
        },
        {
          term: 'Appreciation',
          text: 'A rise in the external value of a currency under a floating exchange rate system, driven by higher demand or lower supply.',
          keywords: ['rise', 'external value', 'floating exchange rate'],
        },
        {
          term: 'Depreciation',
          text: 'A fall in the external value of a currency under a floating exchange rate system, driven by lower demand or higher supply.',
          keywords: ['fall', 'external value', 'floating exchange rate'],
        },
      ],
      points: [
        'Drivers of demand for domestic currency: exports of goods/services (X), inward investment/FDI, higher domestic interest rates attracting hot money inflows, positive speculation.',
        'Drivers of supply of domestic currency: imports of goods/services (M), outward investment/FDI, lower domestic interest rates prompting outflows, tourism abroad.',
        'AD/AS impact of depreciation: exports become cheaper in foreign currency & imports dearer domestically → (X − M) rises (AD shifts right) AND imported raw material costs rise (SRAS shifts left) → upward pressure on price level (imported inflation) and uncertain net output effect depending on spare capacity and elasticities.',
        'AD/AS impact of appreciation: exports dearer & imports cheaper → (X − M) falls (AD shifts left) AND lower imported input costs (SRAS shifts right) → disinflationary pressure and slower growth/jobs in export sectors.',
        'Examiner trap: Use "appreciation/depreciation" for FLOATING rates — never "revaluation/devaluation" (those terms apply strictly to fixed exchange rate systems at A2!).',
      ],
      diagramIds: ['econ-floating-fx'],
    },
    {
      code: '6.5',
      title: 'Policies to correct imbalances in the current account',
      summary:
        'Governments pursue a stable current account balance to avoid unsustainable debt or inflation. Fiscal, monetary, supply-side, and protectionist policies each affect CAB via distinct channels.',
      table: {
        caption: 'Effect of AS macroeconomic & trade policies on a current account deficit',
        headers: ['Policy approach', 'Mechanism on current account', 'Key evaluation / side effect'],
        rows: [
          ['Contractionary fiscal / monetary', '↑T / ↓G / ↑interest rates → ↓AD → lower incomes → ↓demand for imports (M).', 'Slows GDP growth & raises unemployment; ↑interest rates may cause currency appreciation, hurting X.'],
          ['Supply-side policies', '↑productivity & ↓unit costs → lower export prices & higher quality → ↑X & ↓M over time.', 'Most sustainable long-run fix with growth, but very long time lags & high fiscal cost.'],
          ['Protectionism (tariffs/quotas)', 'Directly raises import prices or caps import volume → ↓M.', 'Risk of retaliation hitting X, higher domestic consumer prices & input costs, loss of efficiency.'],
        ],
      },
      points: [
        'Chain of analysis: Always distinguish policies that cut domestic spending on imports (contractionary fiscal/monetary) from policies that boost underlying price/non-price competitiveness of exports (supply-side).',
        'Evaluation trigger: A policy’s success depends on foreign retaliation, the elasticity of demand for exports and imports (short-run vs long-run — formal Marshall–Lerner/J-curve mechanics sit in A2 11.2.5), and domestic spare capacity.',
      ],
    },
  ],
};
