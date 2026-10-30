/* Question bank — Module 6: Integrated Supply Chain Analytics (OLMDS609)
   Source: OLMDS609-QB, Module 6 (Part A: 50 MCQs, Part B: 10 numericals, Part C: 5 descriptive).
   partA.a = answer index printed in the QB key. partB.a = arithmetically correct option (the QB's own ✅ correction);
   the originally printed "Answer:" line is quoted in every explanation where it differs. */
window.QUIZ_DATA = {
  partA: [
    { q: "1. What does CPFR stand for?",
      o: ["Collaborative Planning, Forecasting, and Replenishment", "Coordinated Procurement, Forecasting, and Reporting", "Customer Planning, Fulfillment, and Review", "Corporate Planning, Forecasting, and Response"], a: 0,
      e: "CPFR = <b>Collaborative Planning, Forecasting and Replenishment</b>, the business model published by VICS (now GS1 US) in 1998 after the Walmart – Warner-Lambert (Listerine) pilot. The key word is <i>Collaborative</i>: retailer and supplier plan, forecast and refill stock <i>together</i>. The other three are made-up expansions — none of them is a recognised supply-chain standard.", tag: "CPFR" },
    { q: "2. The main objective of CPFR is to:",
      o: ["Eliminate forecasting", "Improve coordination between supply chain partners", "Reduce supplier count", "Increase product variety"], a: 1,
      e: "CPFR exists to <b>coordinate trading partners</b> so they work from one shared plan and one shared forecast. It does not eliminate forecasting (A) — it improves it; cutting the number of suppliers (C) is supply-base rationalisation, a different decision; product variety (D) is a marketing choice. Analogy: you and the milkman agree on next week’s needs (guests coming on Sunday) instead of each guessing.", tag: "CPFR" },
    { q: "3. DDSN stands for:",
      o: ["Demand-Driven Supply Network", "Data-Driven Supply Network", "Distribution and Delivery Supply Network", "Dynamic Demand Sharing Network"], a: 0,
      e: "DDSN = <b>Demand-Driven Supply Network</b> (term popularised by AMR Research, ~2005): a network that senses real customer demand and lets it pull supply. ‘Data-Driven’ (B) sounds plausible but the D stands for Demand. Note: Part C Q2 and Part B Q10 of this QB write ‘decentralized supply network’ — see the Errata section.", tag: "DDSN" },
    { q: "4. The goal of DDSN is to:",
      o: ["Increase inventory levels", "Synchronize supply with real-time demand signals", "Focus on internal manufacturing only", "Reduce data sharing"], a: 1,
      e: "DDSN <b>synchronises supply with real-time demand signals</b> (POS data, e-commerce orders, IoT shelf sensors). It usually <i>lowers</i> inventory (A is the opposite), it spans the whole network of suppliers and partners (not only internal plants, C), and it depends on <i>more</i> data sharing, not less (D).", tag: "DDSN" },
    { q: "5. A Make-or-Buy decision involves:",
      o: ["Whether to produce a product internally or outsource it", "Deciding where to sell products", "Selecting a transportation route", "Choosing between suppliers"], a: 0,
      e: "Make-or-buy = <b>produce in-house (insource) vs. purchase from an outside supplier (outsource)</b>. Where to sell (B) is a market/channel decision, route selection (C) is transport planning, and choosing between suppliers (D) happens only <i>after</i> you have decided to buy. Example: Apple designs iPhones but buys assembly from Foxconn.", tag: "Make/Buy" },
    { q: "6. The key factor in Make/Buy analysis is:",
      o: ["Core competency and total cost comparison", "Marketing strategy", "Employee motivation", "Advertising cost"], a: 0,
      e: "The two pillars are <b>strategic</b> (is the activity a core competency we must control?) and <b>economic</b> (total cost to make vs. total landed cost to buy). Marketing strategy, motivation and advertising may matter indirectly but are not the deciding factors.", tag: "Make/Buy" },
    { q: "7. Total Supply Chain Cost includes:",
      o: ["Production cost only", "All costs from procurement to customer delivery", "Marketing and HR cost", "Only logistics cost"], a: 1,
      e: "Total supply chain cost (TSCC) is <b>end-to-end</b>: procurement + production + inventory holding + warehousing + transport + order handling + service/stock-out costs, up to delivery to the customer. A and D each take only one slice; C lists functions outside the physical supply chain.", tag: "Total SC cost" },
    { q: "8. Transfer pricing in supply chains refers to:",
      o: ["Setting prices for transactions between divisions of the same firm", "Setting prices for external sales", "Government tax pricing", "Import duty pricing"], a: 0,
      e: "A <b>transfer price</b> is the internal price one division charges another division of the same company (e.g., Tata Steel supplying steel to a Tata group unit, or an engine plant ‘selling’ engines to the assembly plant). External sales prices (B) are ordinary prices; tax authorities regulate transfer prices (arm’s-length rule) but do not set them (C); import duties (D) are customs matters.", tag: "Transfer pricing" },
    { q: "9. The purpose of transfer pricing is to:",
      o: ["Maximize internal accounting profit", "Allocate revenues and costs among internal units fairly", "Increase supplier competition", "Eliminate taxation"], a: 1,
      e: "A transfer price <b>splits the company’s profit between internal units fairly</b> so each division can be evaluated as a profit centre. It cannot ‘maximize’ total profit by itself (A): the internal sale is revenue for one division and an equal cost for the other, so it cancels out at company level. It has nothing to do with supplier competition (C), and it cannot legally eliminate tax (D) — tax authorities insist on arm’s-length prices.", tag: "Transfer pricing" },
    { q: "10. Revenue management focuses on:",
      o: ["Pricing and capacity allocation to maximize revenue", "Reducing sales prices", "Improving production efficiency", "Managing employee payroll"], a: 0,
      e: "Revenue management = deciding <b>which price to offer to which customer and how much capacity to keep for each price class</b>, to get the most revenue out of fixed capacity. It does not mean simply cutting prices (B); production efficiency (C) is a cost topic; payroll (D) is HR.", tag: "Revenue mgmt" },
    { q: "11. Yield management is mainly used in:",
      o: ["Service industries with perishable capacity (e.g., airlines, hotels)", "Manufacturing industries only", "Raw material procurement", "Financial auditing"], a: 0,
      e: "Yield management fits businesses whose capacity <b>perishes</b>: an empty seat on today’s IndiGo flight or an unsold Taj hotel room tonight can never be sold again. It is not limited to manufacturing (B); procurement (C) and auditing (D) do not sell perishable capacity.", tag: "Yield mgmt" },
    { q: "12. The goal of yield management is to:",
      o: ["Maximize utilization and revenue through dynamic pricing", "Minimize customer service", "Fix prices permanently", "Increase production cost"], a: 0,
      e: "Yield management <b>raises both utilisation (fill the seats/rooms) and revenue (sell them at the best price)</b> using dynamic, demand-based prices. Fixed prices (C) are exactly what it replaces; B and D are nonsense distractors.", tag: "Yield mgmt" },
    { q: "13. Economies of scale refer to:",
      o: ["Cost advantages from increasing production volume", "Reducing prices for small-scale production", "Increasing costs per unit", "Hiring more labor for less output"], a: 0,
      e: "Economies of scale = <b>average cost per unit falls as volume rises</b>, mainly because fixed costs are spread over more units (AC = F/Q + v), plus bulk-buying discounts and specialisation. C describes diseconomies of scale; B and D are wrong.", tag: "Economies of scale" },
    { q: "14. Product changes affect the supply chain by:",
      o: ["Modifying sourcing, manufacturing, and distribution structures", "Increasing employee turnover", "Reducing customer satisfaction automatically", "Simplifying logistics always"], a: 0,
      e: "A product change (new material, new part, new pack size) <b>ripples through sourcing (new suppliers), manufacturing (new tooling, routings) and distribution (new packaging, storage, transport)</b>. B is unrelated; C and D use absolute words (‘automatically’, ‘always’) — a red flag in MCQs.", tag: "Product change" },
    { q: "15. In CPFR, forecasting accuracy improves through:",
      o: ["Collaborative data sharing among partners", "Isolated planning", "Demand guessing", "Eliminating suppliers"], a: 0,
      e: "Accuracy improves because the retailer shares POS data, promotions and store openings while the supplier shares capacity and market intelligence — <b>one shared forecast built from both sides’ information</b>. Isolated planning (B) and guessing (C) are what CPFR fixes.", tag: "CPFR" },
    { q: "16. The major advantage of DDSN is:",
      o: ["Responsiveness to market demand", "Cost rigidity", "Supplier isolation", "Increased bureaucracy"], a: 0,
      e: "DDSN’s main advantage is <b>responsiveness</b>: the network reacts to what customers are actually buying now. B, C and D are all weaknesses, not advantages.", tag: "DDSN" },
    { q: "17. The Make-or-Buy decision can be analyzed using:",
      o: ["Cost-benefit and risk analysis", "Random selection", "Trial and error", "Intuition alone"], a: 0,
      e: "Make-or-buy is analysed with <b>cost-benefit analysis (break-even, TCO) plus risk analysis</b> (supplier failure, IP leakage, quality). Random selection, trial and error and gut feeling alone are not analytical methods.", tag: "Make/Buy" },
    { q: "18. Total Supply Chain Cost includes:",
      o: ["Procurement, production, transportation, inventory, and service costs", "Only procurement and logistics costs", "Only direct labor", "Only marketing cost"], a: 0,
      e: "Same idea as Q7 — TSCC adds <b>procurement + production + transportation + inventory + service</b> costs. Every option with ‘only’ is incomplete.", tag: "Total SC cost" },
    { q: "19. Transfer prices can impact:",
      o: ["Performance measurement and tax liability", "Warehouse layout", "Supplier scheduling", "Employee turnover"], a: 0,
      e: "The transfer price decides how much profit each division reports, so it affects <b>divisional performance evaluation (and bonuses)</b>, and — when divisions sit in different countries or tax regimes — <b>where profit is taxed</b>. Warehouse layout, supplier scheduling and turnover are unaffected.", tag: "Transfer pricing" },
    { q: "20. Revenue management relies on:",
      o: ["Differential pricing based on demand patterns", "Fixed pricing", "Reducing prices permanently", "Eliminating forecasting"], a: 0,
      e: "Revenue management charges <b>different prices to different segments/times based on demand patterns</b> (early-bird vs. last-minute, weekday vs. weekend). It needs forecasting (D is wrong) and avoids fixed or permanently reduced prices (B, C).", tag: "Revenue mgmt" },
    { q: "21. Yield management is also known as:",
      o: ["Revenue optimization", "Supplier negotiation", "Cost minimization", "Capacity allocation"], a: 0,
      e: "Yield management is used almost interchangeably with <b>revenue management / revenue optimisation</b>. Capacity allocation (D) is one of its <i>tools</i>, not another name for it; B and C are unrelated. (Minor note: textbooks usually say ‘revenue management’ is the synonym; ‘revenue optimization’ is the closest option here.)", tag: "Yield mgmt" },
    { q: "22. Economies of scale reduce:",
      o: ["Unit production costs", "Demand variability", "Total output", "Labor specialization"], a: 0,
      e: "Scale lowers <b>cost per unit</b>. It does not change how variable demand is (B), it comes with <i>higher</i> output (C), and it usually <i>increases</i> labour specialisation (D).", tag: "Economies of scale" },
    { q: "23. A key analytical method in CPFR is:",
      o: ["Demand forecasting and exception analysis", "Cost accounting", "Tax calculation", "Customer profiling"], a: 0,
      e: "CPFR’s analytics engine is <b>shared demand forecasting plus exception management</b>: compare the retailer’s and supplier’s forecasts/orders and flag items whose gap exceeds an agreed tolerance (e.g., ±10%), then resolve only those exceptions. Cost accounting, tax and customer profiling are not CPFR steps.", tag: "CPFR" },
    { q: "24. DDSN integrates:",
      o: ["Real-time data, analytics, and supply-demand synchronization", "Supplier diversity", "HR policies", "Static reporting"], a: 0,
      e: "DDSN = <b>real-time demand data + analytics + synchronised supply response</b>. Static reporting (D) is the opposite of real-time; B and C are unrelated.", tag: "DDSN" },
    { q: "25. Make-or-Buy decisions influence:",
      o: ["Strategic sourcing and capacity planning", "Advertising budgets", "Retail operations", "Customer service alone"], a: 0,
      e: "If you ‘make’, you must plan in-house capacity; if you ‘buy’, you must source and contract suppliers — so the decision drives <b>strategic sourcing and capacity planning</b>.", tag: "Make/Buy" },
    { q: "26. Total Supply Chain Cost can be optimized using:",
      o: ["Linear programming or simulation", "Random testing", "Survey analysis", "Regression alone"], a: 0,
      e: "TSCC is minimised with <b>optimisation models (LP/MIP for network and flow decisions) and simulation (to test uncertainty)</b>. Regression (D) can estimate cost drivers but cannot optimise on its own; random testing and surveys are not optimisation methods.", tag: "Total SC cost" },
    { q: "27. Transfer pricing ensures:",
      o: ["Fair valuation between internal departments", "External market competitiveness", "Customer retention", "Supplier contract enforcement"], a: 0,
      e: "Its job is <b>fair valuation of goods/services moving between internal units</b>. External competitiveness, retention and contract enforcement are other management tasks.", tag: "Transfer pricing" },
    { q: "28. Revenue management uses:",
      o: ["Predictive and optimization analytics", "Simple cost accounting", "Regression alone", "Inventory reporting"], a: 0,
      e: "RM <b>predicts</b> demand by segment, no-shows and willingness-to-pay, then <b>optimises</b> prices, booking limits and overbooking (e.g., Littlewood’s rule, newsvendor-style overbooking). Cost accounting, regression alone and reports are not enough.", tag: "Revenue mgmt" },
    { q: "29. Yield management is based on:",
      o: ["Forecasting demand and adjusting prices dynamically", "Reducing costs only", "Supplier allocation", "Fixed customer pricing"], a: 0,
      e: "Forecast demand, then <b>move prices up when demand is strong and down when it is weak</b> (Indian Railways’ flexi-fare and Tatkal, Uber/Ola surge). It is a revenue lever, not a cost-only lever (B); fixed pricing (D) is the opposite.", tag: "Yield mgmt" },
    { q: "30. Economies of scale arise from:",
      o: ["Spreading fixed costs over larger output", "Reducing total production", "Lowering capacity", "Overpricing raw materials"], a: 0,
      e: "The main source is <b>spreading fixed cost F over more units</b>: F/Q falls as Q rises. Example: a ₹20,000 die spread over 500 units is ₹40/unit, over 1,000 units only ₹20/unit. B and C reduce scale; D raises cost.", tag: "Economies of scale" },
    { q: "31. Product design changes can lead to:",
      o: ["Supply chain reconfiguration", "Unchanged logistics", "Lower responsiveness", "Reduced flexibility"], a: 0,
      e: "A redesign can require new suppliers, new plants/lines, new packaging and new routes — i.e., <b>reconfiguring the supply chain</b>. Logistics rarely stays unchanged (B); C and D are not necessary consequences.", tag: "Product change" },
    { q: "32. CPFR primarily enhances:",
      o: ["Supply chain visibility and demand accuracy", "Fixed pricing", "Internal silos", "Transport lead time"], a: 0,
      e: "Sharing data gives both partners <b>visibility</b> of sales, stock and plans and a <b>more accurate demand picture</b>. CPFR breaks silos (C is opposite); pricing and transport lead time are not its primary aims.", tag: "CPFR" },
    { q: "33. DDSN uses which type of data?",
      o: ["Real-time demand signals", "Historical sales only", "Random forecasts", "Customer satisfaction surveys"], a: 0,
      e: "DDSN runs on <b>real-time demand signals</b> — POS scans, online orders, RFID/IoT stock readings (Walmart triggers replenishment from live sales). History alone (B) is what traditional forecast-push uses.", tag: "DDSN" },
    { q: "34. The Make-or-Buy strategy depends on:",
      o: ["Core capabilities and cost efficiency", "Market size", "Marketing spend", "Employee turnover"], a: 0,
      e: "Same principle as Q6: keep in-house what is <b>core and cost-efficient</b> to make, buy what others make better or cheaper.", tag: "Make/Buy" },
    { q: "35. Total supply chain cost modeling includes:",
      o: ["Transportation optimization, inventory, and service costs", "Advertising cost", "Product packaging cost only", "Financial reporting"], a: 0,
      e: "A TSCC model captures the <b>trade-offs between transportation, inventory and service</b> (e.g., fewer warehouses cut inventory but raise transport cost). Packaging ‘only’ is incomplete; advertising and financial reporting are outside the model.", tag: "Total SC cost" },
    { q: "36. Transfer pricing analytics involve:",
      o: ["Internal transaction pricing models", "Customer credit scoring", "Sales performance evaluation", "Demand forecasting"], a: 0,
      e: "Transfer-pricing analytics build <b>models of internal transaction prices</b> (cost-plus, market, negotiated) and test their effect on divisional profit and tax.", tag: "Transfer pricing" },
    { q: "37. Revenue management maximizes:",
      o: ["Profit from limited capacity resources", "Inventory levels", "Procurement cost", "Marketing spend"], a: 0,
      e: "RM squeezes the most <b>revenue/profit out of limited, perishable capacity</b>. Maximising inventory, procurement cost or marketing spend is never a goal.", tag: "Revenue mgmt" },
    { q: "38. Yield management improves profitability by:",
      o: ["Selling the right product to the right customer at the right time and price", "Fixing uniform prices", "Ignoring demand variation", "Overbooking capacity always"], a: 0,
      e: "The classic definition (American Airlines, 1980s): <b>right product, right customer, right time, right price</b>. Overbooking (D) is a yield tool, but ‘always’ is wrong — the overbooking level is calculated from no-show data and bumping cost.", tag: "Yield mgmt" },
    { q: "39. Economies of scale typically benefit:",
      o: ["Large-scale producers", "Small artisanal units", "Service-only industries", "Retail franchises"], a: 0,
      e: "Scale advantages go to <b>large-volume producers</b> (Maruti Suzuki, Tata Steel, Reliance Jamnagar) who can spread big fixed costs. Small artisanal units are, by definition, low volume.", tag: "Economies of scale" },
    { q: "40. Product changes can impact:",
      o: ["Supplier selection, cost structure, and inventory levels", "Only product color", "Customer age group", "HR policies"], a: 0,
      e: "A change can need <b>new suppliers, change the cost structure (new tooling, material prices) and inventory (old-version stock becomes obsolete, new parts must be built up)</b>. ‘Only colour’ is far too narrow.", tag: "Product change" },
    { q: "41. In CPFR, replenishment planning aligns with:",
      o: ["Demand forecast accuracy", "Supplier relationship strength", "Production downtime", "Market segmentation"], a: 0,
      e: "In CPFR the order forecast and replenishment plan are generated <b>from the agreed sales forecast</b>, so replenishment is only as good as forecast accuracy. Relationship strength (B) helps collaboration but is not what the plan is aligned to.", tag: "CPFR" },
    { q: "42. DDSN enables:",
      o: ["Agile responses to demand fluctuations", "Static production scheduling", "Increased buffer inventory", "Manual forecasting"], a: 0,
      e: "Because demand is sensed in real time, DDSN enables <b>agile responses to fluctuations</b> (like Zara restocking hot designs within weeks). B, C and D describe a slow, buffer-heavy, manual chain.", tag: "DDSN" },
    { q: "43. Make-or-Buy models often use:",
      o: ["Total cost of ownership (TCO) analysis", "Customer segmentation", "Regression models", "Marketing analytics"], a: 0,
      e: "<b>TCO</b> adds hidden costs of buying (freight, duties, inspection, inventory, supplier management, risk) to the purchase price, so ‘buy’ is compared with ‘make’ on a like-for-like basis.", tag: "Make/Buy" },
    { q: "44. Total Supply Chain Cost optimization aims to:",
      o: ["Balance service levels with minimal total cost", "Maximize single process performance", "Eliminate forecasting", "Increase buffer stock"], a: 0,
      e: "The goal is the <b>lowest total cost at the required service level</b>, not optimising one function in isolation (B) — cheapest transport may create the costliest inventory.", tag: "Total SC cost" },
    { q: "45. Transfer pricing helps multinational companies with:",
      o: ["Tax-efficient profit allocation", "Brand management", "Product testing", "Marketing decisions"], a: 0,
      e: "MNCs use transfer prices to <b>allocate profit across countries in a tax-efficient but legal (arm’s-length) way</b>. In India, sections 92–92F of the Income-tax Act and OECD guidelines govern this.", tag: "Transfer pricing" },
    { q: "46. Revenue management decisions include:",
      o: ["Pricing, booking limits, and discount allocation", "Production scheduling", "Advertising campaigns", "Employee retention"], a: 0,
      e: "Core RM decisions: <b>price for each class, booking limits / protection levels, how many discount seats or rooms to release, overbooking level</b>.", tag: "Revenue mgmt" },
    { q: "47. Yield management tools include:",
      o: ["Dynamic pricing algorithms", "Static cost analysis", "Demand clustering", "Safety stock calculations"], a: 0,
      e: "Yield management’s main tool is <b>dynamic pricing algorithms</b> (plus booking limits and overbooking). Clustering (C) may help segment customers but is not a YM tool by itself; safety stock (D) is inventory planning.", tag: "Yield mgmt" },
    { q: "48. Economies of scale can be lost due to:",
      o: ["Overproduction or diseconomies of scale", "Increased automation", "Lower fixed cost", "Better logistics"], a: 0,
      e: "Beyond some size, <b>diseconomies</b> (coordination complexity, overtime, congestion, unsold excess) push unit cost back up; overproduction creates inventory that must be discounted. B, C, D all <i>help</i> cost.", tag: "Economies of scale" },
    { q: "49. Product change analytics use:",
      o: ["Impact modeling on cost, quality, and flexibility", "Revenue trend analysis only", "Market share data", "Supplier audit reports"], a: 0,
      e: "Before approving a change, analysts <b>model its impact on cost, quality and flexibility</b> (and lead time, inventory write-offs). Single-source data (B, C, D) is not enough.", tag: "Product change" },
    { q: "50. Integrated supply chain analytics focuses on:",
      o: ["Synchronizing processes, costs, and decision-making across the value chain", "Individual process optimization only", "Sales promotion", "Marketing and HR integration"], a: 0,
      e: "‘Integrated’ means <b>end-to-end</b>: one view of processes, costs and decisions from supplier to customer. Optimising one process ‘only’ (B) is the siloed approach integration replaces.", tag: "Integrated SCA" }
  ],

  partB: [
    { q: "1. <b>CPFR Forecast Sharing.</b> Company A shares a 3-month forecast with a supplier: 1000, 1200, 1100 units. The average forecast is:",
      o: ["1100", "1150", "1200", "1250"], a: 0,
      e: "<b>Formula:</b> average = Σ forecasts / n.<br>Substitute: (1000 + 1200 + 1100) / 3 = 3300 / 3 = <b>1100 units per month</b>.<br>⚠ The QB first prints ‘Answer: B’ and then corrects itself to ‘✅ Correct Answer: A (1100 units)’. A is right.<br><i>Interpretation:</i> the supplier can plan an average 1,100 units/month, but in CPFR it should plan month-by-month — month 2 needs 1,200, so capacity or pre-build must cover the peak.", tag: "CPFR" },
    { q: "2. <b>Make/Buy Decision.</b> Production cost per unit = ₹50 if made in-house, buying cost per unit = ₹60. Fixed cost for in-house = ₹20,000. For 1,000 units, which option is cheaper?",
      o: ["Make in-house", "Buy externally", "Both equal", "Cannot determine"], a: 1,
      e: "<b>Make cost</b> = F + v·Q = 20,000 + 50 × 1,000 = ₹70,000.<br><b>Buy cost</b> = p·Q = 60 × 1,000 = ₹60,000.<br>Buying is cheaper by ₹10,000 → <b>Buy externally</b>.<br>⚠ The QB prints ‘Answer: A’ and then corrects to ‘✅ Correct Answer: B (Buy externally)’. B is right.<br><b>Break-even:</b> Q* = F / (p − v) = 20,000 / (60 − 50) = 2,000 units. Below 2,000 units buy; above 2,000 units make. At 1,000 units we are below break-even, so buy.", tag: "Make/Buy" },
    { q: "3. <b>Total Supply Chain Cost.</b> Supplier cost = ₹2,00,000, manufacturing = ₹3,50,000, logistics = ₹1,50,000. Total supply chain cost = ?",
      o: ["₹6,50,000", "₹7,00,000", "₹7,50,000", "₹8,00,000"], a: 1,
      e: "<b>TSCC</b> = procurement + manufacturing + logistics = 2,00,000 + 3,50,000 + 1,50,000 = <b>₹7,00,000</b> (QB key B — correct).<br>Shares: procurement 28.6%, manufacturing 50%, logistics 21.4% — so manufacturing is the biggest lever. In a full model you would also add inventory holding, warehousing, order processing and stock-out costs.", tag: "Total SC cost" },
    { q: "4. <b>Transfer Price Calculation.</b> Unit production cost = ₹120, desired markup = 25%. Transfer price per unit = ?",
      o: ["₹140", "₹145", "₹150", "₹155"], a: 2,
      e: "<b>Cost-plus transfer price</b> = cost × (1 + markup) = 120 × 1.25 = <b>₹150</b> (QB key C — correct).<br>The selling division earns ₹30 per unit (₹150 − ₹120); the buying division books ₹150 as its input cost. Watch out: if the 25% were a margin <i>on price</i>, TP = 120 / (1 − 0.25) = ₹160 — not offered, so the question means markup on cost.", tag: "Transfer pricing" },
    { q: "5. <b>Revenue Management.</b> A hotel has 100 rooms. Average revenue per room = ₹5,000. Occupancy = 80%. Total revenue = ?",
      o: ["₹3,80,000", "₹4,00,000", "₹4,20,000", "₹4,50,000"], a: 1,
      e: "Rooms sold = 100 × 80% = 80. Revenue = 80 × ₹5,000 = <b>₹4,00,000</b>.<br>⚠ The QB prints ‘Answer: C’, then corrects to ‘✅ Correct Answer: B (₹4,00,000)’. B is right.<br>Related KPI: <b>RevPAR</b> = revenue / available rooms = 4,00,000 / 100 = ₹4,000 = ADR (₹5,000) × occupancy (0.8).", tag: "Revenue mgmt" },
    { q: "6. <b>Yield Management.</b> Airline sells 200 seats. Full fare ₹4,000, discounted fare ₹3,000. 120 full fare, 50 discounted. Total revenue = ?",
      o: ["₹7,00,000", "₹6,60,000", "₹6,00,000", "₹5,80,000"], a: 1,
      e: "Revenue = 120 × 4,000 + 50 × 3,000 = 4,80,000 + 1,50,000 = <b>₹6,30,000</b> — this exact value is <b>not among the options</b>.<br>⚠ The QB prints ‘Answer: B’ and then writes ‘✅ Closest Answer: B (₹6,60,000)’. Strictly, ₹6,30,000 is ₹30,000 away from both B (6,60,000) and C (6,00,000). B would be exact if 60 (not 50) seats were discounted: 4,80,000 + 60 × 3,000 = 6,60,000 — probably a typo. Keep B for the exam, but write ₹6,30,000 with working.<br><i>Yield view:</i> 170 of 200 seats flown (load factor 85%), average fare = 6,30,000 / 170 ≈ ₹3,706; 30 empty seats are lost revenue — selling them even at ₹3,000 would add ₹90,000.", tag: "Yield mgmt" },
    { q: "7. <b>Economies of Scale.</b> If production doubles from 500 units to 1,000 units, and average cost/unit drops from ₹200 to ₹180, the total cost for 1,000 units = ?",
      o: ["₹1,80,000", "₹1,90,000", "₹2,00,000", "₹2,10,000"], a: 0,
      e: "Total cost = Q × average cost = 1,000 × ₹180 = <b>₹1,80,000</b>.<br>⚠ The QB prints ‘Answer: C’ and corrects to ‘✅ Correct Answer: A (₹1,80,000)’. A is right.<br>Deeper insight: at 500 units TC = 500 × 200 = ₹1,00,000, so the extra 500 units cost only ₹80,000 (₹160 each). Using AC = F/Q + v: F/500 + v = 200 and F/1000 + v = 180 ⇒ F = ₹20,000, v = ₹160. The fall in average cost is the fixed ₹20,000 being spread over more units.", tag: "Economies of scale" },
    { q: "8. <b>Product Change Cost.</b> Changing product design = ₹50,000 fixed cost + ₹10/unit for 1,000 units. Total cost = ?",
      o: ["₹60,000", "₹65,000", "₹70,000", "₹75,000"], a: 0,
      e: "Total change cost = fixed + variable × Q = 50,000 + 10 × 1,000 = 50,000 + 10,000 = <b>₹60,000</b>.<br>⚠ The QB prints ‘Answer: C’ and corrects to ‘✅ Correct Answer: A (₹60,000)’. A is right.<br>Per-unit impact = 60,000 / 1,000 = ₹60/unit; over 5,000 units it would be only 50,000/5,000 + 10 = ₹20/unit — product changes pay off better on high-volume items.", tag: "Product change" },
    { q: "9. <b>Prioritization Case Study.</b> Plant has 2 products — Product A: Profit/unit = ₹100, demand = 200; Product B: Profit/unit = ₹80, demand = 300. Which product should be prioritized?",
      o: ["Product A", "Product B", "Both equally", "Depends on cost"], a: 0,
      e: "QB answer: <b>Product A</b> — higher profit per unit (₹100 > ₹80), so when capacity is short, fill A’s demand first.<br>Check the totals too: A = 100 × 200 = ₹20,000; B = 80 × 300 = ₹24,000. If there is no capacity limit, make <i>both</i> (both are profitable). If a bottleneck exists, the correct rule is <b>profit per unit of the bottleneck resource</b> (e.g., per machine-hour): if A needs 2 h and B 1 h, then A earns ₹50/h and B ₹80/h and B should come first. With the data given (no resource usage), A is the expected answer — see Errata for the caveat.", tag: "Prioritisation" },
    { q: "10. <b>DDSN Network Cost.</b> A decentralized supply network: Supplier cost = ₹1,00,000; Warehouse cost = ₹50,000; Transportation = ₹20/unit × 1,000 units. Total network cost = ?",
      o: ["₹1,50,000", "₹1,70,000", "₹1,80,000", "₹2,00,000"], a: 1,
      e: "Transport = 20 × 1,000 = ₹20,000. Total = 1,00,000 + 50,000 + 20,000 = <b>₹1,70,000</b>.<br>⚠ The QB prints ‘Answer: C’ and corrects to ‘✅ Correct Answer: B (₹1,70,000)’. B is right.<br>Cost per unit delivered = ₹170. Note the heading says ‘DDSN’ but the text says ‘decentralized supply network’ — the arithmetic is the same either way.", tag: "DDSN / Network cost" }
  ],

  partC: [
    { q: "1. Explain the concept of CPFR in supply chain management. How can sharing forecasts and plans between suppliers and retailers reduce stockouts and excess inventory? Provide a short example.",
      tag: "CPFR",
      ans: `<h5>Introduction / definition</h5>
<p><b>CPFR (Collaborative Planning, Forecasting and Replenishment)</b> is a business practice in which trading partners — typically a retailer and its supplier/manufacturer — <b>jointly plan</b> their business, <b>build one shared forecast</b> and <b>co-ordinate replenishment</b>, instead of each party forecasting separately from its own data. It was standardised by VICS (now GS1 US) in 1998 after the Walmart – Warner-Lambert pilot on Listerine, where in-stock levels rose from about 87% to 98% while lead time fell from 21 to 11 days.</p>
<h5>The CPFR process (7 steps)</h5>
<ol>
<li><b>Establish a collaborative framework</b> – choose partners, agree goals, roles, data to share, confidentiality.</li>
<li><b>Develop a joint business plan</b> – shared objectives, promotions, new launches, store openings, KPIs.</li>
<li><b>Create a collaborative forecast</b> – combine retailer POS history with supplier market intelligence into one sales forecast.</li>
<li><b>Plan production and replenishment</b> – convert the forecast into an order forecast respecting capacity and lead times.</li>
<li><b>Execute joint plans</b> – orders, production, shipments, with continuous communication.</li>
<li><b>Evaluate performance</b> – forecast accuracy, inventory turns, fill rate, service level.</li>
<li><b>Refine and improve</b> – feed results back into the next cycle.</li>
</ol>
<p>A key analytical step is <b>exception management</b>: both forecasts are compared item-by-item and only those whose gap exceeds an agreed tolerance (say ±10%) are discussed.</p>
<h5>Why sharing reduces stockouts and excess inventory</h5>
<ul>
<li><b>Information the other side lacks</b> – the supplier learns of promotions or new stores early; the retailer learns of capacity limits. Surprises (the root cause of both stock-outs and overstock) shrink.</li>
<li><b>One number, not four</b> – each tier no longer adds its own safety buffer to a guessed forecast, which <b>dampens the bullwhip effect</b>.</li>
<li><b>Order forecast = production plan</b> – the supplier builds exactly what will be ordered, so finished-goods stock is lower.</li>
<li><b>Lower safety stock</b> – better forecast accuracy (lower σ) directly lowers safety stock (SS = z·σ·√L).</li>
<li><b>Early exception alerts</b> – problems are fixed weeks ahead rather than discovered at the empty shelf.</li>
</ul>
<h5>Short example (Diwali detergent promotion)</h5>
<p>A retailer such as Reliance Smart plans a ‘buy 2 get 1’ Diwali offer on a 1-kg detergent; the supplier (an HUL-type FMCG firm) forecasts only from past orders.</p>
<table><tr><th></th><th>Without CPFR</th><th>With CPFR</th></tr>
<tr><td>Supplier’s October plan</td><td>10,000 (history)</td><td>13,500 (joint forecast incl. promotion)</td></tr>
<tr><td>Actual October demand</td><td>14,000</td><td>14,000</td></tr>
<tr><td>Stock-out (lost sales)</td><td>4,000 units</td><td>500 units</td></tr>
<tr><td>November plan vs. demand 8,000</td><td>Panic plan 14,000 → 6,000 excess</td><td>8,500 → 500 excess</td></tr></table>
<p>Lost sales fall from 4,000 to 500 units and excess stock from 6,000 to 500 units — both problems shrink because the promotion and its post-promotion dip were known in advance.</p>
<h5>Everyday analogy</h5>
<p>Mom tells the milkman on Friday that relatives are coming on Sunday and leaving on Tuesday. He brings extra packets on Sunday and fewer on Wednesday — no shortage, no spoiled milk. Without that talk he would either run short or keep delivering too much.</p>
<h5>Conclusion</h5>
<p>CPFR turns separate guesses into a shared, data-driven plan. By sharing forecasts, promotions and constraints and managing exceptions jointly, partners cut stock-outs and excess inventory at the same time, raise service levels and free working capital (Walmart, P&amp;G, Nabisco–Wegmans are classic cases).</p>`,
      pts: ["Correct expansion and definition: partners jointly plan, forecast and replenish (VICS 1998 model)", "Steps of the CPFR process (framework → joint business plan → collaborative forecast → replenishment plan → execution → evaluation → refinement)", "Exception management with tolerance limits as the analytical core", "Mechanism: shared promotions/POS data → better accuracy → lower safety stock and reduced bullwhip", "Reduces both stock-outs and excess inventory (two-sided benefit)", "Worked example with numbers showing before vs. after", "Real case (Walmart–Warner-Lambert / P&G) and conclusion"] },

    { q: "2. Discuss how companies decide between making a product in-house or outsourcing it. How does a decentralized supply network (DDSN) affect this decision? Illustrate with an example including cost comparison.",
      tag: "Make/Buy · DDSN",
      ans: `<h5>Introduction</h5>
<p>The <b>make-or-buy decision</b> asks whether a component, product or service should be produced internally (<b>insourcing</b>) or purchased from an outside supplier (<b>outsourcing</b>). Outsourcing gives cost savings and flexibility but less control over quality and supplier reliability; insourcing gives control and alignment with company goals but needs higher fixed cost and capital.</p>
<h5>How companies decide — strategic factors</h5>
<ul>
<li><b>Core competency</b> – keep in-house what differentiates you (Apple keeps chip design and iOS; buys assembly from Foxconn).</li>
<li><b>Capacity</b> – is there spare plant capacity, or would ‘make’ need new investment?</li>
<li><b>Quality and IP control</b> – sensitive technology or critical quality favours make.</li>
<li><b>Supplier market</b> – number of capable suppliers, reliability, risk of dependence.</li>
<li><b>Flexibility and lead time</b> – variable or uncertain demand favours buy (supplier absorbs swings).</li>
</ul>
<h5>Economic factors — break-even and TCO</h5>
<p>Make cost = F + v·Q; Buy cost = p·Q, where p is the <b>total landed cost</b> per unit (price + freight + duties + inspection + inventory + supplier management — the <b>TCO</b> view). Break-even volume Q* = F / (p − v). If expected volume &gt; Q*, make; if &lt; Q*, buy. Risk analysis (supplier failure, currency) is then layered on top.</p>
<h5>Effect of a DDSN — two readings</h5>
<p><b>(a) Demand-Driven Supply Network</b> (standard meaning): supply is pulled by real-time demand signals. Volumes fluctuate, so firms value <b>variable cost and flexibility</b> → favours buying from responsive suppliers who receive live POS data; but items needing very fast, controlled response (Zara’s fashion items) may be kept in-house near the market.</p>
<p><b>(b) Decentralized supply network</b> (the QB’s wording): many regional nodes close to customers. Each node handles <b>smaller volume</b>, often below the break-even, so <b>local buying</b> becomes attractive; local suppliers also cut freight and lead time. A centralised network concentrates volume and favours making.</p>
<h5>Worked example — headlamp for a two-wheeler maker</h5>
<p>Make: fixed cost F = ₹5,00,000/yr (tooling, line), variable v = ₹300/unit. Buy: price ₹400 + freight ₹20 + inspection ₹10 = landed ₹430/unit.</p>
<p>Break-even Q* = 5,00,000 / (430 − 300) = 5,00,000 / 130 ≈ <b>3,846 units</b>.</p>
<table><tr><th>Annual volume</th><th>Make = F + 300Q</th><th>Buy = 430Q</th><th>Decision</th></tr>
<tr><td>3,000 (each regional plant in a decentralised network)</td><td>₹14,00,000</td><td>₹12,90,000</td><td>Buy (saves ₹1.1 lakh)</td></tr>
<tr><td>6,000 (one central plant)</td><td>₹23,00,000</td><td>₹25,80,000</td><td>Make (saves ₹2.8 lakh)</td></tr></table>
<p>So the same company may <b>make</b> centrally but <b>buy</b> locally once the network is decentralised. Note: comparing on purchase price ₹400 alone would give Q* = 5,000 — ignoring TCO distorts the decision.</p>
<h5>Everyday analogy</h5>
<p>Cooking at home vs. ordering on Swiggy: for a family of six eating every day, the fixed effort of a kitchen pays off (make); for a student living alone it is cheaper and more flexible to order (buy).</p>
<h5>Conclusion</h5>
<p>Make-or-buy combines strategy (core competency, control, risk) with economics (break-even, TCO). A demand-driven or decentralised network changes the volumes, variability and freight at each node and therefore can flip the answer — so the decision should be re-checked whenever the network design changes.</p>`,
      pts: ["Definition of make-or-buy, insourcing vs outsourcing with pros/cons", "Strategic factors: core competency, capacity, quality/IP, supplier risk, flexibility", "Economic tool: break-even Q* = F/(p − v) and total cost of ownership (landed cost)", "DDSN as demand-driven: variability favours flexible buy / fast in-house response", "Decentralised reading: smaller per-node volume and local freight favour local buying", "Worked cost comparison at two volumes with break-even", "Conclusion: decision depends on network design and must be revisited"] },

    { q: "3. Explain the concept of total supply chain cost. How is transfer pricing computed between divisions of the same company to optimize overall supply chain efficiency? Provide a short numerical illustration.",
      tag: "Total SC cost · Transfer pricing",
      ans: `<h5>Total supply chain cost (TSCC)</h5>
<p>TSCC is the <b>sum of all costs incurred from buying raw material to delivering the product to the customer</b>: procurement (material + ordering), production (labour, overhead), inventory holding (capital, storage, obsolescence), warehousing, transportation, order processing/administration, and service failure costs (stock-outs, returns). Analysing the total, not each piece, matters because costs trade off — fewer warehouses cut inventory but raise transport; bigger batches cut set-ups but raise inventory. The aim is the <b>lowest total cost at the target service level</b>, typically found with LP/MIP or simulation.</p>
<h5>Transfer pricing — what and why</h5>
<p>A <b>transfer price (TP)</b> is the price one division charges another division of the same company. It does not change company profit (it is revenue to the seller and an equal cost to the buyer) but it decides <b>how profit is split</b>, which drives: (1) divisional performance evaluation, (2) <b>goal congruence</b> — whether divisions’ own decisions also maximise company profit, (3) divisional autonomy, and (4) tax liability when divisions sit in different tax jurisdictions (arm’s-length rule, Income-tax Act ss. 92–92F, OECD guidelines).</p>
<h5>Methods of computing TP</h5>
<ul>
<li><b>Market-based</b>: external market price (less any selling costs saved internally). Best when a competitive market exists.</li>
<li><b>Cost-based</b>: variable cost; full cost (variable + fixed share); variable or full cost <b>+ markup</b>. Use <i>standard</i> cost so inefficiency is not passed on.</li>
<li><b>Negotiated</b>: divisions bargain within a range.</li>
<li><b>Dual pricing</b>: seller credited at market, buyer charged at cost.</li>
</ul>
<p><b>General rule (range):</b> minimum TP = variable cost + opportunity cost (lost contribution if capacity is full); maximum TP = buyer’s external purchase price. Any TP in this range keeps both divisions willing to trade internally — which is what optimises the whole supply chain.</p>
<h5>Numerical illustration</h5>
<p>Component division A: variable cost ₹120, fixed cost ₹30/unit (full cost ₹150), external market price ₹200. Assembly division B adds ₹180/unit and sells the final product at ₹500. Volume 1,000 units. TSCC per unit = 150 + 180 = ₹330; company profit = 500 − 330 = ₹170/unit = <b>₹1,70,000</b> under every TP.</p>
<table><tr><th>Method</th><th>TP (₹)</th><th>A profit/unit</th><th>B profit/unit (320 − TP)</th></tr>
<tr><td>Variable cost</td><td>120</td><td>−30</td><td>200</td></tr>
<tr><td>Full cost</td><td>150</td><td>0</td><td>170</td></tr>
<tr><td>Full cost + 20%</td><td>180</td><td>30</td><td>140</td></tr>
<tr><td>Market price</td><td>200</td><td>50</td><td>120</td></tr>
<tr><td>Negotiated (midpoint 150–200)</td><td>175</td><td>25</td><td>145</td></tr></table>
<p>If A has spare capacity, the range is ₹120–₹200; if A is at full capacity and can sell outside at ₹200, the minimum rises to 120 + 80 = ₹200, so TP = market. A variable-cost TP makes A look loss-making and demotivated; a TP above ₹200 would push B to buy outside even when internal supply is cheaper for the group. (Cost + 25% markup on ₹120 = ₹150 is Part B Q4.)</p>
<p><b>Tax angle:</b> if A is taxed at 15% and B at 25%, TP ₹200 gives tax 50,000×15% + 1,20,000×25% = ₹37,500; TP ₹150 gives 1,70,000×25% = ₹42,500 — which is why tax authorities insist on arm’s-length prices.</p>
<h5>Analogy</h5>
<p>Two siblings run the family dhaba: one makes rotis, the other makes curry and sells thalis. The roti ‘price’ between them does not change the family’s earnings, but it decides who looks successful — and a silly price might make one sibling buy rotis from outside.</p>
<h5>Conclusion</h5>
<p>TSCC gives the end-to-end cost picture; a well-chosen transfer price (usually market-based, or negotiated within the VC-to-market range) splits profit fairly, motivates divisions and keeps their decisions aligned with minimum total supply chain cost.</p>`,
      pts: ["TSCC definition with all components (procurement → delivery incl. inventory, warehousing, service)", "Cost trade-offs and objective: minimum total cost at target service; LP/simulation", "Transfer price definition; company profit unchanged, only the split changes", "Purposes: performance evaluation, goal congruence, autonomy, tax (arm’s length)", "Methods: market-based, cost-based (variable/full, + markup), negotiated, dual", "Range rule: min = VC + opportunity cost, max = external price", "Numerical table of methods and division profits", "Conclusion linking TP to total supply chain efficiency"] },

    { q: "4. Describe the role of revenue and yield management in supply chains. How can varying prices and capacity allocation strategies maximize revenue in industries like airlines or hotels? Include a simple scenario.",
      tag: "Revenue & Yield mgmt",
      ans: `<h5>Definition</h5>
<p><b>Revenue management (RM)</b> is the use of demand forecasting and optimisation to decide <b>what price to charge, to which customer segment, at what time, and how much capacity to keep for each price class</b>. <b>Yield management (YM)</b> is the older airline name for the same idea (American Airlines, 1980s): ‘sell the right seat to the right customer at the right time for the right price’. Yield = revenue per unit of capacity used (e.g., per seat-km).</p>
<h5>When RM works best</h5>
<ul><li><b>Perishable capacity</b> – an empty seat or room-night cannot be stored.</li>
<li><b>Fixed, expensive capacity</b> with low marginal cost per extra customer.</li>
<li><b>Segmentable customers</b> with different willingness-to-pay (business vs. leisure).</li>
<li><b>Advance booking</b> and <b>uncertain demand</b>.</li></ul>
<h5>Role in supply chains</h5>
<p>RM is the demand-side partner of supply planning: it shapes demand to fit fixed capacity (plant hours, trucks, warehouse slots, containers on a Maersk vessel), reduces waste of perishable capacity and raises asset utilisation and profit.</p>
<h5>Levers</h5>
<ol><li><b>Differential / dynamic pricing</b> – early-bird vs. last-minute, weekday vs. weekend, Indian Railways Tatkal and flexi-fare, Uber surge.</li>
<li><b>Capacity allocation</b> – <b>protection levels</b> (seats reserved for high fare) and <b>booking limits</b> (maximum sold at low fare), usually nested.</li>
<li><b>Overbooking</b> – sell more than capacity to offset no-shows.</li>
<li><b>Fences</b> – conditions (non-refundable, 21-day advance purchase, Saturday-night stay) that stop high-value customers buying cheap.</li></ol>
<h5>Simple scenario — airline</h5>
<p>Delhi–Mumbai flight, 180 seats. Discount fare ₹4,000 (leisure, books early, demand plentiful); full fare ₹8,000 (business, books late, demand ~ Normal(mean 60, sd 20)).</p>
<p><b>Littlewood’s rule:</b> protect y seats for full fare so that P(full-fare demand &gt; y) = p<sub>L</sub>/p<sub>H</sub> = 4,000/8,000 = 0.5 ⇒ z = 0 ⇒ y = 60 + 0×20 = <b>60 seats protected</b>; booking limit for discount = 180 − 60 = <b>120</b>.</p>
<table><tr><th>Policy</th><th>Revenue (if 60 business travellers come)</th></tr>
<tr><td>First-come-first-served: 180 discount seats sell out early</td><td>180 × 4,000 = ₹7,20,000</td></tr>
<tr><td>RM: 120 discount + 60 full fare</td><td>4,80,000 + 4,80,000 = <b>₹9,60,000</b> (+33%)</td></tr></table>
<p>If the discount fare were ₹6,000 the ratio becomes 0.75, z = −0.674, y ≈ 60 − 13.5 ≈ 47 seats — the closer the fares, the fewer seats worth protecting.</p>
<p><b>Overbooking:</b> if no-shows average 10 (sd 4), an empty seat loses ₹4,000 (C<sub>u</sub>) and bumping costs ₹12,000 (C<sub>o</sub>), the critical ratio = 4,000/16,000 = 0.25 ⇒ overbook = 10 − 0.674×4 ≈ 7 seats, i.e., sell 187.</p>
<p><b>Hotel version:</b> a 100-room hotel at 80% occupancy and ₹5,000 average rate earns ₹4,00,000 a night (RevPAR ₹4,000). Raising weekday occupancy with corporate rates and charging more on festival weekends lifts RevPAR without adding a single room.</p>
<h5>Analogy</h5>
<p>A college canteen sells samosas at ₹15 at the 11 am rush but at ₹10 after 4 pm so nothing is thrown away — same capacity, more total revenue.</p>
<h5>Conclusion</h5>
<p>By combining differentiated prices with smart capacity allocation (protection levels, booking limits, overbooking), airlines, hotels, railways and logistics firms earn substantially more from the same fixed capacity; American Airlines credited YM with about US$1.4 billion of extra revenue over three years.</p>`,
      pts: ["Definitions of revenue management and yield management (right product, customer, time, price)", "Conditions: perishable fixed capacity, segmentable demand, advance booking, low marginal cost", "Role in supply chains: shaping demand to capacity, higher utilisation", "Levers: dynamic/differential pricing, booking limits & protection levels, overbooking, fences", "Littlewood’s rule computed with numbers", "Revenue comparison FCFS vs RM policy", "Hotel KPIs (occupancy, ADR, RevPAR) and real examples (IndiGo, Indian Railways Tatkal, Uber, AA)", "Conclusion"] },

    { q: "5. Explain how product changes and economies of scale impact production cost and decision-making. How can data-driven prioritization of products improve overall supply chain performance? Provide a numerical or scenario-based example.",
      tag: "Product change · Scale · Prioritisation",
      ans: `<h5>Introduction</h5>
<p>Production cost per unit is not fixed: it depends on <b>how much</b> we make (economies of scale) and on <b>how often we change what</b> we make (product changes). Both drive decisions on which products to make, in what quantity and in which order.</p>
<h5>Product changes</h5>
<ul><li><b>Cost of change</b> = fixed engineering/tooling/validation cost + variable cost per unit (new material, rework). E.g., ₹50,000 + ₹10/unit × 1,000 = ₹60,000, i.e., ₹60 per unit; spread over 5,000 units it is only ₹20 per unit.</li>
<li><b>Supply chain impact</b> – new suppliers and contracts, new BOM, changeovers that lose capacity, write-off of old-version stock (obsolescence), phase-in/phase-out planning, new packaging and distribution.</li>
<li><b>Decision</b> – approve a change only if extra contribution (or cost saving) over its life exceeds the change cost; schedule it when old stock is used up.</li></ul>
<h5>Economies (and diseconomies) of scale</h5>
<p>Average cost AC(Q) = F/Q + v. With F = ₹2,00,000 and v = ₹50: Q = 1,000 → ₹250; Q = 2,000 → ₹150; Q = 5,000 → ₹90 per unit. Sources: spreading fixed cost, bulk purchase discounts, specialised equipment and labour, learning effects. Beyond a point <b>diseconomies</b> appear — overtime, congestion, coordination complexity, and overproduction that must be discounted — so AC curves upward (U-shape). Many variants (product proliferation) cut volume per variant and lose scale.</p>
<h5>Data-driven prioritisation</h5>
<p>When a bottleneck limits output, ranking by profit per unit can mislead. The right metric is <b>contribution per unit of the bottleneck resource</b> (theory of constraints), or an LP product-mix model for several constraints.</p>
<p>Example: one machine with 1,000 hours a month.</p>
<table><tr><th>Product</th><th>Contribution/unit</th><th>Hours/unit</th><th>Demand</th><th>Contribution/hour</th><th>Rank</th></tr>
<tr><td>X</td><td>₹400</td><td>4</td><td>100</td><td>₹100</td><td>3</td></tr>
<tr><td>Y</td><td>₹300</td><td>2</td><td>200</td><td>₹150</td><td>2</td></tr>
<tr><td>Z</td><td>₹250</td><td>1</td><td>300</td><td>₹250</td><td>1</td></tr></table>
<p><b>By contribution/hour:</b> Z 300 units (300 h, ₹75,000) → Y 200 units (400 h, ₹60,000) → X with remaining 300 h = 75 units (₹30,000). Total = <b>₹1,65,000</b>.</p>
<p><b>Naive by contribution/unit:</b> X 100 units (400 h, ₹40,000) → Y 200 (400 h, ₹60,000) → Z 200 (200 h, ₹50,000). Total = ₹1,50,000.</p>
<p>Data-driven ranking earns <b>₹15,000 (10%) more</b> from the same machine.</p>
<h5>How prioritisation improves supply chain performance</h5>
<ul><li>Higher profit from scarce capacity; better fill rates for high-value customers.</li>
<li>Stable, longer runs of priority items keep economies of scale; fewer changeovers.</li>
<li>Clear signals for procurement (buy materials for priority items first) and for marketing (push products with high contribution per bottleneck hour).</li>
<li>Identifies low-value, complex SKUs to rationalise or outsource.</li></ul>
<h5>Analogy</h5>
<p>A kirana owner with one small shelf stocks the items that earn the most per inch of shelf, not simply the items with the biggest margin per packet.</p>
<h5>Conclusion</h5>
<p>Product changes add fixed and hidden costs; scale lowers unit cost up to a limit. Using data — change-cost analysis, unit-cost curves and contribution per bottleneck hour — lets managers decide what to make, how much and in what order, improving profit, service and capacity utilisation across the supply chain.</p>`,
      pts: ["Product change cost = fixed + variable; impacts on BOM, suppliers, changeovers, obsolescence", "Economies of scale: AC = F/Q + v with numbers; sources of scale", "Diseconomies and loss of scale through proliferation/overproduction (U-shaped AC)", "Prioritisation metric: contribution per bottleneck hour (TOC) or LP product mix", "Worked numerical allocation and comparison with naive ranking", "Supply-chain benefits of prioritisation (capacity, service, procurement signals, SKU rationalisation)", "Conclusion"] }
  ]
};
