/* Question bank – Module 7: Advanced Analytics in Supply Chain (OLMDS609)
   Every question of the QB module, in printed order, fully answered.
   partA = 50 MCQs, partB = 10 numerical MCQs, partC = 5 descriptive questions. */
window.QUIZ_DATA = {
partA: [
{ q: "1. Big data analytics in supply chain management helps in:", o: ["Random data collection", "Predictive insights for better decisions", "Reducing data availability", "Manual forecasting"], a: 1, tag: "Big Data",
  e: `Big data analytics turns huge volumes of orders, GPS, RFID and sensor data into <b>predictive insights</b> (what is likely to happen) so managers decide better – e.g. spotting that umbrella demand rises before the monsoon. (a) Collection is purposeful, not random; (c) it <i>increases</i> usable data; (d) it replaces manual forecasting with data-driven forecasting.` },
{ q: "2. Which of the following is a characteristic of Big Data?", o: ["Volume, Velocity, Variety, Veracity, and Value", "Vision and Validation", "Variability and Visibility only", "Virtualization and Velocity only"], a: 0, tag: "Big Data",
  e: `The class deck defines Big Data by the <b>5 Vs</b>: Volume (how much), Velocity (how fast), Variety (how many formats), Veracity (how trustworthy) and Value (how useful). The other options mix in words that are not part of the standard 5 Vs, or list only one or two Vs.` },
{ q: "3. Machine learning in SCM can be used for:", o: ["Demand forecasting and anomaly detection", "Manual scheduling", "Static data storage", "Supplier elimination"], a: 0, tag: "Machine Learning",
  e: `ML learns patterns from historical data, so it can <b>forecast demand</b> and flag <b>anomalies</b> (unusual orders, fraud, sudden delays). Manual scheduling is the opposite of ML automation; storage is a database job, not learning; and ML evaluates suppliers rather than simply eliminating them.` },
{ q: "4. Sustainability analytics in supply chain focuses on:", o: ["Environmental, social, and economic impact assessment", "Cost minimization only", "Marketing analytics", "Supplier incentives"], a: 0, tag: "Sustainability",
  e: `Sustainability analytics measures all three pillars of the <b>Triple Bottom Line</b> – economic (Profit), environmental (Planet) and social (People). “Cost only” ignores two pillars; marketing analytics and supplier incentives are different topics.` },
{ q: "5. LCA stands for:", o: ["Life Cycle Assessment", "Logistics Chain Analysis", "Linear Cost Allocation", "Logistics Cycle Adjustment"], a: 0, tag: "LCA",
  e: `<b>LCA = Life Cycle Assessment</b>, a systematic method (ISO 14040/44) that measures the environmental impact of a product from raw-material extraction to end-of-life. The other expansions are invented distractors.` },
{ q: "6. Life Cycle Assessment evaluates:", o: ["Environmental impacts of a product from cradle to grave", "Product performance in stores", "Customer loyalty", "Financial accounting"], a: 0, tag: "LCA",
  e: `LCA follows a product “from <b>cradle</b> (mine/farm) to <b>grave</b> (landfill/recycling)” and adds up energy, water, emissions and waste at each stage. Store performance, loyalty and accounting are commercial measures, not environmental ones.` },
{ q: "7. The Analytic Hierarchy Process (AHP) is mainly used for:", o: ["Prioritizing multiple criteria in decision making", "Financial auditing", "Supplier payment", "Data storage"], a: 0, tag: "AHP",
  e: `AHP (Thomas Saaty) breaks a decision into Goal → Criteria → Alternatives and converts pairwise judgements into <b>priority weights</b> – e.g. how much more Quality matters than Cost when choosing a supplier. It has nothing to do with auditing, payments or storage.` },
{ q: "8. In AHP, pairwise comparison is used to:", o: ["Evaluate the relative importance of criteria", "Record supply data", "Compare sales performance", "Reduce computational time"], a: 0, tag: "AHP",
  e: `In a pairwise comparison the decision-maker compares <b>two criteria at a time</b> on Saaty’s 1–9 scale (“Is Quality more important than Cost? By how much?”). This gives the <b>relative importance</b> of the criteria. It does not record data or compare sales, and it actually adds calculations rather than saving time.` },
{ q: "9. Data Envelopment Analysis (DEA) measures:", o: ["Relative efficiency of decision-making units (DMUs)", "Total production", "Random demand", "Marketing effectiveness"], a: 0, tag: "DEA",
  e: `DEA compares similar units – warehouses, plants, suppliers (called <b>DMUs</b>) – by their weighted outputs ÷ weighted inputs and scores each one <b>relative to the best performers</b> in the group. It does not measure total output, demand or marketing.` },
{ q: "10. DEA is a:", o: ["Non-parametric linear programming technique", "Statistical regression model", "Neural network algorithm", "Heuristic optimization method"], a: 0, tag: "DEA",
  e: `DEA solves one <b>linear programme</b> per DMU and needs <b>no assumed production-function formula</b> (hence “non-parametric”). Regression is parametric (assumes an equation), a neural network is an ML model, and a heuristic gives approximate answers whereas DEA’s LP gives exact optimal weights.` },
{ q: "11. Multi-Criteria Decision Making (MCDM) involves:", o: ["Evaluating multiple conflicting factors in decisions", "Single-factor optimization", "Pure cost analysis", "Simple probability calculations"], a: 0, tag: "MCDM",
  e: `MCDM is the family of methods for decisions with <b>several, often conflicting, criteria</b> – cheap supplier vs high-quality supplier. Single-factor or pure-cost analysis is exactly what MCDM goes beyond; probability is not its core.` },
{ q: "12. Fuzzy logic is used when:", o: ["Uncertainty or vagueness exists in decision data", "Data is completely precise", "Systems are deterministic", "Human input is not allowed"], a: 0, tag: "Fuzzy Logic",
  e: `Fuzzy logic handles <b>vague, linguistic</b> information (“quality is high”, “risk is medium”) by giving degrees of membership between 0 and 1. If data is precise and deterministic, ordinary (crisp) maths is enough; and fuzzy logic is built precisely to capture <i>human</i> judgement.` },
{ q: "13. In supply chains, Big Data analytics can improve:", o: ["Forecast accuracy and visibility", "Manual inspections", "Supplier count", "Employee retention"], a: 0, tag: "Big Data",
  e: `More and fresher data (POS, GPS, RFID) gives <b>better forecasts</b> and real-time <b>visibility</b> of where stock and trucks are. It reduces manual inspections; it does not aim to change supplier count or HR retention.` },
{ q: "14. Machine learning models in SCM often use:", o: ["Supervised and unsupervised algorithms", "Manual data entry", "Paper-based analysis", "Human intuition only"], a: 0, tag: "Machine Learning",
  e: `ML models are <b>supervised</b> (labelled data – regression, classification) or <b>unsupervised</b> (no labels – clustering, PCA); reinforcement learning is the third type. Manual entry, paper analysis and pure intuition are non-ML methods.` },
{ q: "15. An example of a supervised ML algorithm used in SCM is:", o: ["Random Forest", "K-Means Clustering", "Principal Component Analysis", "Genetic Algorithm"], a: 0, tag: "Machine Learning",
  e: `<b>Random Forest</b> learns from labelled data (e.g. past orders with known demand or known “defective/OK” labels), so it is supervised. K-Means and PCA are <b>unsupervised</b>; a Genetic Algorithm is an evolutionary <b>optimisation</b> heuristic, not a learning-from-labels method.` },
{ q: "16. The main advantage of Big Data in SCM is:", o: ["Real-time insights and predictive analytics", "Data redundancy", "Increased manual workload", "Reduced visibility"], a: 0, tag: "Big Data",
  e: `Big Data’s pay-off is <b>real-time insight</b> (velocity) plus <b>prediction</b> – e.g. Amazon re-routing parcels as traffic data streams in. Redundancy, extra manual work and lower visibility are problems, not advantages.` },
{ q: "17. Sustainability analytics helps companies to:", o: ["Reduce environmental impact and enhance circular economy", "Focus only on profit", "Eliminate suppliers", "Increase waste"], a: 0, tag: "Sustainability",
  e: `By measuring emissions, energy, waste and recycling, firms find ways to <b>cut impact</b> and keep materials in use (<b>circular economy</b> – reuse, recycle). “Only profit” ignores People and Planet; eliminating suppliers or increasing waste is not the purpose.` },
{ q: "18. The four stages of LCA are:", o: ["Goal definition, Inventory analysis, Impact assessment, and Interpretation", "Design, Manufacturing, Testing, and Marketing", "Forecast, Analyze, Control, and Report", "Cost, Time, Risk, and Return"], a: 0, tag: "LCA",
  e: `ISO 14040 LCA phases: (1) <b>Goal & scope</b>, (2) <b>Life Cycle Inventory</b> (LCI), (3) <b>Life Cycle Impact Assessment</b> (LCIA), (4) <b>Interpretation</b>. Memory hook: <i>G-I-I-I</i>. The other options are product-development, control-loop or finance stages.` },
{ q: "19. AHP converts qualitative assessments into:", o: ["Quantitative weights", "Binary decisions", "Regression models", "Cost equations"], a: 0, tag: "AHP",
  e: `Verbal judgements (“Quality is strongly more important than Cost” = 5) are turned into numbers and normalised into <b>priority weights</b> that add to 1. AHP gives graded weights, not yes/no answers, regressions or cost equations.` },
{ q: "20. DEA helps to identify:", o: ["Best-performing supply chain units", "Marketing opportunities", "Customer retention strategies", "Price fluctuation"], a: 0, tag: "DEA",
  e: `DEA finds the units on the <b>efficiency frontier</b> (score = 1) – the best performers – and shows how far the others are from them (benchmarking). Marketing, retention and price movements are outside its scope.` },
{ q: "21. MCDM techniques are useful in:", o: ["Supplier selection and network design", "Customer billing", "Order fulfillment", "Packaging design"], a: 0, tag: "MCDM",
  e: `Supplier selection (cost, quality, delivery…) and network/facility location (land cost, labour, market proximity…) are classic <b>multi-criteria</b> problems. Billing and order fulfilment are routine operations, and packaging design is an engineering task (though LCA may help there).` },
{ q: "22. Fuzzy logic allows modeling of:", o: ["Human reasoning and imprecise judgments", "Perfectly deterministic systems", "Integer-only data", "Rigid optimization"], a: 0, tag: "Fuzzy Logic",
  e: `Fuzzy logic was designed (Lotfi Zadeh, 1965) to mimic <b>how humans reason</b> with words like “fairly fast” or “quite risky”. Deterministic, integer-only or rigid models are crisp mathematics – the opposite.` },
{ q: "23. Big data sources in SCM include:", o: ["IoT devices, RFID, sensors, and transaction data", "Manual logs", "Printed records", "Supplier interviews only"], a: 0, tag: "Big Data",
  e: `Big Data comes from <b>machine-generated</b> (IoT, RFID, GPS, sensors) and <b>transactional</b> (POS, ERP, e-commerce orders) sources that produce huge, fast streams. Manual logs, printed records and a few interviews are small, slow, non-digital data.` },
{ q: "24. Machine learning can predict:", o: ["Supply disruptions and demand spikes", "Employee attendance", "Tax rates", "Accounting errors"], a: 0, tag: "Machine Learning",
  e: `In SCM, ML models learn signals that precede <b>disruptions</b> (supplier delays, weather, port congestion) and <b>demand spikes</b> (festivals, promotions). The other items are HR, government policy or accounting matters, not SCM predictions.` },
{ q: "25. LCA helps organizations comply with:", o: ["Environmental regulations and sustainability goals", "Export restrictions", "Trade tariffs", "Internal audit rules"], a: 0, tag: "LCA",
  e: `LCA numbers (CO₂e, water, waste) support <b>environmental compliance</b> and reporting – e.g. EU carbon rules, India’s BRSR sustainability report, net-zero targets. Export restrictions, tariffs and audit rules are trade/finance matters.` },
{ q: "26. AHP is part of:", o: ["Multi-Criteria Decision-Making (MCDM)", "Linear regression", "Neural networks", "DEA"], a: 0, tag: "AHP",
  e: `AHP is <b>one specific MCDM method</b>, alongside TOPSIS, ELECTRE, PROMETHEE and VIKOR. It is not a regression, ML model or efficiency (DEA) technique, though it can be combined with them.` },
{ q: "27. DEA efficiency score ranges between:", o: ["0 and 1", "-1 and 1", "0 and 10", "1 and 100"], a: 0, tag: "DEA",
  e: `In the standard (input-oriented CCR/BCC) DEA model the score lies in <b>(0, 1]</b>, i.e. 0–100 %: 1 = on the frontier (relatively efficient), &lt;1 = inefficient. A negative score is impossible because inputs and outputs are non-negative. (Note: output-oriented models report the reciprocal, ≥1 – but the exam answer is 0 to 1.)` },
{ q: "28. MCDM techniques are used when:", o: ["Several alternatives must be evaluated based on conflicting criteria", "Only one factor affects decision", "No uncertainty exists", "Random decision is required"], a: 0, tag: "MCDM",
  e: `MCDM is needed when there are <b>several alternatives</b> and <b>conflicting criteria</b> (fast vs cheap vs green transport). With one factor you just pick the best value; MCDM is a structured, not random, approach.` },
{ q: "29. Fuzzy logic variables are expressed in:", o: ["Linguistic terms such as “low,” “medium,” “high”", "Only numeric values", "Boolean (0 or 1)", "Binary states"], a: 0, tag: "Fuzzy Logic",
  e: `Fuzzy logic uses <b>linguistic variables</b> – Demand = {Very Low, Low, Medium, High, Very High} – each mapped to a membership function. Boolean/binary (0 or 1) is crisp logic, which fuzzy logic generalises.` },
{ q: "30. The goal of Big Data analytics in SCM is:", o: ["Transforming data into actionable insights", "Data deletion", "Manual reporting", "Forecast elimination"], a: 0, tag: "Big Data",
  e: `The deck’s chain: Data → Processing → Analysis → Information → <b>Insight → Decision</b>. The aim is <b>actionable insight</b> (the 5th V, Value). Deleting data, manual reports or dropping forecasts defeat the purpose.` },
{ q: "31. Machine learning enhances forecasting by:", o: ["Learning patterns from historical data", "Ignoring past data", "Fixing static parameters", "Using random weights"], a: 0, tag: "Machine Learning",
  e: `ML <b>learns patterns</b> (seasonality, price and promotion effects, weather) from historical data and updates them as new data arrives. Ignoring history, freezing parameters or random weights would make forecasts worse.` },
{ q: "32. Sustainability analytics supports:", o: ["Triple bottom line – People, Planet, Profit", "Only financial profits", "Customer satisfaction", "Marketing strategy"], a: 0, tag: "Sustainability",
  e: `The <b>Triple Bottom Line</b> (John Elkington) – <b>People</b> (social), <b>Planet</b> (environmental), <b>Profit</b> (economic) – is the backbone of sustainability analytics. Profit-only, satisfaction or marketing cover just a slice.` },
{ q: "33. LCA is most valuable in:", o: ["Product design and green supply chain decisions", "Marketing campaigns", "HR analytics", "Sales forecasting"], a: 0, tag: "LCA",
  e: `LCA identifies environmental <b>hotspots</b>, so it is most useful when choosing materials, processes, packaging and transport – i.e. <b>product design</b> and <b>green SC</b> decisions (e.g. plastic vs paper packaging). It is not a marketing, HR or forecasting tool.` },
{ q: "34. AHP structure consists of:", o: ["Goal, criteria, sub-criteria, and alternatives", "Forecast, feedback, and output", "Data, process, and report", "Supplier, product, and cost"], a: 0, tag: "AHP",
  e: `AHP’s hierarchy: Level 1 <b>Goal</b> (select best supplier) → Level 2 <b>Criteria</b> (cost, quality…) → optional <b>Sub-criteria</b> → bottom level <b>Alternatives</b> (Supplier A, B, C). The other options are not hierarchical decision structures.` },
{ q: "35. DEA uses what type of data?", o: ["Input and output data of decision units", "Only qualitative data", "Binary data", "Financial statements"], a: 0, tag: "DEA",
  e: `DEA needs, for each DMU, quantities of <b>inputs</b> (labour, cost, energy, area) and <b>outputs</b> (orders, sales, deliveries). It is quantitative (not qualitative), not binary, and not limited to financial statements.` },
{ q: "36. MCDM tools like TOPSIS and VIKOR are used for:", o: ["Ranking alternatives based on performance", "Estimating costs", "Regression testing", "Forecasting demand"], a: 0, tag: "MCDM",
  e: `TOPSIS ranks alternatives by closeness to the ideal solution; VIKOR finds a <b>compromise ranking</b>. Both output a <b>ranking</b> of alternatives. Cost estimation, regression testing and forecasting are other tasks.` },
{ q: "37. Fuzzy logic-based SCM decisions are useful in:", o: ["Supplier evaluation and risk assessment", "Payroll management", "Accounting errors", "Warehouse cleaning"], a: 0, tag: "Fuzzy Logic",
  e: `Supplier quality (“good”, “very good”) and risk (“low/medium/high”) are judged in words, so <b>fuzzy supplier evaluation</b> and <b>fuzzy risk assessment</b> are the main SCM uses. Payroll, accounting and cleaning are precise, rule-based tasks.` },
{ q: "38. One major challenge of Big Data in SCM is:", o: ["Data integration and quality management", "Lack of computational tools", "Elimination of small suppliers", "High transport costs"], a: 0, tag: "Big Data",
  e: `Data sits in many systems (ERP, WMS, TMS, partner portals) in many formats, so <b>integration</b> and <b>quality (veracity)</b> are the big hurdles. Tools (Hadoop, Spark, cloud) are plentiful; the other two are unrelated.` },
{ q: "39. Machine learning algorithms adapt by:", o: ["Learning from feedback and new data", "Using static rules", "Ignoring variability", "Fixing input parameters"], a: 0, tag: "Machine Learning",
  e: `ML models are <b>retrained / updated</b> as new data and feedback (forecast errors, rewards) come in – step 7 “continuous improvement” in the deck. Static rules and fixed parameters describe traditional programming.` },
{ q: "40. Sustainability analytics leads to:", o: ["Resource optimization and waste reduction", "Increased environmental damage", "Higher emissions", "Less transparency"], a: 0, tag: "Sustainability",
  e: `Measuring energy, water, emissions and waste lets firms <b>optimise resources</b> and <b>cut waste</b> (e.g. fuller trucks, route optimisation). The other options are the opposite of its goal.` },
{ q: "41. LCA results can be used for:", o: ["Eco-labeling and product improvement", "Financial auditing", "Price control", "Demand forecasting"], a: 0, tag: "LCA",
  e: `LCA numbers back <b>eco-labels</b> and Environmental Product Declarations (EPDs) and show where to <b>redesign</b> the product. They are not used for audits, price control or forecasting.` },
{ q: "42. AHP ensures consistency using:", o: ["Consistency ratio (CR)", "Regression coefficient", "Variance ratio", "Decision coefficient"], a: 0, tag: "AHP",
  e: `<b>CR = CI / RI</b>, where CI = (λ<sub>max</sub> − n)/(n − 1). If CR &lt; 0.10 the pairwise judgements are acceptably consistent; otherwise revise them. The other “coefficients/ratios” are not AHP concepts.` },
{ q: "43. DEA identifies:", o: ["Efficient and inefficient suppliers or plants", "Price fluctuations", "Product life cycle", "Customer demographics"], a: 0, tag: "DEA",
  e: `DEA splits DMUs into <b>efficient</b> (score 1, on the frontier) and <b>inefficient</b> (&lt;1) and gives improvement targets. Prices, product life cycle and demographics are outside DEA.` },
{ q: "44. MCDM helps managers to:", o: ["Balance trade-offs among conflicting goals", "Reduce total options", "Simplify marketing tasks", "Eliminate forecasting"], a: 0, tag: "MCDM",
  e: `MCDM makes <b>trade-offs explicit</b> (e.g. pay 5 % more for 20 % better delivery) through weights. It ranks options rather than merely cutting them, and is unrelated to marketing or forecasting.` },
{ q: "45. Fuzzy logic improves SCM by:", o: ["Handling vague, uncertain supplier data", "Replacing optimization", "Eliminating data", "Fixing all decisions"], a: 0, tag: "Fuzzy Logic",
  e: `Fuzzy logic lets models use <b>vague supplier data</b> (“delivery is usually good”) instead of throwing it away. It complements – not replaces – optimisation (e.g. fuzzy LP, fuzzy AHP/TOPSIS).` },
{ q: "46. Big Data tools used in SCM include:", o: ["Hadoop, Spark, and Tableau", "Word and Excel", "Photoshop", "PowerPoint"], a: 0, tag: "Big Data",
  e: `<b>Hadoop</b> (distributed storage + batch processing), <b>Spark</b> (fast in-memory processing, streaming, ML) and <b>Tableau</b> (dashboards/visualisation) handle Big Data. Word/Excel/PowerPoint/Photoshop are office or design tools that cannot handle billions of rows.` },
{ q: "47. Machine learning can automate:", o: ["Demand prediction and stock optimization", "HR management", "Accounting", "Marketing emails"], a: 0, tag: "Machine Learning",
  e: `In SCM, ML automates <b>demand prediction</b> and, from it, <b>stock optimisation</b> (reorder points, safety stock) – e.g. Big Basket auto-replenishing dark stores. The others are non-SCM business functions.` },
{ q: "48. Sustainability analytics supports SCM decisions through:", o: ["Lifecycle costing and emission tracking", "Employee hiring", "Brand design", "Warehouse layout"], a: 0, tag: "Sustainability",
  e: `<b>Lifecycle costing</b> (total cost over the product life) and <b>emission tracking</b> (CO₂ per shipment, per supplier) are the core sustainability metrics. Hiring, brand design and layout are not sustainability analytics tools.` },
{ q: "49. MCDM helps integrate:", o: ["Quantitative and qualitative criteria", "Only cost data", "Only numeric inputs", "Unstructured reports"], a: 0, tag: "MCDM",
  e: `MCDM (especially AHP and fuzzy MCDM) combines <b>numbers</b> (price, lead time) with <b>judgements</b> (service, relationship, sustainability practices) in one score. “Only cost/only numeric” defeats the purpose.` },
{ q: "50. The integration of these analytics (Big Data, ML, LCA, AHP, DEA, MCDM, Fuzzy Logic) in SCM leads to:", o: ["Smarter, data-driven, and sustainable supply chain decisions", "Isolated operations", "Reduced competitiveness", "Manual processing"], a: 0, tag: "Integration",
  e: `The deck’s integrated framework: Data → Big Data → ML predictions + LCA → AHP/DEA → MCDM → Fuzzy → <b>final decision</b> → better SC performance. Result: <b>smarter, data-driven and sustainable</b> decisions; the other options are the opposite.` }
],
partB: [
{ q: "1. <b>Life Cycle Assessment (LCA)</b><br>A product emits 50 kg CO₂ during production, 30 kg during use, and 20 kg during disposal. Total life cycle emissions = ?", o: ["90 kg", "95 kg", "100 kg", "110 kg"], a: 2, tag: "LCA",
  e: `<b>Formula:</b> Total life-cycle emissions = Σ emissions of every stage (cradle-to-grave).<br><b>Substitute:</b> 50 (production) + 30 (use) + 20 (disposal)<br><b>Answer:</b> = <b>100 kg CO₂</b> per unit.<br><b>Interpretation:</b> production is the hotspot (50 % of the footprint), so redesign/greener energy in the factory gives the biggest cut. (90 and 95 are addition slips; 110 double-counts.)` },
{ q: "2. <b>Machine Learning Accuracy</b><br>A predictive model forecasts demand for 1,000 units. It predicts 950 units correctly. Accuracy (%) = ?", o: ["90%", "92%", "95%", "97%"], a: 2, tag: "Machine Learning",
  e: `<b>Formula:</b> Accuracy = (correct predictions ÷ total predictions) × 100.<br><b>Substitute:</b> (950 ÷ 1,000) × 100<br><b>Answer:</b> = <b>95 %</b> (error rate = 5 %).<br><b>Interpretation:</b> 19 out of every 20 predictions are right. (Note: for numeric demand forecasts we usually report MAPE; “accuracy” here = 100 % − 5 % error.)` },
{ q: "3. <b>Big Data Analytics</b><br>A company analyzes 10 million transactions. If a Hadoop cluster processes 2 million transactions per hour, time required = ?", o: ["3 hours", "4 hours", "5 hours", "6 hours"], a: 2, tag: "Big Data",
  e: `<b>Formula:</b> Time = Total volume ÷ processing rate.<br><b>Substitute:</b> 10,000,000 ÷ 2,000,000 per hour<br><b>Answer:</b> = <b>5 hours</b>.<br><b>Interpretation:</b> doubling the cluster’s throughput (adding nodes) would halve this to 2.5 h – that is why Hadoop scales out.<br>⚠ The QB first prints “Answer: B (4 hours)” and then corrects itself to “✅ Correct Answer: C (5 hours)”. C is right; this page uses the corrected key. See Errata.` },
{ q: "4. <b>Analytic Hierarchy Process (AHP)</b><br>Three criteria with weights: Cost = 0.5, Quality = 0.3, Delivery = 0.2. If Supplier A scores: Cost = 80, Quality = 90, Delivery = 70. Weighted score = ?", o: ["79", "80", "81", "82"], a: 2, tag: "AHP",
  e: `<b>Formula:</b> Weighted score S = Σ w<sub>j</sub> × x<sub>j</sub> (weights add to 1).<br><b>Substitute:</b> 0.5×80 + 0.3×90 + 0.2×70 = 40 + 27 + 14<br><b>Answer:</b> = <b>81</b>.<br><b>Interpretation:</b> Supplier A’s overall score is 81/100; compare it with other suppliers’ scores computed the same way.<br>⚠ The QB first prints “Answer: B (80)” and then corrects itself to “✅ Correct Answer: C (81)”. C is right. See Errata.` },
{ q: "5. <b>Data Envelopment Analysis (DEA)</b><br>DMU produces 1,000 units using 50 labor hours. Another DMU produces 1,200 units using 60 hours. Efficiency ratio = ?", o: ["0.95", "1.0", "1.05", "1.1"], a: 1, tag: "DEA",
  e: `<b>Formula (single input, single output):</b> productivity = output ÷ input; relative efficiency = productivity ÷ best productivity.<br><b>Substitute:</b> DMU1 = 1,000 ÷ 50 = 20 units/hour; DMU2 = 1,200 ÷ 60 = 20 units/hour. Best = 20.<br><b>Answer:</b> efficiency ratio = 20 ÷ 20 = <b>1.0</b> (both DMUs score 1.0).<br><b>Interpretation:</b> both lie on the CRS efficiency frontier – DMU2 is bigger but not more efficient.` },
{ q: "6. <b>Multi-Criteria Decision Making (MCDM)</b><br>Two alternatives, two criteria: Weight C1 = 0.6, C2 = 0.4. Alternative X: C1 = 70, C2 = 80. Alternative Y: C1 = 80, C2 = 70. Weighted scores:", o: ["X=74, Y=76", "X=74, Y=74", "X=75, Y=75", "X=76, Y=74"], a: 0, tag: "MCDM",
  e: `<b>Formula (Weighted Sum Model):</b> S<sub>i</sub> = Σ w<sub>j</sub> x<sub>ij</sub>.<br><b>X:</b> 0.6×70 + 0.4×80 = 42 + 32 = <b>74</b><br><b>Y:</b> 0.6×80 + 0.4×70 = 48 + 28 = <b>76</b><br><b>Decision:</b> Y ranks first because it is stronger on the heavier-weighted criterion C1.<br>⚠ The QB first prints “Answer: B (X=74, Y=74)” and then corrects itself to “✅ Correct Answer: A”. A is right. See Errata.` },
{ q: "7. <b>Fuzzy Logic Membership</b><br>A fuzzy set “High Demand” has membership µ = 0.7 for 150 units. Interpretation:", o: ["Fully high demand", "Partially high demand", "Low demand", "Cannot say"], a: 1, tag: "Fuzzy Logic",
  e: `<b>Rule:</b> µ = 1 → full member; µ = 0 → not a member; 0 &lt; µ &lt; 1 → <b>partial</b> member.<br>µ<sub>High</sub>(150) = 0.7 means 150 units is “high demand” to a degree of 70 % – <b>partially high</b> (on the deck’s scale 0.75 = high membership, 0.5 = moderate, so 0.7 is “fairly high”).<br>(a) would need µ = 1; (c) membership in “Low” is a different fuzzy set and is not given; (d) the value clearly says something.` },
{ q: "8. <b>Sustainability Analytics</b><br>A shipment emits 200 kg CO₂ if transported by truck and 120 kg by rail. If 60% shipped by truck, 40% by rail, weighted emission = ?", o: ["152 kg", "160 kg", "164 kg", "168 kg"], a: 3, tag: "Sustainability",
  e: `<b>Formula:</b> Weighted emission = Σ (share of mode × emission of mode).<br><b>Substitute:</b> 0.6×200 + 0.4×120 = 120 + 48<br><b>Answer:</b> = <b>168 kg CO₂</b>.<br><b>Interpretation:</b> shifting more volume to rail cuts emissions – e.g. a 40/60 truck/rail split gives 0.4×200 + 0.6×120 = 152 kg.<br>⚠ The QB first prints “Answer: B (160 kg)” and then corrects itself to “✅ Correct Answer: D (168 kg)”. D is right. See Errata.` },
{ q: "9. <b>Forecasting Using ML</b><br>A regression model predicts demand: y = 50 + 0.8x. If x = 100, forecasted y = ?", o: ["120", "130", "140", "150"], a: 1, tag: "Machine Learning",
  e: `<b>Formula (simple linear regression):</b> Y = a + bX, intercept a = 50, slope b = 0.8.<br><b>Substitute:</b> y = 50 + 0.8 × 100 = 50 + 80<br><b>Answer:</b> = <b>130 units</b>.<br><b>Interpretation:</b> each extra unit of the driver x (e.g. ad spend) adds 0.8 units of demand; 50 units is the base demand when x = 0.<br>⚠ The QB first prints “Answer: C (140)” and then corrects itself to “✅ Correct Answer: B (130)”. B is right. See Errata.` },
{ q: "10. <b>Big Data Analytics – Volume</b><br>If a warehouse generates 500 MB/day of transaction logs, how much data in 1 year (365 days)?", o: ["150 GB", "175 GB", "182.5 GB", "200 GB"], a: 2, tag: "Big Data",
  e: `<b>Formula:</b> Annual volume = daily volume × 365.<br><b>Substitute:</b> 500 MB × 365 = 182,500 MB<br><b>Convert:</b> 182,500 ÷ 1,000 = <b>182.5 GB</b> (decimal units, 1 GB = 1,000 MB).<br><b>Interpretation:</b> one warehouse alone adds ~0.18 TB a year – multiply by hundreds of sites and the “Volume” V of Big Data is obvious. (If you use binary units, 182,500 ÷ 1,024 ≈ 178.2 GiB – not an option, so use decimal.)` }
],
partC: [
{ q: "1. Explain the role of big data analytics in supply chain management. How can analyzing large volumes of transaction and operational data improve forecasting, inventory management, and overall decision-making? Provide one example.", tag: "Big Data",
  ans: `<h5>Introduction / definition</h5>
<p><b>Big Data Analytics</b> is the process of collecting, storing, cleaning, integrating and analysing very large, fast and varied datasets – too big for traditional tools – to discover patterns and support better decisions. A modern supply chain produces such data every second: POS and e-commerce orders, ERP/WMS/TMS records, GPS and RFID tags, IoT sensors on machines and reefers, supplier databases, weather, traffic and social media.</p>
<h5>The 5 Vs that make it “big”</h5>
<div class='tbl-wrap'><table><tr><th>V</th><th>Meaning</th><th>SCM illustration</th></tr>
<tr><td>Volume</td><td>huge quantity</td><td>millions of orders/day on Flipkart</td></tr>
<tr><td>Velocity</td><td>speed of generation</td><td>GPS pings every few seconds from 10,000 trucks</td></tr>
<tr><td>Variety</td><td>structured, semi-structured, unstructured</td><td>sales tables, JSON sensor feeds, customer reviews</td></tr>
<tr><td>Veracity</td><td>accuracy/trust</td><td>system says 10,000 units, shelf has 7,000</td></tr>
<tr><td>Value</td><td>business benefit</td><td>better route, forecast, stock level</td></tr></table></div>
<h5>Role: from data to decision</h5>
<p>Process: collection → storage (data lake/cloud) → cleaning → integration → analysis → visualisation (dashboards) → decision. It supports all four levels of analytics: <b>descriptive</b> (what happened – sales fell 10 %), <b>diagnostic</b> (why – stock-outs), <b>predictive</b> (what will happen – demand +15 %) and <b>prescriptive</b> (what to do – order 2,000 more units, add a supplier).</p>
<h5>How it improves forecasting</h5>
<ul><li>Uses long, granular sales history (store × SKU × day) instead of monthly totals, so seasonality, festivals and promotions are captured.</li>
<li>Adds external drivers – weather, local events, social-media trends, competitor prices – which explain demand swings.</li>
<li>Updates forecasts in near real time as POS data streams in (velocity), reducing the bullwhip effect.</li></ul>
<h5>How it improves inventory management</h5>
<ul><li>More accurate demand and lead-time distributions → right <b>safety stock, reorder point and EOQ</b>.</li>
<li>RFID/IoT visibility removes “phantom stock” (veracity) and shows where stock is in the network, so it can be rebalanced.</li>
<li>Slow movers and obsolescence risk are spotted early → less capital tied up, fewer markdowns.</li></ul>
<h5>Overall decision-making</h5>
<p>Route optimisation from GPS/traffic data, predictive maintenance from machine sensors, supplier scorecards from delivery and defect history, and early risk alerts (port congestion, floods). Decisions become faster, fact-based and coordinated, and visibility across partners improves.</p>
<h5>Example</h5>
<p>A retailer analyses millions of past transactions together with IMD rainfall data and finds that <b>umbrella and raincoat demand rises ~3× in the two weeks before the monsoon reaches each city</b>. It pre-positions stock in Kerala in late May and in Mumbai in early June instead of stocking all stores equally. Result: fewer stock-outs during the peak and less leftover stock afterwards. Walmart famously found a similar pattern – strawberry Pop-Tarts and water sell fast before hurricanes – and pre-stocks them.</p>
<h5>Everyday analogy</h5>
<p>A kirana owner who remembers “Diwali means more dry fruits” uses small data in his head; Big Data is the same idea done for 10,000 products, 500 stores and every day of the year by a computer.</p>
<h5>Challenges and conclusion</h5>
<p>Data quality, integration of many systems, security/privacy, cost and skills are hurdles. Still, Big Data analytics converts raw data into actionable insight – better forecasts, leaner inventory, lower transport cost and better service – and is the foundation on which ML, MCDM and other advanced analytics are built.</p>`,
  pts: ["Definition of Big Data analytics and its SCM data sources", "5 Vs (Volume, Velocity, Variety, Veracity, Value) with SCM examples", "Process: collect → store → clean → integrate → analyse → visualise → decide", "Descriptive / diagnostic / predictive / prescriptive analytics", "Forecasting gains: granular history + external drivers + real-time updates", "Inventory gains: safety stock/ROP/EOQ, visibility, less obsolescence", "Worked example (e.g. monsoon umbrellas / Walmart hurricane)", "Challenges + conclusion"] },

{ q: "2. Discuss how machine learning can be applied in supply chains. Give an example of a predictive model (e.g., demand forecasting or supplier risk assessment) and explain how it supports better decision-making.", tag: "Machine Learning",
  ans: `<h5>Introduction / definition</h5>
<p><b>Machine Learning (ML)</b> is a branch of Artificial Intelligence in which computers <b>learn patterns from historical data</b> and use them to make predictions or decisions, without a programmer writing every rule. Traditional programming: <i>Rules + Data → Output</i>. ML: <i>Data + known Outcomes → Model → Prediction</i>.</p>
<h5>ML process</h5>
<p>(1) Collect data → (2) prepare/clean → (3) select features (price, season, promotion, past sales, weather) → (4) train model → (5) test on unseen data → (6) predict → (7) retrain as new data arrives.</p>
<h5>Types of ML and SCM uses</h5>
<div class='tbl-wrap'><table><tr><th>Type</th><th>Idea</th><th>Algorithms</th><th>SCM use</th></tr>
<tr><td>Supervised – regression</td><td>learn from labelled data, predict a number</td><td>linear regression, random forest, neural nets</td><td>demand, delivery time, freight cost</td></tr>
<tr><td>Supervised – classification</td><td>predict a category</td><td>logistic regression, decision tree, SVM</td><td>reliable/unreliable supplier, defective/OK</td></tr>
<tr><td>Unsupervised</td><td>find hidden groups, no labels</td><td>K-means, hierarchical, PCA</td><td>customer/SKU segmentation</td></tr>
<tr><td>Reinforcement</td><td>trial and error with reward/penalty</td><td>Q-learning</td><td>warehouse robot picking routes</td></tr></table></div>
<h5>Applications across the chain</h5>
<p>Demand forecasting → inventory optimisation → transport (travel-time and delay prediction) → warehouse (picking, labour planning) → supplier risk prediction → predictive maintenance, quality control (defect prediction) and fraud/anomaly detection.</p>
<h5>Example: demand-forecasting model</h5>
<p>A beverage company fits a regression on 3 years of weekly data: <b>Demand = 50 + 0.8 × (promotion spend in ₹ ’000)</b> (extended in practice with temperature, festival dummies, price). For next week’s planned spend of ₹100 thousand: Demand = 50 + 0.8 × 100 = <b>130 thousand cases</b>. If 950 of 1,000 test predictions fall within tolerance, accuracy = 95 %.</p>
<p><b>How it supports decisions:</b> the 130k forecast drives the production plan, raw-material orders and truck bookings; the forecast error sets safety stock (higher error → more buffer); and “what-if” runs show whether extra promotion spend is worth it (each ₹1,000 adds 0.8 thousand cases).</p>
<h5>Example: supplier-risk model</h5>
<p>A random-forest classifier trained on past orders (supplier lead-time variability, defect rate, financial score, region, weather alerts) labels each open PO as <b>“likely late”</b> or <b>“on time”</b> with a probability. Buyers expedite or dual-source only the high-risk POs – fewer stock-outs without blanket safety stock.</p>
<h5>Everyday analogy</h5>
<p>A Swiggy delivery partner learns, after hundreds of trips, which lanes jam at 8 pm – ML does the same from millions of trips and tells every rider the fastest route.</p>
<h5>Benefits and limitations</h5>
<p>Benefits: better forecasts, automation, lower cost, faster decisions, early warning. Limitations: needs good-quality data, expertise and money; some models are “black boxes”; predictions fail when conditions change sharply (e.g. COVID) unless retrained.</p>
<h5>Conclusion</h5>
<p>ML turns historical supply-chain data into forward-looking predictions; when those predictions feed planning, inventory and sourcing decisions, the supply chain becomes proactive instead of reactive.</p>`,
  pts: ["Definition of ML; traditional programming vs ML", "ML process (collect, prepare, features, train, test, predict, retrain)", "Supervised (regression/classification), unsupervised (clustering), reinforcement learning", "Applications: demand, inventory, transport, warehouse, supplier risk, maintenance, quality, fraud", "Worked predictive model (e.g. y = 50 + 0.8x → 130)", "How prediction drives decisions (production, safety stock, sourcing)", "Benefits and limitations", "Conclusion"] },

{ q: "3. Explain the concept of sustainability analytics in supply chains. How does life cycle assessment (LCA) help in evaluating environmental impacts of products or processes? Provide a short numerical or scenario-based example.", tag: "Sustainability / LCA",
  ans: `<h5>Sustainability analytics – meaning</h5>
<p><b>Sustainability analytics</b> uses data and analytical methods to <b>measure, monitor and improve</b> the economic, environmental and social performance of a supply chain, so that the business stays viable while harming people and the planet less.</p>
<h5>Triple Bottom Line (People – Planet – Profit)</h5>
<div class='tbl-wrap'><table><tr><th>Dimension</th><th>What is measured (indicators)</th></tr>
<tr><td>Economic (Profit)</td><td>logistics cost, operating cost, profitability, productivity, long-term viability</td></tr>
<tr><td>Environmental (Planet)</td><td>CO₂ emissions, energy, water, waste, recycling %, pollution, resource depletion</td></tr>
<tr><td>Social (People)</td><td>accident rate, fair wages, labour conditions, human rights, training hours, employee turnover, community welfare</td></tr></table></div>
<p>Typical questions it answers: How much energy and CO₂? How much waste? Which supplier is environmentally responsible? Which transport mode pollutes less? For example, a firm stops choosing suppliers on price alone and adds carbon, waste and labour-practice criteria.</p>
<h5>LCA – meaning</h5>
<p><b>Life Cycle Assessment</b> is a systematic (ISO 14040/44) method to evaluate the environmental impacts of a product, process or service across its whole life: <b>raw material → manufacturing → transportation → use → end-of-life</b> (recycling, reuse, landfill, incineration).</p>
<h5>Four phases of LCA</h5>
<ol><li><b>Goal & scope</b> – purpose, product, <b>functional unit</b> (common basis, e.g. “packing 1,000 orders”), <b>system boundary</b> (cradle-to-gate, cradle-to-grave, cradle-to-cradle), assumptions.</li>
<li><b>Life Cycle Inventory (LCI)</b> – list all inputs (materials, electricity, fuel, water, chemicals) and outputs (product, emissions, waste, wastewater).</li>
<li><b>Life Cycle Impact Assessment (LCIA)</b> – convert inventory into impact categories: global warming (kg CO₂e), acidification, eutrophication, ozone depletion, resource depletion, water use.</li>
<li><b>Interpretation</b> – find hotspots, compare alternatives, recommend improvements.</li></ol>
<h5>How LCA helps</h5>
<p>It reveals <b>where</b> in the life cycle the impact is concentrated (so effort is spent where it matters), avoids “burden shifting” (a fix in one stage that adds impact elsewhere), supports material and supplier selection, eco-labels, regulatory reporting and green product design.</p>
<h5>Numerical example</h5>
<p>QB-style: a product emits 50 kg CO₂ in production, 30 kg in use and 20 kg in disposal → <b>total = 100 kg CO₂</b>; production (50 %) is the hotspot.</p>
<p>Scenario (illustrative figures, functional unit = packing 1,000 e-commerce orders, cradle-to-grave, kg CO₂e):</p>
<div class='tbl-wrap'><table><tr><th>Stage</th><th>Plastic mailer</th><th>Paper/cardboard mailer</th></tr>
<tr><td>Raw material</td><td>18</td><td>22</td></tr><tr><td>Manufacturing</td><td>12</td><td>25</td></tr>
<tr><td>Transport</td><td>3</td><td>6 (heavier)</td></tr><tr><td>Use</td><td>0</td><td>0</td></tr>
<tr><td>End-of-life</td><td>7 (mostly landfill)</td><td>2 (high recycling)</td></tr>
<tr><td><b>Total</b></td><td><b>40</b></td><td><b>55</b></td></tr></table></div>
<p>Interpretation: on carbon alone plastic looks better, but paper wins on end-of-life, plastic pollution and resource depletion; paper’s hotspot is manufacturing energy, so a paper mill using renewable power could drop below plastic. The transport stage can also be cut by moving 60 % of volume from truck (200 kg/shipment) to rail (120 kg): 0.4×200 + 0.6×120 = 152 kg vs 168 kg for a 60:40 truck/rail mix.</p>
<h5>Analogy & conclusion</h5>
<p>LCA is like a full “health check-up” of a product rather than checking only its temperature at the factory gate. Sustainability analytics sets the goals and KPIs; LCA provides the product-level evidence to meet them – together enabling greener, compliant and still profitable supply chains (e.g. Unilever and Tata Steel publish LCA-based footprints).</p>`,
  pts: ["Definition of sustainability analytics", "Triple Bottom Line with indicators for each dimension", "Definition of LCA and life-cycle stages", "Four phases: goal & scope, LCI, LCIA, interpretation", "Functional unit and system boundary (cradle-to-gate/grave/cradle)", "How LCA helps: hotspots, comparison, design, compliance, eco-labels", "Numerical example (e.g. 50+30+20 = 100 kg; plastic vs paper)", "Conclusion"] },

{ q: "4. Describe how AHP or MCDM can be used for supplier selection or facility location decisions. Explain the process of weighting criteria and ranking alternatives using a small illustrative example.", tag: "AHP / MCDM",
  ans: `<h5>Introduction</h5>
<p>Supplier selection and facility location are <b>multi-criteria</b> decisions: the cheapest supplier may have poor quality, the cheapest land may be far from customers. <b>MCDM</b> is the family of methods (AHP, TOPSIS, ELECTRE, PROMETHEE, VIKOR) that weighs conflicting criteria systematically. <b>AHP</b> (Thomas Saaty) is the most widely used: it structures the problem as a hierarchy and derives weights from pairwise comparisons.</p>
<h5>Step 1 – Build the hierarchy</h5>
<p>Goal: select the best supplier → Criteria: Cost (C), Quality (Q), Delivery (D) → Alternatives: Suppliers A, B, C. (For facility location the criteria would be land cost, transport, labour availability, market proximity, infrastructure.)</p>
<h5>Step 2 – Pairwise comparison on Saaty’s 1–9 scale</h5>
<p>1 = equal, 3 = moderate, 5 = strong, 7 = very strong, 9 = extreme, 2/4/6/8 intermediate; if Q is 2× as important as C then C vs Q = 1/2 (reciprocal).</p>
<div class='tbl-wrap'><table><tr><th></th><th>Cost</th><th>Quality</th><th>Delivery</th></tr>
<tr><td>Cost</td><td>1</td><td>1/2</td><td>2</td></tr><tr><td>Quality</td><td>2</td><td>1</td><td>3</td></tr><tr><td>Delivery</td><td>1/2</td><td>1/3</td><td>1</td></tr>
<tr><td><i>Column sum</i></td><td>3.5</td><td>1.833</td><td>6</td></tr></table></div>
<h5>Step 3 – Weights (normalise and average)</h5>
<p>Divide each entry by its column sum, then average each row: Cost = (0.286 + 0.273 + 0.333)/3 = <b>0.297</b>; Quality = (0.571 + 0.545 + 0.500)/3 = <b>0.539</b>; Delivery = (0.143 + 0.182 + 0.167)/3 = <b>0.164</b>. Sum = 1.</p>
<h5>Step 4 – Consistency check</h5>
<p>A·w = (0.894, 1.625, 0.492); dividing by w gives (3.009, 3.015, 3.004) → λ<sub>max</sub> = 3.009. CI = (λ<sub>max</sub> − n)/(n − 1) = 0.009/2 = 0.0046; RI(n=3) = 0.58; <b>CR = 0.0046/0.58 = 0.008 &lt; 0.10</b> → judgements are consistent.</p>
<h5>Step 5 – Score alternatives and rank</h5>
<p>Supplier ratings (0–100, higher = better; cost rating already inverted so cheaper = higher):</p>
<div class='tbl-wrap'><table><tr><th>Supplier</th><th>Cost (0.297)</th><th>Quality (0.539)</th><th>Delivery (0.164)</th><th>Weighted score Σw·x</th><th>Rank</th></tr>
<tr><td>A</td><td>80</td><td>70</td><td>90</td><td>23.78 + 37.73 + 14.74 = <b>76.3</b></td><td>2</td></tr>
<tr><td>B</td><td>70</td><td>90</td><td>80</td><td>20.81 + 48.51 + 13.10 = <b>82.4</b></td><td>1</td></tr>
<tr><td>C</td><td>90</td><td>60</td><td>70</td><td>26.76 + 32.34 + 11.47 = <b>70.6</b></td><td>3</td></tr></table></div>
<p><b>Decision:</b> Supplier B – not the cheapest (C is), but it wins on Quality, which management weighted highest. In full AHP the alternatives would themselves be pairwise-compared under each criterion and combined with P<sub>i</sub> = Σ w<sub>j</sub>p<sub>ij</sub>; TOPSIS could instead rank by closeness to the ideal supplier.</p>
<h5>Everyday analogy</h5>
<p>Choosing a college canteen vendor: the committee first agrees “taste matters twice as much as price”, then rates each vendor – that is AHP in miniature.</p>
<h5>Advantages, limitations, conclusion</h5>
<p>AHP is easy to understand, mixes qualitative and quantitative criteria, gives numerical weights and checks consistency; but comparisons grow fast (n(n−1)/2), results depend on subjective judgement and rankings can change when alternatives are added. Combined with sensitivity analysis or fuzzy AHP, it gives a transparent, defensible supplier or location choice.</p>`,
  pts: ["Why supplier selection/location is multi-criteria; MCDM family (AHP, TOPSIS, ELECTRE, PROMETHEE, VIKOR)", "AHP hierarchy: goal → criteria → (sub-criteria) → alternatives", "Saaty 1–9 scale and reciprocal rule", "Weight derivation: normalise columns, average rows", "Consistency: λmax, CI = (λmax−n)/(n−1), CR = CI/RI < 0.10", "Weighted score Σ w·x and ranking with a worked table", "Advantages and limitations", "Conclusion / managerial decision"] },

{ q: "5. Explain the application of DEA and fuzzy logic in evaluating supply chain performance or decision-making under uncertainty. Provide an example scenario where these techniques can help identify efficient operations or handle imprecise data.", tag: "DEA / Fuzzy Logic",
  ans: `<h5>Part 1 – Data Envelopment Analysis (DEA)</h5>
<p><b>DEA</b> is a non-parametric, linear-programming technique that measures the <b>relative efficiency</b> of comparable <b>Decision Making Units (DMUs)</b> – warehouses, plants, suppliers, DCs – that convert several inputs into several outputs.</p>
<div class='formula-box'>Efficiency = Σ (weighted outputs) ÷ Σ (weighted inputs), 0 &lt; score ≤ 1</div>
<p>Each DMU gets the most favourable weights possible; units scoring 1 lie on the <b>efficiency frontier</b>, others are inefficient and are benchmarked against frontier peers. <b>CCR</b> assumes constant returns to scale; <b>BCC</b> allows variable returns to scale. <b>Input-oriented</b> DEA asks “how much can inputs shrink for the same output?”; <b>output-oriented</b> asks “how much more output from the same inputs?” Advantages: many inputs/outputs, no production function needed, gives improvement targets. Limitations: relative not absolute, sensitive to outliers/data errors, needs comparable DMUs, does not explain <i>why</i>.</p>
<h5>DEA example scenario</h5>
<div class='tbl-wrap'><table><tr><th>Warehouse</th><th>Labour</th><th>Cost (₹ lakh)</th><th>Orders</th><th>Orders/worker</th><th>Orders/₹ lakh</th><th>CCR score</th></tr>
<tr><td>A</td><td>20</td><td>10</td><td>5,000</td><td>250</td><td>500</td><td><b>0.893</b></td></tr>
<tr><td>B</td><td>25</td><td>12</td><td>7,000</td><td>280</td><td>583</td><td><b>1.000</b></td></tr>
<tr><td>C</td><td>30</td><td>15</td><td>6,000</td><td>200</td><td>400</td><td><b>0.714</b></td></tr></table></div>
<p>B is best on both ratios, so it forms the frontier. To produce A’s 5,000 orders, a scaled-down B needs only 5/7 of its inputs: 17.9 workers and ₹8.6 lakh. Input-oriented score A = max(17.9/20, 8.6/10) = 0.893 – A could do the same work with ~11 % fewer resources. C = max(21.4/30, 10.3/15) = 0.714 – C should cut inputs by ~29 % or raise output. (Single-ratio check from the QB: 1,000/50 = 20 and 1,200/60 = 20 → both efficient, ratio 1.0.)</p>
<h5>Part 2 – Fuzzy logic</h5>
<p><b>Fuzzy logic</b> represents vague, linguistic information with degrees of membership <b>0 ≤ µ(x) ≤ 1</b> instead of crisp true/false. A fuzzy system works as: <b>Fuzzification</b> (crisp input → memberships via triangular/trapezoidal/Gaussian functions) → <b>Rule base</b> (IF–THEN rules) → <b>Inference</b> (AND = min, OR = max) → <b>Defuzzification</b> (e.g. centroid x* = Σxµ/Σµ) → crisp output.</p>
<h5>Fuzzy example scenario – supplier performance under imprecise data</h5>
<ul><li>Delivery time = 3 days → µ<sub>Fast</sub> = 0.7, µ<sub>Medium</sub> = 0.3 (fuzzification).</li>
<li>Quality judged by inspectors → µ<sub>High</sub> = 0.8.</li>
<li>Rule 1: IF delivery is Fast AND quality is High THEN performance is Very High → strength = min(0.7, 0.8) = 0.7.</li>
<li>Output memberships Good (60) = 0.2, Very Good (75) = 0.7, Excellent (90) = 0.4 → centroid = (60×0.2 + 75×0.7 + 90×0.4)/(0.2 + 0.7 + 0.4) = 100.5/1.3 = <b>77.3</b> = supplier score.</li></ul>
<p>Thus vague statements such as “usually fast, quality high” become a usable number; similarly “demand high AND inventory low → reorder quantity high”, or risk = Low/Medium/High.</p>
<h5>Using them together</h5>
<p>Fuzzy DEA uses fuzzy (range) inputs when data such as “service quality” is imprecise; DEA identifies efficient warehouses or suppliers, fuzzy logic handles uncertain judgements, and MCDM combines them for the final decision.</p>
<h5>Analogy & conclusion</h5>
<p>DEA is like ranking batsmen by runs per ball against the best in the team; fuzzy logic is the selector saying a player is “fairly in form” (0.7) rather than just “in” or “out”. Together they give objective efficiency benchmarks and robust decisions when supply-chain data are uncertain.</p>`,
  pts: ["DEA definition: DMUs, inputs/outputs, efficiency ratio, 0–1 score", "Efficiency frontier, CCR (CRS) vs BCC (VRS), input vs output orientation", "Worked DEA example with scores and improvement targets", "Fuzzy logic definition: membership 0–1, linguistic variables, crisp vs fuzzy", "Fuzzy system: fuzzification → rules → inference (min/max) → defuzzification (centroid)", "Worked fuzzy example (supplier score / risk / reorder)", "Applications + combined use (fuzzy DEA, fuzzy MCDM)", "Limitations and conclusion"] }
]
};
