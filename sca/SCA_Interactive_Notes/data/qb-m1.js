/* Question bank — Module 1: Introduction to Supply Chain Analytics (OLMDS609-QB, lines 1–438)
   partA = 50 MCQs, partB = 10 numerical MCQs, partC = 5 descriptive questions.
   a = index of the answer printed in the QB key (0 = a, 1 = b, 2 = c, 3 = d). */
window.QUIZ_DATA = {
  partA: [
    /* ---------- 1–10 : What supply chain analytics is ---------- */
    { q: "1. What is the primary goal of supply chain analytics?",
      o: ["To reduce the number of suppliers", "To improve decision-making through data-driven insights", "To eliminate logistics functions", "To replace human judgment entirely"], a: 1,
      e: "Supply chain analytics (SCA) turns operational data (orders, stock, shipments, supplier records) into insights so managers decide on evidence instead of gut feel. (a) Fewer suppliers may be one <i>outcome</i> of an analysis, not the goal. (c) Analytics improves logistics, it never removes it. (d) Analytics <i>supports</i> people; the final call stays with a manager. Example: Big Basket uses order history to decide how much of each vegetable to stock per dark store.", tag: "SCA basics" },
    { q: "2. Which of the following is a key component of supply chain analytics?",
      o: ["Data collection", "Data visualization", "Predictive modeling", "All of the above"], a: 3,
      e: "An analytics pipeline needs all three: <b>collect</b> data (ERP, sensors, partners) → <b>model</b> it (statistics, forecasting, optimisation) → <b>visualise</b> it (dashboards) so people can act. Remove any one and the chain breaks — like a cricket team that has batters but no bowlers.", tag: "SCA basics" },
    { q: "3. Supply chain analytics helps organizations to:",
      o: ["Increase supply chain visibility", "Reduce costs", "Enhance service levels", "All of the above"], a: 3,
      e: "These are the three classic benefits: <b>visibility</b> (knowing where stock and shipments are), <b>lower cost</b> (less excess inventory, cheaper routes) and <b>better service</b> (fewer stockouts, faster delivery). Each option alone is true, so ‘All of the above’ is the complete answer.", tag: "SCA basics" },
    { q: "4. Which type of analytics focuses on predicting future supply chain outcomes?",
      o: ["Descriptive analytics", "Diagnostic analytics", "Predictive analytics", "Prescriptive analytics"], a: 2,
      e: "The four types answer four questions: Descriptive = <i>what happened?</i>, Diagnostic = <i>why did it happen?</i>, <b>Predictive = what will happen?</b> (forecasts, using historical data + statistical/ML models), Prescriptive = <i>what should we do?</i>. Example: forecasting Diwali demand for sweets boxes is predictive.", tag: "Types of analytics" },
    { q: "5. Prescriptive analytics in supply chain management is mainly used to:",
      o: ["Describe what happened", "Explain why it happened", "Predict what will happen", "Recommend what actions to take"], a: 3,
      e: "Prescriptive analytics sits at the top of the analytics ladder: it uses optimisation / simulation models to <b>recommend the best action</b> (e.g. EOQ tells you how much to order, a route optimiser tells the Swiggy rider the best sequence). (a) = descriptive, (b) = diagnostic, (c) = predictive.", tag: "Types of analytics" },
    { q: "6. Which technology is most commonly associated with advanced supply chain analytics?",
      o: ["Artificial Intelligence", "Radio waves", "Paper-based tracking", "Manual spreadsheets"], a: 0,
      e: "<b>Artificial Intelligence</b> (machine learning, deep learning) powers advanced demand sensing, dynamic routing and anomaly detection — e.g. Amazon’s anticipatory shipping. Radio waves are only the physical carrier used by RFID (a data-<i>collection</i> tool, not analytics). Paper and manual spreadsheets are the old, non-advanced way.", tag: "SCA basics" },
    { q: "7. In supply chain analytics, ‘big data’ refers to:",
      o: ["Large-sized shipments", "Large and complex datasets from multiple sources", "Long-distance transportation data", "Data collected only from suppliers"], a: 1,
      e: "Big data = datasets so large, fast and varied (the <b>Vs</b>: Volume, Velocity, Variety, Veracity, Value) that ordinary tools cannot handle them — e.g. GPS pings from 10,000 trucks + POS sales + weather + social media. ‘Big’ refers to the <i>data</i>, not the shipment size or distance, and it comes from many sources, not just suppliers.", tag: "SCA basics" },
    { q: "8. A typical supply chain analytics framework includes:",
      o: ["Data gathering, analysis, and decision-making", "Only data visualization", "Inventory tracking only", "Forecasting alone"], a: 0,
      e: "The framework is a chain: <b>gather data → analyse it → decide and act</b> (and then monitor). The other options each name just one piece of the chain — visualisation, tracking or forecasting alone is not a framework.", tag: "SCA basics" },
    { q: "9. The ‘bullwhip effect’ in supply chains can be minimized using:",
      o: ["Intuition", "Data analytics and forecasting", "Manual inventory checks", "More suppliers"], a: 1,
      e: "The <b>bullwhip effect</b> is the amplification of order swings as you move upstream (retailer → distributor → factory → supplier), caused mainly by each stage forecasting from its own orders instead of real end-customer demand. Sharing POS data, collaborative <b>forecasting and analytics</b> dampen it (P&G and Walmart did this for Pampers diapers). Intuition and manual checks add noise; more suppliers do not fix information distortion.", tag: "SCA basics" },
    { q: "10. Which of the following is NOT a benefit of supply chain analytics?",
      o: ["Improved transparency", "Increased data redundancy", "Enhanced forecasting accuracy", "Optimized logistics performance"], a: 1,
      e: "<b>Data redundancy</b> means the same data stored in many places — it causes conflicting versions and wasted storage, so it is a <i>problem</i>, not a benefit. Good analytics actually <i>reduces</i> redundancy through integration (a single source of truth). Transparency, forecast accuracy and logistics optimisation are genuine benefits.", tag: "SCA basics" },

    /* ---------- 11–20 : Functional activities and data relevance ---------- */
    { q: "11. Functional data in logistics refers to:",
      o: ["Data about marketing campaigns", "Data related to inventory, transportation, and warehousing activities", "Employee attendance data", "Customer feedback"], a: 1,
      e: "<b>Functional data</b> is the data generated by the core logistics <i>functions</i> — stock levels, shipments, routes, picking and storage records. Marketing campaigns and attendance belong to other departments; customer feedback is useful but is not the operational data of the logistics functions.", tag: "Functional data" },
    { q: "12. Which of the following is a key functional activity in supply chain management?",
      o: ["Financial auditing", "Inventory control", "Web design", "Payroll processing"], a: 1,
      e: "The class deck lists the core functional activities as procurement, production, <b>inventory</b>, warehousing, transportation and order fulfilment/customer service. <b>Inventory control</b> is one of them. Auditing (finance), web design (IT/marketing) and payroll (HR) are support activities outside SCM.", tag: "Functional data" },
    { q: "13. In supply chain analytics, demand forecasting data is typically collected from:",
      o: ["Market surveys and sales data", "Warehouse noise levels", "Employee opinions", "Competitor salaries"], a: 0,
      e: "Forecasts are built on <b>historical sales</b> (POS, orders, invoices) plus <b>market information</b> (surveys, promotions, seasonality). E.g. Asian Paints combines dealer sales history with festival-season surveys. The other options have no causal link to customer demand.", tag: "Functional data" },
    { q: "14. The most relevant data set for transportation management includes:",
      o: ["Vehicle tracking and route optimization data", "Marketing budget data", "Employee vacation records", "Supplier birthdays"], a: 0,
      e: "Transportation decisions (which route, which carrier, which vehicle) need <b>GPS/vehicle tracking</b> data — delivery dates, distances, fuel cost, transit times — and route data. The revision deck example: these data reveal one route that is repeatedly late, so the company re-schedules or picks a better route.", tag: "Functional data" },
    { q: "15. Warehouse analytics typically focuses on:",
      o: ["Temperature and humidity only", "Storage utilization, order accuracy, and picking efficiency", "Advertising effectiveness", "Financial investments"], a: 1,
      e: "Warehouse KPIs are about space and work: <b>storage (space) utilisation</b>, <b>order accuracy</b> (right item, right qty) and <b>picking efficiency</b> (lines picked per hour). Temperature/humidity matter only for cold-chain goods and are not the ‘only’ focus. Advertising and investments are unrelated.", tag: "Functional data" },
    { q: "16. Supplier performance analysis includes evaluating:",
      o: ["Quality, cost, and delivery time", "Marketing strategy", "Employee morale", "Office design"], a: 0,
      e: "Supplier scorecards rate suppliers on <b>quality</b> (defect rate, compliance), <b>cost</b> (price + transport + other expenses) and <b>delivery</b> (on-time %, lead time); the revision deck adds <b>risk</b> (financial stability, alternatives). Tata Motors, for example, rates vendors on QCD — Quality, Cost, Delivery.", tag: "Functional data" },
    { q: "17. Functional data relevance ensures:",
      o: ["Accurate and meaningful analysis", "Random data collection", "Ignoring performance metrics", "Excluding logistics data"], a: 0,
      e: "Checking <b>relevance</b> — does this dataset actually describe the activity we are judging? — means the analysis measures the right thing, so the conclusions are accurate and meaningful (‘separate signal from noise’ in the class deck). The other options describe the opposite of good practice.", tag: "Functional data" },
    { q: "18. Which department’s data is critical for supply chain cost analysis?",
      o: ["Finance", "Human Resources", "IT", "Legal"], a: 0,
      e: "Cost analysis needs <b>finance</b> data: freight invoices, purchase prices, holding cost, overheads, cost centres. HR, IT and Legal data support other analyses (labour, systems, contracts) but are not the core source of cost figures.", tag: "Functional data" },
    { q: "19. In logistics, lead time data helps to:",
      o: ["Determine supplier reliability", "Assess employee efficiency", "Track marketing expenses", "Evaluate financial risk"], a: 0,
      e: "<b>Lead time</b> = time from placing an order to receiving it. Its average tells you how far ahead to order; its <b>variability</b> tells you how <b>reliable</b> the supplier is (a supplier promising 7 days but delivering in 5–15 days is unreliable). It is also used for reorder points and safety stock.", tag: "Functional data" },
    { q: "20. The accuracy of functional data directly impacts:",
      o: ["Forecasting and decision-making quality", "Employee satisfaction", "Office management", "Branding"], a: 0,
      e: "‘<b>Garbage in, garbage out</b>’: if stock records or sales data are wrong, forecasts and every decision built on them (reorder, routing, capacity) are wrong too. E.g. if the ERP says 50 units are in stock but only 20 exist, the system won’t reorder and the shelf goes empty.", tag: "Functional data" },

    /* ---------- 21–30 : Data collection and aggregation ---------- */
    { q: "21. Data collection in supply chains primarily aims to:",
      o: ["Eliminate manual labor", "Gather actionable information for decision-making", "Replace ERP systems", "Create redundant databases"], a: 1,
      e: "We collect data so that we can <b>act</b> on it — <i>actionable</i> information. Automation may reduce manual work as a side effect, but that is not the aim. Data collection feeds ERP, it does not replace it, and redundancy is a defect.", tag: "Collection & aggregation" },
    { q: "22. Which is an example of real-time data collection in logistics?",
      o: ["GPS tracking of delivery vehicles", "Monthly manual inventory count", "Quarterly sales reports", "Annual audits"], a: 0,
      e: "<b>Real-time</b> data is captured continuously, as events happen — a GPS unit sends the truck’s location every few seconds (like watching your Zomato rider move on the map). Monthly counts, quarterly reports and annual audits are periodic <b>batch</b> data.", tag: "Collection & aggregation" },
    { q: "23. Which system integrates data across multiple supply chain functions?",
      o: ["ERP (Enterprise Resource Planning)", "CMS (Content Management System)", "LMS (Learning Management System)", "CRM (Customer Relationship Management)"], a: 0,
      e: "<b>ERP</b> (SAP, Oracle) is one integrated database for purchasing, sales, inventory, production and finance — the revision deck’s first collection strategy. CMS manages website content, LMS manages training courses; CRM covers only the customer-facing function (sales, service), not the whole supply chain.", tag: "Collection & aggregation" },
    { q: "24. Data aggregation in supply chain analytics means:",
      o: ["Summarizing data from multiple sources for unified analysis", "Deleting old data", "Storing data in separate silos", "Using only raw data"], a: 0,
      e: "<b>Aggregation</b> = rolling up detailed records into totals/averages at the level needed for a decision (e.g. 10 lakh daily POS lines → weekly sales per SKU per region). Deleting data, keeping silos, or using only raw transactions are the opposite of aggregation.", tag: "Collection & aggregation" },
    { q: "25. Which data source is most important for inventory analytics?",
      o: ["Stock-keeping units (SKUs) and reorder levels", "Employee attendance", "Sales calls", "Product advertisements"], a: 0,
      e: "Inventory analytics is done <b>per SKU</b> (each distinct item, e.g. ‘Amul butter 500 g’) using on-hand quantity, <b>reorder level</b>, lead time and demand. Attendance, sales calls and ads do not tell you how much stock to hold.", tag: "Collection & aggregation" },
    { q: "26. IoT devices in supply chains primarily assist in:",
      o: ["Real-time data collection and monitoring", "Advertising and branding", "Hiring new employees", "Tracking customer satisfaction only"], a: 0,
      e: "<b>IoT</b> (Internet of Things) devices — GPS trackers, temperature loggers in vaccine cold chains, smart shelves — sense and transmit data automatically and continuously, giving real-time monitoring. The other uses are unrelated or too narrow (‘only’).", tag: "Collection & aggregation" },
    { q: "27. Data collected from RFID tags is used for:",
      o: ["Tracking goods movement and location", "Sending promotional emails", "Managing salaries", "Conducting interviews"], a: 0,
      e: "<b>RFID</b> (Radio Frequency Identification) tags are read by radio waves without line of sight, so pallets/cases are logged automatically as they pass a gate — tracking movement and location (Walmart and Zara use RFID for stock accuracy). Like FASTag on Indian highways that records your car passing the toll.", tag: "Collection & aggregation" },
    { q: "28. Data quality in supply chain analytics depends on:",
      o: ["Accuracy, timeliness, and completeness", "Quantity alone", "Supplier reputation", "Employee count"], a: 0,
      e: "The main <b>data-quality dimensions</b> are accuracy (correct values), timeliness (up-to-date), completeness (no missing fields), plus consistency and validity. More data (quantity) does not mean better data; reputation and headcount are not data properties.", tag: "Collection & aggregation" },
    { q: "29. The process of merging different datasets to form a single view is called:",
      o: ["Data integration", "Data segregation", "Data deletion", "Data encryption"], a: 0,
      e: "<b>Data integration</b> combines data from different systems (ERP, WMS, TMS, partner files) into one consistent, unified view — e.g. the ‘one dashboard’ in the revision deck. Segregation separates data, deletion removes it, encryption protects it.", tag: "Collection & aggregation" },
    { q: "30. One challenge in data aggregation is:",
      o: ["Inconsistent data formats", "Overqualified employees", "Supplier goodwill", "Advertising policies"], a: 0,
      e: "Different sources record the same thing differently — kg vs tonnes, dd/mm vs mm/dd dates, ‘SKU-101’ vs ‘101’. These <b>inconsistent formats</b> must be standardised before adding them up (the deck’s step 2: ‘Standardize formats’). The other options are not data problems.", tag: "Collection & aggregation" },

    /* ---------- 31–40 : Approaches to analysis ---------- */
    { q: "31. Descriptive analytics helps to:",
      o: ["Summarize past performance", "Predict future events", "Recommend future actions", "Automate decision-making"], a: 0,
      e: "Descriptive analytics <b>summarises history</b> with averages, totals, percentages and dashboards (‘on-time fulfilment last month was 82%’). (b) is predictive, (c) is prescriptive, (d) is automated prescriptive/AI decisioning.", tag: "Analysis approaches" },
    { q: "32. Diagnostic analytics is used to:",
      o: ["Identify the reasons behind performance issues", "Forecast demand", "Automate replenishment", "Report inventory counts"], a: 0,
      e: "Diagnostic analytics asks <b>why</b> — using drill-down, correlation, comparison and root-cause analysis. Revision-deck example: late deliveries cluster on routes with frequent breakdowns → cause = weak preventive maintenance. Forecasting is predictive; reporting counts is descriptive.", tag: "Analysis approaches" },
    { q: "33. Predictive analytics relies on:",
      o: ["Historical data and statistical models", "Intuition", "Random sampling", "Manual calculations"], a: 0,
      e: "Predictive models (moving averages, exponential smoothing, regression, ARIMA, machine learning) learn patterns from <b>historical data</b> and project them forward. Intuition is not analytics; random sampling is a data-collection technique; manual calculation is just a method, not the basis.", tag: "Analysis approaches" },
    { q: "34. Regression analysis in supply chain analytics is used for:",
      o: ["Forecasting demand and cost trends", "Product labeling", "Quality inspection", "Barcode scanning"], a: 0,
      e: "<b>Regression</b> fits an equation linking an outcome to its drivers, e.g. Demand = 500 + 12 × (ad spend in ₹ ’000) or Freight cost = a + b × distance — used to forecast demand and cost trends. Labelling, inspection and scanning are physical operations.", tag: "Analysis approaches" },
    { q: "35. A key performance indicator (KPI) for transportation analysis is:",
      o: ["On-time delivery rate", "Employee training hours", "Product design quality", "Sales team size"], a: 0,
      e: "<b>On-time delivery (OTD) rate</b> = deliveries on time ÷ total deliveries × 100 — the headline transport KPI (others: cost per km/unit, transit time, damage rate). Training hours (HR), design quality (R&D) and sales team size (sales) are not transport KPIs.", tag: "Analysis approaches" },
    { q: "36. ABC analysis in inventory management helps to:",
      o: ["Prioritize items based on their value and importance", "Classify products alphabetically", "Track suppliers", "Improve marketing"], a: 0,
      e: "<b>ABC analysis</b> applies the Pareto (80/20) idea: A items ≈ 10–20% of SKUs but 70–80% of annual consumption value (tight control), B items middle, C items ≈ 50% of SKUs but only 5–10% of value (loose control). ‘ABC’ is <i>not</i> alphabetical — that is the classic trap.", tag: "Analysis approaches" },
    { q: "37. Which analytical technique helps identify process bottlenecks?",
      o: ["Process flow analysis", "SWOT analysis", "Competitor mapping", "Regression modeling"], a: 0,
      e: "<b>Process flow analysis</b> maps every step (receive → put-away → pick → pack → dispatch) with its time and capacity; the slowest step (lowest capacity) is the <b>bottleneck</b> — like the single billing counter in a college canteen. SWOT and competitor mapping are strategy tools; regression finds relationships, not flow constraints.", tag: "Analysis approaches" },
    { q: "38. Time series analysis is commonly used for:",
      o: ["Demand forecasting", "Supplier evaluation", "Employee assessment", "Price negotiation"], a: 0,
      e: "A <b>time series</b> is data recorded at regular intervals (daily sales, monthly shipments). Time-series analysis splits it into trend, seasonality, cycle and noise and projects it — the standard basis of <b>demand forecasting</b> (e.g. umbrella sales spiking every monsoon).", tag: "Analysis approaches" },
    { q: "39. Which visualization tool is often used in supply chain analytics?",
      o: ["Tableau", "Photoshop", "MS Paint", "Blender"], a: 0,
      e: "<b>Tableau</b> (like Power BI, Qlik) builds interactive dashboards from data. Photoshop and MS Paint are image editors; Blender is 3D-animation software — none of them connect to data.", tag: "Analysis approaches" },
    { q: "40. Root cause analysis helps to:",
      o: ["Identify underlying causes of supply chain disruptions", "Increase order quantity", "Design advertisements", "Expand supplier base"], a: 0,
      e: "<b>Root cause analysis (RCA)</b> — 5 Whys, fishbone (Ishikawa) diagram, Pareto of causes — digs below the symptom (late delivery) to the real cause (no preventive maintenance) so the fix is permanent. The other options are actions that may or may not follow, not the purpose of RCA.", tag: "Analysis approaches" },

    /* ---------- 41–50 : Integration and improvement strategies ---------- */
    { q: "41. Integrating functional analyses in supply chains helps to:",
      o: ["Gain a holistic view of performance", "Focus on one function only", "Reduce collaboration", "Increase data isolation"], a: 0,
      e: "Looking at procurement, inventory and transport findings <b>together</b> gives an end-to-end (<b>holistic</b>) picture and exposes trade-offs — e.g. a stockout caused by late suppliers + poor allocation + slow transfers. The other options describe silo thinking.", tag: "Integration & improvement" },
    { q: "42. Cross-functional data integration supports:",
      o: ["Unified performance metrics", "Departmental isolation", "Manual data entry", "Elimination of analytics"], a: 0,
      e: "When all functions share integrated data, everyone measures performance with the <b>same</b> definitions and numbers (e.g. one ‘perfect order rate’), so there is one version of the truth. Isolation, manual entry and dropping analytics are what integration removes.", tag: "Integration & improvement" },
    { q: "43. Improvement strategies are best developed based on:",
      o: ["Data-driven insights and analysis results", "Personal preferences", "Trial and error", "Random experimentation"], a: 0,
      e: "Module 1’s whole flow ends in ‘Developing improvement strategies <b>based on the results of data analyses</b>’. Preferences and trial-and-error are unstructured; even pilots in the deck are <i>planned</i> tests measured against a baseline, not random experiments.", tag: "Integration & improvement" },
    { q: "44. Benchmarking in supply chain performance analysis involves:",
      o: ["Comparing metrics with industry standards", "Copying competitors’ data", "Ignoring performance metrics", "Increasing lead times"], a: 0,
      e: "<b>Benchmarking</b> compares your KPIs (fill rate, inventory turns, cost/unit) with industry standards or best-in-class firms (e.g. SCOR metrics, Gartner Top 25) to find gaps. It is comparison and learning, not copying data (which may be illegal).", tag: "Integration & improvement" },
    { q: "45. Continuous improvement in logistics relies on:",
      o: ["Regular performance monitoring and data feedback loops", "One-time analysis", "Ignoring customer feedback", "Reducing data usage"], a: 0,
      e: "<b>Continuous improvement</b> (Kaizen, PDCA: Plan-Do-Check-Act) is a never-ending loop: measure → improve → measure again. It needs <b>regular monitoring and feedback</b>; a one-time study is the opposite of ‘continuous’.", tag: "Integration & improvement" },
    { q: "46. An example of a supply chain improvement initiative is:",
      o: ["Implementing just-in-time inventory systems", "Reducing data analytics tools", "Increasing paperwork", "Eliminating automation"], a: 0,
      e: "<b>Just-in-time (JIT)</b>, pioneered by Toyota, receives materials exactly when needed, cutting inventory and waste — a classic improvement initiative. The other three would make the supply chain worse.", tag: "Integration & improvement" },
    { q: "47. Performance dashboards help supply chain managers to:",
      o: ["Monitor KPIs and visualize trends", "Replace ERP systems", "Eliminate data reporting", "Slow down decision-making"], a: 0,
      e: "A <b>dashboard</b> is a one-screen visual of the key KPIs (OTD %, fill rate, inventory days) with trends and alerts — like a car dashboard. It reads data <i>from</i> ERP, it does not replace it, and it speeds up decisions.", tag: "Integration & improvement" },
    { q: "48. Which approach enhances collaboration between supply chain partners?",
      o: ["Data sharing and integration platforms", "Keeping data confidential", "Manual coordination only", "Isolated reporting"], a: 0,
      e: "Partners collaborate when they see the same data: supplier portals, EDI, CPFR (Collaborative Planning, Forecasting and Replenishment), VMI. Walmart’s Retail Link shares store sales with suppliers. Confidentiality and isolation block collaboration; manual coordination alone is slow.", tag: "Integration & improvement" },
    { q: "49. Scenario analysis in supply chain management is used to:",
      o: ["Evaluate the impact of different strategies under varied conditions", "Increase supplier count", "Design product packaging", "Replace analytics with intuition"], a: 0,
      e: "<b>Scenario analysis</b> asks ‘what if?’ — e.g. demand low (500) / normal (1,000) / high (1,500), or a port strike — and evaluates each strategy under each scenario so you never rely on a single forecast. The other options are unrelated.", tag: "Integration & improvement" },
    { q: "50. The ultimate objective of supply chain analytics is to:",
      o: ["Optimize performance and support strategic decision-making", "Collect as much data as possible without analysis", "Focus only on internal operations", "Replace all human workers"], a: 0,
      e: "Everything in Module 1 — functional data → collection & aggregation → analysis → improvement — serves one end: <b>better performance and better (strategic) decisions</b>. Hoarding data is useless, SCA looks across partners not just internally, and it supports rather than replaces people.", tag: "Integration & improvement" }
  ],

  partB: [
    { q: "1. A warehouse receives 5,000 units per month and ships 4,800 units per month. What is the average monthly inventory increase?",
      o: ["100 units", "200 units", "300 units", "500 units"], a: 1,
      e: "<b>Inventory balance:</b> Change in inventory = Inflow (receipts) − Outflow (shipments).<br>= 5,000 − 4,800 = <b>200 units per month</b>.<br>Interpretation: stock builds up by 200 units every month — after a year that is 2,400 extra units, a signal to cut orders or boost dispatches. (Like a water tank filling faster than it drains.)", tag: "Inventory flow" },
    { q: "2. A supplier’s lead time averages 10 days, and daily demand is 50 units. What is the average cycle stock?",
      o: ["250 units", "400 units", "500 units", "600 units"], a: 2,
      e: "<b>QB method:</b> Stock needed to cover the lead time = Daily demand × Lead time = d × L = 50 units/day × 10 days = <b>500 units</b>.<br>This quantity is strictly the <b>lead-time demand</b> (also the average pipeline / in-transit stock and the reorder point when there is no safety stock).<br>⚠ Textbook note: ‘average cycle stock’ is normally Q/2 (half the order lot). If the firm orders exactly 500 units each cycle, average cycle stock = 500/2 = 250 units (option a). The QB key uses d × L = 500 — write the formula you use in the exam. See Errata.", tag: "Lead-time stock" },
    { q: "3. If total transportation cost is ₹2,50,000 and total units delivered are 10,000, what is the average cost per unit?",
      o: ["₹20", "₹25", "₹30", "₹35"], a: 1,
      e: "<b>Cost per unit</b> = Total cost ÷ Total units = ₹2,50,000 ÷ 10,000 = <b>₹25 per unit</b>.<br>Interpretation: every unit delivered carries ₹25 of freight; this is the KPI used to benchmark carriers or routes (e.g. if a rival carrier quotes ₹22, switching saves ₹30,000 on 10,000 units).", tag: "Cost KPI" },
    { q: "4. A demand forecast error is calculated as: Forecast = 1200 units, Actual = 1000 units. What is the Forecast Error (%)?",
      o: ["10%", "15%", "20%", "25%"], a: 2,
      e: "<b>Forecast error %</b> = (Forecast − Actual) ÷ Actual × 100 = (1,200 − 1,000) ÷ 1,000 × 100 = 200 ÷ 1,000 × 100 = <b>20%</b>.<br>Sign tells direction: positive → <b>over-forecast</b> by 20% (200 extra units made/bought → excess stock). Note: the absolute percentage error |A − F| ÷ A gives the same 20%, and averaging it across periods gives MAPE. Divide by <b>Actual</b>, not by Forecast (200/1,200 = 16.7% is a trap).", tag: "Forecast error" },
    { q: "5. A supplier delivers 95% on time and has 5% delayed shipments. Out of 200 shipments, how many were delayed?",
      o: ["5", "8", "10", "15"], a: 2,
      e: "Delayed shipments = Total × Delay rate = 200 × 5% = 200 × 0.05 = <b>10 shipments</b>.<br>Check: on-time = 200 × 0.95 = 190; 190 + 10 = 200 ✔. Option (a) 5 confuses the percentage with the count.", tag: "Supplier KPI" },
    { q: "6. A company reduced its logistics cost from ₹12,00,000 to ₹9,60,000. What is the percentage reduction?",
      o: ["15%", "18%", "20%", "25%"], a: 2,
      e: "<b>% reduction</b> = (Old − New) ÷ Old × 100 = (12,00,000 − 9,60,000) ÷ 12,00,000 × 100 = 2,40,000 ÷ 12,00,000 × 100 = <b>20%</b>.<br>Trap: dividing by the new value (2,40,000 ÷ 9,60,000 = 25%, option d) is wrong — always divide by the starting (base) value.", tag: "% change" },
    { q: "7. In data aggregation, if five regions report demand as 100, 150, 200, 250, and 300 units respectively, the total demand is:",
      o: ["800 units", "900 units", "1000 units", "1050 units"], a: 1,
      e: "⚠ <b>The QB key (b) 900 is an arithmetic slip — the correct total is 1,000 units, option (c).</b><br>Aggregation by summation: 100 + 150 = 250; 250 + 200 = 450; 450 + 250 = 700; 700 + 300 = <b>1,000 units</b>.<br>Check: 5 regions × average 200 = 1,000 (the values form an arithmetic series: n × (first + last) ÷ 2 = 5 × (100 + 300) ÷ 2 = 1,000). The printed total would need one region to be 100 units lower. Before adding, an analyst must also confirm all five regions report in the same unit and period. In the exam, show the working and write 1,000. See Errata.", tag: "Aggregation" },
    { q: "8. If a product’s order fulfillment rate is 95% and total orders are 4,000, how many orders were not fulfilled?",
      o: ["100", "150", "180", "200"], a: 3,
      e: "Unfulfilled share = 100% − 95% = 5%.<br>Unfulfilled orders = 4,000 × 0.05 = <b>200 orders</b> (fulfilled = 3,800).<br>Interpretation: 200 disappointed customers per cycle — the gap analytics should attack (e.g. through better stock placement).", tag: "Fulfilment KPI" },
    { q: "9. A logistics analyst collects data from 8 warehouses, each holding 12,000 units. What is the aggregated inventory?",
      o: ["84,000 units", "90,000 units", "96,000 units", "1,00,000 units"], a: 2,
      e: "Aggregated inventory = Number of warehouses × Units per warehouse = 8 × 12,000 = <b>96,000 units</b>.<br>(84,000 = 7 × 12,000 is the off-by-one trap.)", tag: "Aggregation" },
    { q: "10. A firm improves its order accuracy from 92% to 97%. What is the improvement percentage in accuracy?",
      o: ["3%", "4%", "5%", "6%"], a: 2,
      e: "QB method (absolute change): 97% − 92% = <b>5 percentage points</b> → answer 5%.<br>Note: the <i>relative</i> improvement is (97 − 92) ÷ 92 × 100 = 5.43%. Another useful view: error rate fell from 8% to 3%, i.e. errors cut by 62.5%. Exam: answer 5 (percentage points) as keyed, and mention the distinction if writing. See Errata.", tag: "% change" }
  ],

  partC: [
    { q: "1. Explain how understanding functional activities and the relevance of datasets can help improve logistics and supply chain decision-making. Give one example of a dataset and how it supports a specific functional activity.",
      tag: "Functional data relevance",
      ans:
        "<h5>Introduction</h5>" +
        "<p><b>Supply chain analytics</b> is the use of data and analytical methods to improve supply chain decisions. Every supply chain is made of <b>functional activities</b> — procurement, production, inventory management, warehousing, transportation and order fulfilment / customer service. Each activity produces its own data: purchase orders, production logs, stock records, picking records, GPS trips, order and complaint records. The class deck calls understanding <i>which</i> of this data is genuinely relevant to performance ‘the starting point of supply chain analytics’.</p>" +
        "<h5>How understanding functions and data relevance improves decisions</h5>" +
        "<ol>" +
        "<li><b>Maps each decision to the right evidence.</b> Once we know which function produces which dataset, we know where to look: supplier delays → procurement data; late deliveries → transport data; stockouts → inventory data.</li>" +
        "<li><b>Separates signal from noise.</b> Operational systems generate huge volumes of data. Relevance checking keeps what actually explains performance (lead time, fill rate) and drops what does not (e.g. warehouse noise levels for a forecasting problem).</li>" +
        "<li><b>Defines the right KPIs.</b> Each function gets measurable indicators — on-time delivery for transport, order accuracy for warehousing, quality-cost-delivery for suppliers.</li>" +
        "<li><b>Replaces assumptions with evidence.</b> The revision deck’s key outcome: ‘evidence-based decisions instead of assumptions’. Datasets show how each activity performs and <i>where costs or delays arise</i>.</li>" +
        "<li><b>Saves effort and money.</b> Relevance is assessed <i>before</i> committing to deeper analysis, so analysts don’t waste time cleaning data that will never be used.</li>" +
        "<li><b>Reveals cross-functional links.</b> Knowing how datasets relate (supplier lead time ↔ inventory level ↔ customer service) lets managers see trade-offs instead of optimising one silo.</li>" +
        "</ol>" +
        "<table><tr><th>Functional activity</th><th>Relevant dataset</th><th>Decision supported</th></tr>" +
        "<tr><td>Procurement</td><td>Prices, supplier lead times, on-time %, defect rates</td><td>Supplier selection, contract negotiation</td></tr>" +
        "<tr><td>Inventory</td><td>SKU stock levels, reorder levels, demand history</td><td>When and how much to reorder</td></tr>" +
        "<tr><td>Warehousing</td><td>Space utilisation, picking times, order accuracy</td><td>Layout, staffing, slotting</td></tr>" +
        "<tr><td>Transportation</td><td>GPS trips, distances, fuel cost, delivery dates</td><td>Route and carrier choice, scheduling</td></tr>" +
        "<tr><td>Customer service</td><td>Order fill rate, complaints, returns</td><td>Service-level targets, stock placement</td></tr></table>" +
        "<h5>Example — transportation dataset</h5>" +
        "<p>A distributor collects a <b>transportation dataset</b> containing delivery dates (promised vs actual), route distances, fuel costs and travel times for every trip. Descriptive analysis shows overall on-time delivery is 90%, but grouping by route reveals that <b>Route R3 is repeatedly late</b> — on time in only 70% of 200 trips (60 late trips), with fuel cost per km 15% higher than other routes. The data therefore supports the <b>transportation-planning</b> activity: the company <b>revises the dispatch schedule</b> (leave before peak traffic) or <b>chooses a more efficient alternative route</b>, then tracks the same dataset to confirm on-time delivery rises.</p>" +
        "<h5>Everyday analogy</h5>" +
        "<p>A doctor does not order every test for every patient; for a fever she checks temperature and blood count, not an eye test. Similarly, a supply chain manager must pick the dataset that matches the function being diagnosed.</p>" +
        "<h5>Conclusion</h5>" +
        "<p>Understanding functional activities tells us <i>where</i> data comes from; judging dataset relevance tells us <i>which</i> data matters. Together they turn raw operational records into evidence for better, faster, cheaper supply chain decisions — the foundation for the collection, analysis and improvement steps that follow.</p>",
      pts: ["Defines supply chain analytics and lists the functional activities (procurement, production/inventory, warehousing, transportation, customer service)", "Each function generates its own data; relevance = data that actually explains performance", "Signal vs noise; assess relevance before deep analysis", "Right KPIs per function; evidence-based decisions instead of assumptions", "Cross-functional links/trade-offs become visible", "Concrete dataset example (e.g. transport data: delivery dates, distances, fuel cost, times → late route revised)", "Conclusion linking data relevance to better decisions"] },

    { q: "2. Discuss at least three strategies for collecting and aggregating data in a supply chain context. Highlight the advantages and potential challenges associated with each strategy.",
      tag: "Collection & aggregation",
      ans:
        "<h5>Introduction</h5>" +
        "<p><b>Data collection</b> is capturing data from the places where supply chain events happen; <b>data aggregation</b> is combining and summarising that data from many sources into a unified view at the level needed for decisions. Good collection and aggregation give managers one reliable picture of the supply chain.</p>" +
        "<h5>Strategy 1 — ERP systems (Enterprise Resource Planning)</h5>" +
        "<p>An ERP (e.g. SAP, Oracle) stores <b>integrated purchasing, sales, inventory, production and finance data</b> in one database, so a sales order automatically updates stock and accounts.</p>" +
        "<ul><li><span class='pill green'>Advantage</span> Central information — a single source of truth; better coordination among departments; standard reports.</li>" +
        "<li><span class='pill red'>Challenge</span> High cost of licences and implementation; integration difficulty with legacy systems and partners; long roll-out and training.</li></ul>" +
        "<h5>Strategy 2 — IoT sensors and RFID</h5>" +
        "<p>GPS trackers, temperature loggers, RFID tags and smart shelves capture <b>real-time location, temperature and stock movement</b> automatically.</p>" +
        "<ul><li><span class='pill green'>Advantage</span> Real-time visibility and faster response (e.g. a vaccine shipment alarm when temperature rises); no manual entry errors.</li>" +
        "<li><span class='pill red'>Challenge</span> Equipment cost (tags, readers, sensors); connectivity gaps on highways or in remote areas; data security and huge data volumes.</li></ul>" +
        "<h5>Strategy 3 — Partner data sharing</h5>" +
        "<p>Suppliers, warehouses (3PLs) and carriers share data through EDI, portals or APIs — e.g. Walmart’s Retail Link shares store sales with suppliers.</p>" +
        "<ul><li><span class='pill green'>Advantage</span> End-to-end visibility beyond the firm’s own walls; supports collaborative forecasting and reduces the bullwhip effect.</li>" +
        "<li><span class='pill red'>Challenge</span> Different formats and quality across partners; confidentiality and trust concerns about sharing sensitive data.</li></ul>" +
        "<h5>(Additional) Strategy 4 — Transactional and manual sources</h5>" +
        "<p>POS scanners, barcode scans, market surveys and manual logs. <span class='pill green'>Advantage</span> cheap and widely available; <span class='pill red'>Challenge</span> delays and human errors in manual entry.</p>" +
        "<table><tr><th>Strategy</th><th>What it collects</th><th>Advantage</th><th>Challenge</th></tr>" +
        "<tr><td>ERP</td><td>Purchasing, sales, inventory, production</td><td>Central info, coordination</td><td>Cost, integration difficulty</td></tr>" +
        "<tr><td>IoT & RFID</td><td>Location, temperature, stock movement</td><td>Visibility, fast response</td><td>Equipment cost, connectivity, security</td></tr>" +
        "<tr><td>Partner sharing</td><td>Supplier, warehouse, carrier data</td><td>End-to-end visibility</td><td>Format, quality, confidentiality</td></tr></table>" +
        "<h5>How aggregation is done in practice</h5>" +
        "<p>Following the class deck: (1) <b>Identify sources</b> — ERP, WMS, TMS, manual logs; (2) <b>Standardise formats</b> — units, timeframes, definitions; (3) <b>Aggregate thoughtfully</b> — roll up transactions to the decision level without losing meaning; (4) <b>Validate and govern</b> — check completeness and accuracy and assign data owners. Example: sales, warehouse inventory and supplier deliveries are combined into <b>one dashboard</b> after standardising units, removing duplicates, correcting errors and aligning dates and product IDs. Five regions reporting 100, 150, 200, 250 and 300 units aggregate to 1,000 units (100 + 150 + 200 + 250 + 300) only after confirming they all report weekly, in units (not cases).</p>" +
        "<h5>Everyday analogy</h5>" +
        "<p>Planning a family wedding: one shared Google Sheet (ERP), live location of the caterer’s van (IoT) and the decorator sending his checklist (partner sharing). The sheet only works if everyone writes quantities the same way.</p>" +
        "<h5>Conclusion</h5>" +
        "<p>ERP gives an integrated internal backbone, IoT/RFID give real-time physical visibility, and partner sharing extends visibility across the chain. Each has costs and risks, so firms combine them and invest in standardisation and data governance to aggregate the data into a trustworthy single view.</p>",
      pts: ["Define data collection and data aggregation", "Strategy 1: ERP — integrated data; advantage central info/coordination; challenge cost/integration", "Strategy 2: IoT sensors & RFID — real-time; advantage visibility/fast response; challenge equipment cost, connectivity, security", "Strategy 3: Partner data sharing — advantage end-to-end visibility; challenge format, quality, confidentiality", "Aggregation steps: identify sources → standardise → aggregate → validate & govern", "Practical example: one dashboard after removing duplicates, aligning dates/IDs/units", "Balanced conclusion"] },

    { q: "3. Describe two approaches to analyzing functional data in logistics and supply chain management. Illustrate your answer with an example of how each approach can identify performance gaps.",
      tag: "Analysis approaches",
      ans:
        "<h5>Introduction</h5>" +
        "<p>Once functional data is collected, it must be analysed to find <b>performance gaps</b> — the difference between actual performance and a target or benchmark. Two complementary approaches emphasised in the revision deck are <b>descriptive analytics</b> (what happened) and <b>diagnostic analytics</b> (why it happened). Used together, they first <i>identify</i> a gap and then <i>explain</i> its underlying cause.</p>" +
        "<h5>Approach 1 — Descriptive analytics</h5>" +
        "<ul><li><b>Purpose:</b> summarise historical performance and establish a baseline.</li>" +
        "<li><b>Tools:</b> averages, totals, percentages, trends, KPI dashboards (Tableau / Power BI), charts.</li>" +
        "<li><b>Typical KPIs:</b> on-time fulfilment %, order accuracy, inventory turnover, cost per unit, fill rate.</li></ul>" +
        "<p><b>Example (warehouse):</b> Last quarter the warehouse shipped 10,000 orders and 8,200 were on time. On-time fulfilment = 8,200 ÷ 10,000 × 100 = <b>82%</b> against a <b>95% target</b>. Descriptive analysis reveals a <b>13-percentage-point gap</b> (1,300 orders below target). It tells us <i>that</i> there is a problem and how big it is.</p>" +
        "<h5>Approach 2 — Diagnostic analytics</h5>" +
        "<ul><li><b>Purpose:</b> explain <i>why</i> the gap exists.</li>" +
        "<li><b>Tools:</b> drill-down (by route, shift, SKU, supplier), correlation, comparison across groups, root-cause analysis (5 Whys, fishbone diagram, Pareto of causes).</li></ul>" +
        "<p><b>Example (fleet):</b> Drilling the late orders down by route shows they <b>cluster on routes whose trucks have frequent breakdowns</b>; breakdowns correlate strongly with vehicles that missed scheduled servicing. The root cause is <b>weak preventive maintenance</b>, not warehouse picking. The improvement is therefore a maintenance schedule, not more pickers.</p>" +
        "<table><tr><th></th><th>Descriptive</th><th>Diagnostic</th></tr>" +
        "<tr><td>Question</td><td>What happened?</td><td>Why did it happen?</td></tr>" +
        "<tr><td>Methods</td><td>Averages, totals, %, dashboards</td><td>Drill-down, correlation, comparison, RCA</td></tr>" +
        "<tr><td>Output</td><td>Size of the gap (82% vs 95%)</td><td>Cause of the gap (poor maintenance)</td></tr></table>" +
        "<h5>Related framing in the class deck</h5>" +
        "<p>The Module 1 deck also describes analysis in two layers: <b>analyse within functions</b> (examine each dataset on its own terms, apply descriptive statistics for baselines, surface patterns, outliers and gaps) and <b>integrate across functions</b> (connect procurement, production and logistics findings, build an end-to-end view, identify trade-offs). Within-function analysis is mostly descriptive; cross-function integration is often how the diagnostic ‘why’ is found — e.g. the transport delay above is really a maintenance (asset-management) issue.</p>" +
        "<h5>Everyday analogy</h5>" +
        "<p>A thermometer showing 102°F is descriptive — you have a fever (the gap). The doctor’s blood test finding an infection is diagnostic — the cause. You need both before choosing the medicine.</p>" +
        "<h5>Conclusion</h5>" +
        "<p>Descriptive analytics measures performance and spots the gap; diagnostic analytics traces it to its root cause. Together they turn functional data into a precise problem statement, on which predictive and prescriptive analytics and improvement strategies can then be built.</p>",
      pts: ["Define performance gap (actual vs target/benchmark)", "Approach 1: Descriptive analytics — summarises history using averages, totals, %, dashboards", "Descriptive example with numbers (82% on-time vs 95% target = 13-point gap)", "Approach 2: Diagnostic analytics — drill-down, correlation, comparison, root-cause analysis", "Diagnostic example (delays cluster on routes with breakdowns → weak preventive maintenance)", "Comparison table; within-function vs across-function framing", "Conclusion: identify gap, then cause, then act"] },

    { q: "4. Explain the process of integrating results from different functional analyses (e.g., procurement, inventory, transportation) to provide a holistic understanding of supply chain performance. Support your answer with a brief numerical or scenario-based example.",
      tag: "Integration",
      ans:
        "<h5>Introduction</h5>" +
        "<p>Each function can analyse its own data, but a supply chain problem rarely has a single-function cause. <b>Integrating functional analyses</b> means linking the results of procurement, inventory, warehousing and transportation analyses so managers see <b>end-to-end (holistic) performance</b>, cross-functional causes and trade-offs between functions.</p>" +
        "<h5>The integration process (revision deck)</h5>" +
        "<ol>" +
        "<li><b>Collect</b> data from each functional department — purchase orders and supplier deliveries (procurement), stock by location (inventory), transfer and delivery times (transportation).</li>" +
        "<li><b>Standardise</b> product codes, time periods, units and measures, so ‘SKU-17, week 32, units’ means the same in every dataset.</li>" +
        "<li><b>Analyse and link</b> — study each function separately, then look for relationships between them (does late supply coincide with stockouts? does long transfer time worsen them?).</li>" +
        "<li><b>Improve and monitor</b> — coordinate actions across functions and track their impact on shared KPIs (fill rate, cost, on-time delivery) through a common dashboard.</li>" +
        "</ol>" +
        "<h5>Scenario-based numerical example</h5>" +
        "<table><tr><th>Functional analysis</th><th>Finding on its own</th></tr>" +
        "<tr><td>Procurement</td><td>20% of supplier orders arrive late (e.g. 10 of 50 orders).</td></tr>" +
        "<tr><td>Inventory</td><td>Warehouse A holds 1,000 excess units; Warehouse B has only 100 units against demand of 300 → shortfall of 300 − 100 = 200 units.</td></tr>" +
        "<tr><td>Transportation</td><td>Transfers between warehouses take 3 days.</td></tr></table>" +
        "<p>Viewed separately, each department sees a modest problem. <b>Integrated</b>, the picture is clear: B’s stockout is caused by <b>late supplier deliveries</b> combined with <b>poor allocation</b> of stock between warehouses and <b>slow transfers</b> — while the company actually owns enough stock in total (1,000 + 100 = 1,100 units versus combined need).</p>" +
        "<p><b>Coordinated fix:</b> (i) supplier scheduling — agree firm delivery slots and penalties to cut the 20% late rate; (ii) redistribution — transfer 200 units from A to B, so B has 100 + 200 = 300 units = demand, and A still has 800 excess units; (iii) faster transfers — e.g. a 1-day milk-run instead of 3 days. If the margin is ₹150 per unit, preventing the 200-unit stockout protects 200 × ₹150 = <b>₹30,000</b> of profit without buying a single new unit.</p>" +
        "<h5>Benefits of integration</h5>" +
        "<ul><li>Finds cross-functional root causes that silo analysis misses.</li><li>Exposes trade-offs (cheaper supplier vs more stockouts; fewer warehouses vs longer delivery).</li><li>Creates unified KPIs and one version of the truth.</li><li>Leads to coordinated, not conflicting, actions.</li></ul>" +
        "<h5>Everyday analogy</h5>" +
        "<p>A cricket team losing matches: batting stats, bowling stats and fielding stats each look ‘okay’, but combined they show that dropped catches (fielding) let opponents score the runs that bowlers are blamed for. Only the integrated scorecard shows the real problem.</p>" +
        "<h5>Conclusion</h5>" +
        "<p>Integration follows collect → standardise → analyse and link → improve and monitor. It converts separate functional reports into a holistic diagnosis, as the warehouse example shows: one stockout, three contributing functions, and one coordinated solution.</p>",
      pts: ["Meaning of integration and holistic / end-to-end view", "Step 1 Collect data from each function", "Step 2 Standardise codes, periods, units, measures", "Step 3 Analyse each function, then link relationships between them", "Step 4 Improve and monitor with coordinated actions and shared KPIs", "Numerical scenario: 20% late supplier orders; A 1,000 excess, B 100 vs 300; 3-day transfers", "Coordinated fix: supplier scheduling + redistribution (200 units) + faster transfers", "Benefits: cross-functional root cause, trade-offs, unified metrics"] },

    { q: "5. Suppose a warehouse experiences high stockouts despite high inventory levels in other locations. Using data analysis results, propose at least two improvement strategies to optimize inventory management and reduce stockouts.",
      tag: "Improvement strategies",
      ans:
        "<h5>Introduction — what the data is telling us</h5>" +
        "<p>Stockouts at one warehouse while others hold surplus is an <b>inventory imbalance</b> (a distribution problem), not a shortage of total stock. Data analysis — stock by location, demand by location, transfer lead times — shows the stock is in the wrong place at the wrong time. Example data: Warehouse A has 1,000 excess units; Warehouse B has 100 units against demand of 300; B’s daily demand is 40 units and replenishment lead time is 5 days.</p>" +
        "<h5>Strategy 1 — Redistribute inventory (lateral transshipment)</h5>" +
        "<ul><li>Use current stock, forecasts and transfer lead times at each site to move surplus from overstocked to understocked warehouses.</li>" +
        "<li>Respect each site’s own <b>safety stock</b>, the transfer <b>cost</b> and <b>timing</b> (stock must arrive before B runs out).</li>" +
        "<li><b>Numerical:</b> moving 200 units from A to B gives B 100 + 200 = 300 units, covering the 300-unit demand <b>without any new purchase</b>; A keeps 800 units — still well above its needs.</li></ul>" +
        "<h5>Strategy 2 — Improve forecasting and set location-specific reorder policy</h5>" +
        "<ul><li>Forecast demand <b>per warehouse</b> (not just company-wide) using time-series data, seasonality and promotions.</li>" +
        "<li>Set a <b>reorder point (ROP)</b> and <b>safety stock</b> for each location: ROP = daily demand × lead time + safety stock.</li>" +
        "<li><b>Numerical:</b> for B, ROP = 40 units/day × 5 days = <b>200 units</b>, plus safety stock if demand is variable. With σ<sub>d</sub> = 10 units/day and 95% service (z = 1.65): SS = 1.65 × 10 × √5 ≈ 37 units → ROP ≈ 237 units. B should reorder as soon as stock falls to about 237 — it was waiting until it ran out.</li></ul>" +
        "<h5>Strategy 3 — Real-time inventory visibility</h5>" +
        "<ul><li>A <b>central system</b> (ERP/WMS with dashboards, RFID/barcode updates) showing stock across all warehouses in real time.</li>" +
        "<li>Alerts when any site falls below ROP and automatically suggests which site can transfer stock.</li>" +
        "<li>Prevents ‘we didn’t know A had stock’ situations; supports inventory pooling across locations.</li></ul>" +
        "<h5>Supporting strategies</h5>" +
        "<ul><li><b>ABC analysis</b> — tight, frequent review for A-class items that cause the costliest stockouts.</li>" +
        "<li><b>Supplier scheduling</b> — reduce late deliveries (lead-time variability) so less safety stock is needed.</li>" +
        "<li><b>Pilot and measure</b> — trial the new ROP at B for one month, compare stockout rate with the baseline, then scale to all sites (deck: prioritise → design → pilot & measure → scale & institutionalise).</li></ul>" +
        "<table><tr><th>Strategy</th><th>Data used</th><th>Expected result</th></tr>" +
        "<tr><td>Redistribution</td><td>Stock & demand by site, transfer time</td><td>Immediate stockout relief, no new purchase</td></tr>" +
        "<tr><td>Forecast + location ROP/SS</td><td>Demand history, lead time, variability</td><td>Timely reorders, fewer future stockouts</td></tr>" +
        "<tr><td>Real-time visibility</td><td>Live stock from ERP/WMS/RFID</td><td>Early warning, pooled inventory</td></tr></table>" +
        "<h5>Everyday analogy</h5>" +
        "<p>Your kitchen has no sugar but your neighbour’s house (same family) has 5 kg extra. Instead of buying more, you borrow (redistribute), you note how fast sugar is used and buy before it finishes (reorder point), and you keep a shared family list of what is in each house (visibility).</p>" +
        "<h5>Conclusion</h5>" +
        "<p>Because the data shows an imbalance rather than a shortage, the fix is smarter placement and timing of existing stock: redistribute now, set location-specific ROP and safety stock for the future, and give everyone real-time visibility so the imbalance does not recur — reducing stockouts and excess inventory at the same time.</p>",
      pts: ["Diagnoses the problem as an inventory imbalance/distribution issue (not total shortage), using data", "Strategy 1: Redistribute inventory using stock, forecasts, transfer lead times; respect safety stock, cost, timing", "Numerical: move 200 units A → B covers 300 demand without new purchase", "Strategy 2: Better forecasting + location-specific reorder point and safety stock", "ROP = 40 × 5 = 200 units (+ safety stock if variability is high)", "Strategy 3: Real-time visibility through a central system across warehouses", "Supporting ideas: ABC, supplier reliability, pilot & measure", "Conclusion"] }
  ]
};
