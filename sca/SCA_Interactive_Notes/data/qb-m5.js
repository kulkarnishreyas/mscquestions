/* Question bank – Module 5: Supply Chain Network Design Analytics (OLMDS609)
   partA = 50 MCQs, partB = 10 numericals, partC = 5 descriptive. Order and numbering as printed in the QB. */
window.QUIZ_DATA = {
  partA: [
    { q: "1. What is the main objective of Supply Chain Network Design (SCND)?",
      o: ["Maximizing production lead time", "Minimizing total supply chain cost while meeting service levels", "Increasing transportation distance", "Reducing product diversity"], a: 1,
      e: "Network design decides how many plants/warehouses to have, where, how big, and which customers each serves, so that <b>total landed cost</b> (production + warehousing + transport + inventory) is lowest <i>subject to</i> a required service level. Longer lead times (a) and longer distances (c) are things we try to <i>reduce</i>; product diversity (d) is a marketing decision. Analogy: Swiggy choosing dark-store sites so delivery stays under 10–15 minutes at the lowest rent + rider cost.", tag: "SCND objective" },
    { q: "2. The value of supply chain network modeling lies primarily in:",
      o: ["Estimating supplier behavior", "Supporting data-driven strategic decisions", "Minimizing customer satisfaction", "Increasing manual intervention"], a: 1,
      e: "A network model converts a gut-feel question (“should we open a DC in Nagpur?”) into a quantified answer by evaluating thousands of configurations with real cost and demand data. It is a <b>strategic decision-support</b> tool. It does not predict supplier behaviour (a), we never want to cut satisfaction (c), and the whole point is to reduce manual guesswork (d).", tag: "Value of modeling" },
    { q: "3. The center of gravity model helps determine:",
      o: ["Optimal product mix", "Best facility location based on weighted distances", "Optimal pricing policy", "Customer preferences"], a: 1,
      e: "The centre-of-gravity (COG) model finds the point whose coordinates are the <b>demand-weighted average</b> of customer coordinates, i.e. a location that keeps volume × distance low. Product mix (a) is an LP production problem, pricing (c) is revenue management, and preferences (d) come from market research.", tag: "Center of gravity" },
    { q: "4. The distance-based approach in facility location focuses on minimizing:",
      o: ["Supplier distance", "Transportation cost or distance to customers", "Production cycle time", "Employee turnover"], a: 1,
      e: "The distance-based (p-median style) model picks sites from a candidate list to minimise the <b>demand-weighted distance to customers</b> — distance being a proxy for outbound transport cost and delivery time. Supplier distance (a) is only an inbound concern; cycle time (c) and turnover (d) are not location objectives.", tag: "Distance-based location" },
    { q: "5. Sensitivity analysis in supply chain modeling is used to:",
      o: ["Test the impact of changing key parameters", "Eliminate variability", "Increase complexity", "Forecast demand"], a: 0,
      e: "Sensitivity (what-if) analysis re-runs the model while changing one input — demand, fuel rate, rent, service radius — and watches how the optimal design and cost change. It does not remove variability (b), it is not meant to add complexity (c), and forecasting (d) is a separate input-generation step.", tag: "Sensitivity analysis" },
    { q: "6. When adding capacity to a supply chain model, we primarily aim to:",
      o: ["Limit output", "Reduce flexibility", "Meet future demand efficiently", "Increase transportation distance"], a: 2,
      e: "Capacity in the model (capacity constraints and capacity-expansion options) ensures every facility’s throughput limit is respected and that the network can <b>serve current and future demand</b> at least cost. Limiting output (a) is a side effect, not the aim; reducing flexibility (b) or increasing distance (d) are undesirable.", tag: "Capacity" },
    { q: "7. Outbound transportation in network design refers to:",
      o: ["Movement of raw materials to suppliers", "Shipment of finished goods to customers", "Internal production flow", "Reverse logistics"], a: 1,
      e: "Outbound = goods leaving the network’s facilities (plants or DCs) toward <b>customers</b>. Inbound is supplier/plant → DC; internal flow (c) is intra-plant; reverse logistics (d) is returns flowing back. Analogy: a Big Basket van going from the warehouse to your house is outbound.", tag: "Outbound transport" },
    { q: "8. Facility fixed cost refers to:",
      o: ["Cost that varies with output", "Cost of building or leasing a facility", "Transportation fuel cost", "Packaging expenses"], a: 1,
      e: "A fixed cost is incurred just because the facility is <b>open</b> — rent/lease or depreciation on construction, base staff, security, IT, utilities — regardless of how many units pass through. (a) describes a variable cost; fuel (c) and packaging (d) are volume-driven.", tag: "Fixed cost" },
    { q: "9. Facility variable cost depends on:",
      o: ["Customer location", "Volume of goods handled", "Inflation rate", "Facility age"], a: 1,
      e: "Variable (throughput/handling) cost = cost per unit × units handled — picking, packing, labour hours, consumables. It rises with <b>volume</b>. Customer location (a) affects transport cost, not facility variable cost; inflation (c) and age (d) only shift rates over time.", tag: "Variable cost" },
    { q: "10. A baseline model in network design represents:",
      o: ["Current or existing network configuration", "Hypothetical best-case scenario", "Random model output", "Supplier database"], a: 0,
      e: "The baseline is a model of <b>today’s network as it actually runs</b> — current facilities, current customer assignments, current flows and costs. It is validated against the accounting figures (it should reproduce actual cost within a few percent). The best case (b) is the optimised scenario, not the baseline.", tag: "Baseline" },
    { q: "11. An optimal baseline represents:",
      o: ["Minimum viable configuration", "The most cost-effective and service-efficient network design", "Current inefficiency", "High-cost strategy"], a: 1,
      e: "The optimal baseline keeps the <b>same facilities</b> as today but lets the optimiser re-assign customers and flows in the best way. It is the most cost-efficient version of the existing footprint and becomes the fair benchmark for all future scenarios. The gap baseline − optimal baseline shows current inefficiency (c), but the optimal baseline itself is not the inefficiency.", tag: "Optimal baseline" },
    { q: "12. A three-echelon supply chain typically consists of:",
      o: ["Supplier–Manufacturer–Customer", "Supplier–Distributor–Retailer–Customer", "Manufacturer–Warehouse–Customer", "Supplier–Warehouse–Distributor"], a: 0,
      e: "An echelon is a tier/stage. A three-echelon chain has three tiers of nodes; the QB key takes them as Supplier → Manufacturer → Customer. (b) has four tiers; (d) leaves out the customer. ⚠ Note: in the network-design textbook (Watson et al.) the “three-echelon model” is <b>Plant → Warehouse/DC → Customer</b>, which is option (c). Both (a) and (c) are three-tier chains; follow the key (a) in the exam but be ready to justify (c). See Errata.", tag: "Three-echelon" },
    { q: "13. Multi-echelon modeling helps in:",
      o: ["Simplifying the network", "Analyzing multiple levels of material flow", "Reducing network complexity", "Ignoring demand variations"], a: 1,
      e: "Multi-echelon models represent several stages at once (plant → DC → store → customer), so you can study <b>flows and costs across all levels together</b> and avoid optimising one tier at the expense of another. They make the model more complex, not simpler (a, c), and they still need demand data (d).", tag: "Multi-echelon" },
    { q: "14. A multi-product, multi-site model is designed to:",
      o: ["Manage a single product line", "Optimize sourcing and production across several plants", "Minimize production capacity", "Focus only on one supplier"], a: 1,
      e: "With many products and several plants, the model decides <b>which plant makes which product for which DC/customer</b> (production sourcing), respecting each plant’s capability and capacity. Example: Asian Paints deciding which of its plants should make which paint range for each region. (a) and (d) are single-item/single-source views; minimising capacity (c) is not the goal.", tag: "Multi-product, multi-site" },
    { q: "15. Multi-objective optimization aims to:",
      o: ["Focus on a single performance measure", "Balance conflicting goals like cost and service level", "Ignore trade-offs", "Reduce product range"], a: 1,
      e: "Real network decisions have several goals that fight each other — lower cost, faster service, lower CO₂, higher resilience. Multi-objective optimisation finds <b>balanced (Pareto-efficient) compromises</b>. (a) is single-objective; (c) is the opposite of what it does; (d) is unrelated.", tag: "Multi-objective" },
    { q: "16. In network design, the art of modeling refers to:",
      o: ["Using creative assumptions to simplify complex systems", "Building the most complicated model", "Avoiding mathematical techniques", "Ignoring constraints"], a: 0,
      e: "The “art” is judgement: deciding what to include, what to leave out, how to aggregate data and which reasonable assumptions keep the model <b>simple enough to solve and explain, yet accurate enough to trust</b>. Maximum complexity (b), avoiding maths (c) and dropping real constraints (d) are all bad practice.", tag: "Art of modeling" },
    { q: "17. Data aggregation in network design helps to:",
      o: ["Reduce data volume while retaining analytical accuracy", "Increase model detail", "Eliminate data redundancy only", "Collect raw data"], a: 0,
      e: "Aggregation groups thousands of customers into a few hundred demand zones (e.g. by PIN-code prefix or city) and thousands of SKUs into product families. The model becomes solvable and less noisy, and studies show the cost error is tiny. It reduces detail (not b), does much more than de-duplication (c), and happens after data collection (d).", tag: "Data aggregation" },
    { q: "18. A center of gravity approach is based on:",
      o: ["Transportation cost minimization", "Demand-weighted average location", "Supplier preference", "Production scheduling"], a: 1,
      e: "COG coordinates are X* = Σwᵢxᵢ / Σwᵢ and Y* = Σwᵢyᵢ / Σwᵢ — a <b>demand-weighted average</b> of locations. Its motivation is transport-cost reduction (a), but the method itself is the weighted average and it does not exactly minimise cost (the true minimiser of weighted straight-line distance needs Weiszfeld iterations). (c) and (d) are irrelevant.", tag: "Center of gravity" },
    { q: "19. Sensitivity analysis helps decision-makers to:",
      o: ["Understand model robustness", "Ignore uncertain parameters", "Fix all costs as constants", "Increase random errors"], a: 0,
      e: "If the recommended network stays the same when fuel cost ±20 % or demand ±15 %, the decision is <b>robust</b>; if it flips, managers know which input needs better data or a hedge. It does the opposite of ignoring uncertainty (b) or freezing costs (c).", tag: "Sensitivity analysis" },
    { q: "20. Facility location models often use:",
      o: ["Linear programming", "Random sampling", "Decision trees", "Neural networks"], a: 0,
      e: "Facility location is formulated as an optimisation model — strictly a <b>mixed-integer linear program (MILP)</b>: linear objective and constraints plus 0/1 open/close variables. Among the options, linear programming is the right family. Random sampling (b), decision trees (c) and neural nets (d) are statistical/ML tools, not location optimisers.", tag: "LP / MIP" },
    { q: "21. The value of modeling in supply chains is most evident when:",
      o: ["Network changes are costly", "Managers rely only on intuition", "There is limited data", "Strategic trade-offs need evaluation"], a: 3,
      e: "Modeling shines when there are <b>trade-offs</b> to quantify — more DCs = better service but higher fixed cost; one big plant = scale economies but longer hauls. (a) is also a reason modeling is valuable (mistakes are expensive), but the key picks (d) as the core idea. (b) and (c) are situations where modeling is weak or absent.", tag: "Value of modeling" },
    { q: "22. Adding capacity constraints in a model ensures:",
      o: ["Realistic resource limitations", "Infinite supply", "Zero production cost", "Fixed output"], a: 0,
      e: "Without capacity limits the model may send all demand to the single cheapest facility, which is physically impossible. Constraints such as Σᵢ dᵢYᵢⱼ ≤ Capⱼ make the solution <b>realistic</b>. They remove infinite supply (b), have nothing to do with zero cost (c), and do not freeze output (d).", tag: "Capacity" },
    { q: "23. Outbound transportation cost depends mainly on:",
      o: ["Demand volume and distance", "Manufacturing method", "Raw material type", "Supplier location only"], a: 0,
      e: "Outbound cost ≈ rate (₹ per unit-km) × <b>distance</b> × <b>volume</b> shipped (adjusted for mode — FTL, LTL, parcel). Manufacturing method (b) and raw material (c) affect production cost; supplier location (d) affects inbound cost.", tag: "Outbound transport" },
    { q: "24. A model that includes fixed and variable costs gives:",
      o: ["A more realistic total cost structure", "Only fixed cost estimates", "Only transportation analysis", "Only qualitative output"], a: 0,
      e: "Total cost = Σ fixed cost of open sites + Σ variable cost × throughput + transport. Including both reveals the real trade-off (a new DC adds fixed cost but saves transport). The other options describe partial pictures.", tag: "Fixed + variable" },
    { q: "25. Baseline vs. optimal comparison helps identify:",
      o: ["Potential improvement opportunities", "System errors", "Input data issues", "Only cost components"], a: 0,
      e: "Baseline (actual) − optimal = the savings available just by re-routing/re-assigning (and, further, by redesign). That gap is the <b>improvement opportunity</b>. Validation of the baseline may reveal data issues (c), but that is a by-product, not the purpose of the comparison.", tag: "Baseline vs optimal" },
    { q: "26. Three-echelon networks generally reduce:",
      o: ["Flexibility", "Delivery time", "Complexity in material flow", "Inventory optimization"], a: 1,
      e: "Placing an intermediate tier of warehouses/DCs close to customers lets plants ship in bulk to DCs and DCs deliver quickly to customers, so <b>delivery time to customers falls</b>. A third echelon adds complexity (not c) and usually adds flexibility (not a). ⚠ This is a generalisation — adding an echelon adds handling steps; the speed gain comes from DCs being near customers (see Errata).", tag: "Three-echelon" },
    { q: "27. Multi-site sourcing allows:",
      o: ["Single-point failure", "Risk diversification and cost balance", "Supplier monopoly", "Reduced flexibility"], a: 1,
      e: "Making/sourcing a product at more than one site spreads risk (a flood at one plant doesn’t stop supply) and lets the model balance cheaper-but-far vs dearer-but-near production. It removes single-point failure (a) and monopoly power (c), and adds flexibility (d). Example: H&M dual sourcing between Asia and Europe.", tag: "Multi-site sourcing" },
    { q: "28. Multi-objective optimization uses:",
      o: ["Weighted-sum or goal programming techniques", "Regression models only", "Simple random sampling", "Decision trees"], a: 0,
      e: "Standard MOO methods: <b>weighted sum</b> (combine normalised objectives with weights), <b>goal programming</b> (minimise deviations from targets), ε-constraint (optimise one objective while bounding the other) and Pareto-front generation. Regression (b), sampling (c) and decision trees (d) are not MOO solvers.", tag: "Multi-objective" },
    { q: "29. Sensitivity analysis tests the model’s:",
      o: ["Stability against parameter variations", "Database quality", "Input redundancy", "Visualization efficiency"], a: 0,
      e: "It checks whether the optimal answer is <b>stable</b> when parameters move. Data quality (b) is checked during baseline validation; redundancy (c) and visualisation (d) are unrelated.", tag: "Sensitivity analysis" },
    { q: "30. Data aggregation levels depend on:",
      o: ["The purpose and scope of analysis", "Data format", "Supplier preference", "Market demand"], a: 0,
      e: "A national DC-location study can aggregate customers to 3-digit PIN zones and SKUs to families; a city last-mile study needs street-level detail. The <b>question being answered</b> dictates the right granularity — not file format (b), suppliers (c) or demand levels (d).", tag: "Data aggregation" },
    { q: "31. The center of gravity model assumes:",
      o: ["Linear transportation costs", "Constant demand", "Negligible fixed costs", "Equal customer weights"], a: 0,
      e: "COG assumes transport cost is <b>linear</b> — proportional to volume × straight-line distance, with the same rate in every direction. Customers are weighted by their volume, so (d) is wrong. Demand is a single static number per customer, but “constant demand” (b) is not the defining assumption. ⚠ COG also ignores fixed costs, so (c) is partly true too (see Errata).", tag: "Center of gravity" },
    { q: "32. Network design models are often used to decide:",
      o: ["Where to locate facilities", "When to change marketing strategy", "How to design product packaging", "How to train employees"], a: 0,
      e: "Core network-design outputs: number, <b>location</b>, size and role of facilities, plus flows. Marketing (b), packaging (c) and training (d) are other functions’ decisions.", tag: "SCND decisions" },
    { q: "33. A service level constraint ensures:",
      o: ["Minimum satisfaction threshold is achieved", "Maximum cost reduction", "Reduced demand forecasting", "Increased data volume"], a: 0,
      e: "Example: “at least 90 % of demand must be within 300 km (next-day truck) of a DC”. The constraint forces the cost-minimising model to respect a <b>minimum service threshold</b>; it usually <i>raises</i> cost rather than maximising cost reduction (b).", tag: "Service level" },
    { q: "34. Adding outbound transportation to models increases:",
      o: ["Complexity and realism", "Simplicity", "Cost uncertainty only", "Model redundancy"], a: 0,
      e: "Replacing plain distance with real ₹ rates by lane and mode makes the model more <b>realistic</b> and also more <b>complex</b> (more data, more cost terms). It does not simplify (b) or merely add uncertainty (c).", tag: "Outbound transport" },
    { q: "35. A multi-product model allows:",
      o: ["Product interdependency to be ignored", "Shared capacity and transportation cost modeling", "Elimination of cost constraints", "Single-line optimization"], a: 1,
      e: "Products share plant lines, warehouse space and trucks. A multi-product model captures this <b>shared capacity</b> and product-specific costs/rates. Ignoring interdependency (a) and single-line focus (d) are what single-product models do.", tag: "Multi-product" },
    { q: "36. Multi-objective trade-offs often occur between:",
      o: ["Cost, service, and flexibility", "Marketing and HR", "Production and branding", "Data and storage"], a: 0,
      e: "Classic triangle: <b>cost vs service vs flexibility/resilience</b> (plus sustainability). More DCs → better service and flexibility but higher cost. The other pairs are not network-design objectives.", tag: "Multi-objective" },
    { q: "37. The art of modeling in supply chains involves:",
      o: ["Choosing the right level of simplification", "Using excessive mathematical detail", "Ignoring real-world constraints", "Eliminating cost factors"], a: 0,
      e: "“Everything should be made as simple as possible, but not simpler.” The modeler chooses the <b>right abstraction level</b>. Excess detail (b) makes models slow and opaque; dropping constraints or costs (c, d) makes them wrong.", tag: "Art of modeling" },
    { q: "38. Facility location problems can be solved using:",
      o: ["Gravity and optimization-based methods", "Forecasting only", "Random allocation", "Simulation alone"], a: 0,
      e: "Typical toolkit: centre-of-gravity for intuition/first-cut, then <b>optimisation (MILP)</b> for the final design, with simulation used to test it. Forecasting (b) gives inputs only; random allocation (c) is not a method; simulation alone (d) evaluates but does not optimise.", tag: "Location methods" },
    { q: "39. Sensitivity analysis is vital for:",
      o: ["Decision-making under uncertainty", "Reducing warehouse capacity", "Identifying customer behavior", "Increasing data complexity"], a: 0,
      e: "Network decisions last 10–20 years while costs and demand are uncertain; sensitivity analysis shows how the answer behaves across plausible futures — essential for <b>decisions under uncertainty</b>.", tag: "Sensitivity analysis" },
    { q: "40. Network models considering variable costs are:",
      o: ["More accurate representations of real-world systems", "Simpler to design", "Less reliable", "Ignoring capacity"], a: 0,
      e: "Variable handling/production costs differ by site (labour rates in Pune vs Guwahati). Including them makes the model <b>more accurate</b>; it is a bit harder to build (not b) and more, not less, reliable (c).", tag: "Variable cost" },
    { q: "41. The baseline model helps measure:",
      o: ["Performance gaps with optimal scenarios", "Random noise in data", "Unpredictable supplier behavior", "Transportation breakdowns"], a: 0,
      e: "The validated baseline is the yardstick: every optimised scenario is compared with it to measure the <b>gap/savings</b>. It does not measure noise (b), supplier behaviour (c) or breakdowns (d).", tag: "Baseline" },
    { q: "42. Multi-echelon models improve:",
      o: ["End-to-end visibility and flow optimization", "Complexity without benefits", "Facility redundancy", "Demand unpredictability"], a: 0,
      e: "Modeling all tiers together gives <b>end-to-end visibility</b> and optimises flows across the whole chain (e.g., where to hold inventory, which plant feeds which DC). (b)–(d) are negatives, not improvements.", tag: "Multi-echelon" },
    { q: "43. Multi-site sourcing enhances:",
      o: ["Supply chain resilience", "Lead time", "Centralization", "Inventory cost only"], a: 0,
      e: "Having more than one site able to supply a product means a disruption at one site can be absorbed by another — higher <b>resilience</b>. “Enhancing lead time” (b) would mean making it longer; it decentralises rather than centralises (c).", tag: "Multi-site sourcing" },
    { q: "44. Multi-objective optimization handles:",
      o: ["Conflicting performance goals simultaneously", "Only one cost function", "Purely descriptive outputs", "Supplier quality inspection"], a: 0,
      e: "By definition MOO optimises <b>two or more conflicting objectives at once</b> and returns trade-off (Pareto) solutions. (b) is single-objective; (c) is descriptive analytics; (d) is quality control.", tag: "Multi-objective" },
    { q: "45. In network design, data aggregation is important for:",
      o: ["Simplifying large datasets for strategic analysis", "Eliminating useful details", "Storing more data", "Increasing complexity"], a: 0,
      e: "Strategic models need the big picture, not every invoice line. Aggregation <b>simplifies large datasets</b> into a solvable model with negligible loss of accuracy. It aims to remove <i>unneeded</i> detail, not useful detail (b).", tag: "Data aggregation" },
    { q: "46. The center of gravity method provides:",
      o: ["Approximate geographic center minimizing distance cost", "Accurate inventory demand forecast", "Total cost analysis", "Supplier performance metric"], a: 0,
      e: "COG gives an <b>approximate</b> location that keeps volume-weighted distance low — a good starting point, not the exact optimum (it ignores roads, fixed costs and capacity). It is not a forecast (b), full cost model (c) or supplier KPI (d).", tag: "Center of gravity" },
    { q: "47. When adding capacity to a model, constraints are introduced for:",
      o: ["Maximum throughput", "Resource limitations", "Facility downtimes", "Worker scheduling"], a: 1,
      e: "Capacity constraints represent <b>resource limitations</b> — space, labour, machine hours, dock doors — which cap how much each facility can handle. ⚠ Option (a) “maximum throughput” is practically the same idea (capacity is usually expressed as max throughput), so this question is ambiguous; the key prefers (b). Downtime (c) and shift scheduling (d) are operational, not strategic, details.", tag: "Capacity" },
    { q: "48. A three-echelon model adds:",
      o: ["Another intermediary layer to capture distribution complexity", "Fewer facilities", "Marketing optimization", "Pricing strategy"], a: 0,
      e: "Moving from a two-echelon (DC → customer) to a three-echelon model adds <b>another layer</b> — plants (or suppliers) feeding the DCs — so inbound flows, plant capacities and flow-balance at DCs are captured.", tag: "Three-echelon" },
    { q: "49. Multi-objective models are solved using:",
      o: ["Pareto frontier analysis", "Time series forecasting", "Decision tree pruning", "Data mining"], a: 0,
      e: "Solve the model repeatedly (varying weights or ε-limits) to trace the <b>Pareto frontier</b> — the set of non-dominated designs where you cannot improve one objective without worsening another. Management then picks a point on it.", tag: "Pareto frontier" },
    { q: "50. The final output of supply chain network design analytics is:",
      o: ["Optimal facility locations, capacities, and flow routes", "Customer service survey", "Production schedule", "Employee training plan"], a: 0,
      e: "Deliverable: which facilities to open/close and where, how big, which plant makes what, which DC serves which customer, and the expected cost and service — i.e. <b>locations, capacities and flows</b>. Schedules (c) are tactical/operational outputs of other planning processes.", tag: "SCND output" }
  ],
  partB: [
    { q: "1. <b>Center of Gravity Model.</b> A company wants to locate a warehouse serving three cities: City A (x=10, y=20, demand=100), City B (x=20, y=30, demand=200), City C (x=30, y=10, demand=300). Find the x-coordinate of the optimal location (using demand-weighted average).",
      o: ["18", "22", "24", "26"], a: 2,
      e: "<b>Formula:</b> X* = Σ(dᵢ·xᵢ) / Σdᵢ<br><b>Numerator:</b> 10×100 + 20×200 + 30×300 = 1,000 + 4,000 + 9,000 = 14,000<br><b>Denominator:</b> 100 + 200 + 300 = 600<br><b>X*</b> = 14,000 / 600 = <b>23.33</b> → nearest option is 24 (|24−23.33| = 0.67 &lt; |22−23.33| = 1.33).<br>For completeness, Y* = (20×100 + 30×200 + 10×300)/600 = (2,000+6,000+3,000)/600 = 11,000/600 = <b>18.33</b>. So the COG is (23.33, 18.33) — pulled toward City C because it has half of all demand.<br>⚠ The exact value 23.33 is not among the options; the QB rounds to 24. Try it in the COG calculator in the primer.", tag: "Center of gravity" },
    { q: "2. <b>Facility Fixed and Variable Costs.</b> A plant has a fixed cost of ₹1,00,000 and a variable cost of ₹50 per unit. If 3,000 units are produced, what is the total cost?",
      o: ["₹1,50,000", "₹2,00,000", "₹2,50,000", "₹2,75,000"], a: 2,
      e: "<b>Formula:</b> Total cost TC = F + v·Q<br>TC = 1,00,000 + 50 × 3,000 = 1,00,000 + 1,50,000 = <b>₹2,50,000</b>.<br>Average cost per unit = 2,50,000/3,000 = ₹83.33. Interpretation: fixed cost is 40 % of the total here; if volume doubled to 6,000 units the average cost would fall to ₹66.67 — the economies of scale that drive facility consolidation. Option (a) forgets the fixed cost; (b) and (d) are arithmetic slips.", tag: "Fixed + variable cost" },
    { q: "3. <b>Distance-Based Approach.</b> A facility serves two customers: Customer 1 (distance = 10 km, demand = 100), Customer 2 (distance = 20 km, demand = 200). Find the average weighted distance.",
      o: ["12 km", "13.3 km", "15 km", "16 km"], a: 2,
      e: "<b>Formula:</b> Weighted average distance = Σ(dᵢ·distᵢ) / Σdᵢ<br>= (100×10 + 200×20) / (100+200) = (1,000 + 4,000)/300 = 5,000/300 = <b>16.67 km</b>.<br>⚠ <b>QB key says (c) 15 km, but that is wrong.</b> 15 km is the <i>un-weighted</i> average (10+20)/2. The demand-weighted value is 16.67 km, and the nearest option is <b>(d) 16 km</b>. Weighting pulls the average toward Customer 2, who has twice the demand. See Errata.", tag: "Weighted distance" },
    { q: "4. <b>Adding Capacity Constraint.</b> If plant capacity = 500 units and demand = 450 units, what is the capacity utilization?",
      o: ["80%", "85%", "90%", "95%"], a: 2,
      e: "<b>Formula:</b> Utilisation = Load / Capacity × 100<br>= 450 / 500 × 100 = <b>90 %</b>.<br>Interpretation: 50 units (10 %) of headroom remain. In network models, planners often cap planned utilisation at ~85–90 % to absorb demand spikes, so this plant is near the point where adding capacity (or shifting demand to another site) should be considered.", tag: "Capacity utilisation" },
    { q: "5. <b>Outbound Transportation Cost.</b> Transportation cost = ₹5 per km (per unit), distance = 300 km, quantity = 400 units. What is the total transportation cost?",
      o: ["₹4,00,000", "₹5,00,000", "₹6,00,000", "₹6,50,000"], a: 2,
      e: "<b>Formula:</b> Transport cost = rate (₹/unit-km) × distance × quantity<br>= 5 × 300 × 400 = 1,500 × 400 = <b>₹6,00,000</b>.<br>The QB first prints “Answer: A” and then corrects itself to <b>(c) ₹6,00,000</b> — the corrected key is used here. Note the rate must be read as ₹5 per unit per km; if it were ₹5 per km for the whole truck, the cost would be only ₹1,500.", tag: "Outbound transport" },
    { q: "6. <b>Alternative Service Levels.</b> If a warehouse provides 95% service level and experiences an average of 10 stockouts per 200 orders, what is the actual service level?",
      o: ["90%", "93%", "95%", "98%"], a: 2,
      e: "<b>Formula:</b> Order service level (fill rate by orders) = orders filled without stock-out / total orders<br>= (200 − 10)/200 = 190/200 = <b>95 %</b> → the warehouse is exactly meeting its 95 % target.<br>The QB first prints “Answer: B (93 %)” and then corrects itself to <b>(c) 95 %</b>; the corrected key is used. 93 % has no arithmetic basis.", tag: "Service level" },
    { q: "7. <b>Sensitivity Analysis.</b> A model predicts total cost = ₹2,00,000 when transport cost = ₹10/km. If transport cost increases to ₹12/km and total cost becomes ₹2,20,000, find the sensitivity (%) to transport cost change.",
      o: ["5%", "8%", "10%", "20%"], a: 2,
      e: "<b>Step 1 – % change in output (total cost):</b> (2,20,000 − 2,00,000)/2,00,000 = 20,000/2,00,000 = <b>10 %</b><br><b>Step 2 – % change in input (transport rate):</b> (12 − 10)/10 = <b>20 %</b><br><b>Step 3 – Sensitivity ratio (elasticity):</b> 10 % / 20 % = <b>0.5</b> (i.e. 50 %): every 1 % rise in transport rate raises total cost by 0.5 %.<br>The strict elasticity (50 %) is not among the options. The QB’s final key adopts <b>(c) 10 %</b>, reading “sensitivity (%)” as the percentage change in total cost caused by the transport-rate change. In an exam, show both numbers. See Errata.", tag: "Sensitivity analysis" },
    { q: "8. <b>Multi-Product, Multi-Site Example.</b> If site 1 produces 300 units at ₹20/unit and site 2 produces 500 units at ₹25/unit, what is the weighted average production cost?",
      o: ["₹22", "₹23.1", "₹24", "₹26"], a: 1,
      e: "<b>Formula:</b> Weighted average cost = Σ(Qᵢ·cᵢ) / ΣQᵢ<br>= (300×20 + 500×25)/(300+500) = (6,000 + 12,500)/800 = 18,500/800 = <b>₹23.125 ≈ ₹23.1</b>.<br>The simple average (20+25)/2 = ₹22.5 is wrong because site 2 produces more. Insight: shifting volume to the cheaper site 1 (if it had capacity) would pull the average toward ₹20 — exactly what multi-site sourcing optimisation does.", tag: "Multi-site sourcing" },
    { q: "9. <b>Multi-Objective Optimization.</b> A company minimizes cost (C) and emission (E). Two alternatives: Option A: C = ₹1,00,000, E = 50 tons; Option B: C = ₹90,000, E = 80 tons. If cost weight = 0.6 and emission weight = 0.4 (normalized), which option is better (lower weighted score preferred)?",
      o: ["Option A", "Option B", "Both equal", "Cannot determine"], a: 1,
      e: "<b>QB method (raw numbers):</b> Score A = 0.6×1,00,000 + 0.4×50 = 60,020; Score B = 0.6×90,000 + 0.4×80 = 54,032 → B lower → <b>Option B</b>. The QB first prints “Answer: A” then corrects to <b>B</b>; the corrected key is used here.<br><b>⚠ Caution:</b> adding rupees to tonnes is not meaningful — the cost term swamps emissions. With proper normalisation the answer can change:<br>• Divide by best value: A = 0.6×(1,00,000/90,000) + 0.4×(50/50) = 0.667+0.400 = <b>1.067</b>; B = 0.6×1 + 0.4×(80/50) = 0.600+0.640 = <b>1.240</b> → <b>A</b> better.<br>• Divide by worst value: A = 0.6×1 + 0.4×(50/80) = 0.850; B = 0.6×0.9 + 0.4×1 = 0.940 → <b>A</b> better.<br>• Min–max scaling: A = 0.6×1 + 0.4×0 = 0.6; B = 0.6×0 + 0.4×1 = 0.4 → B better.<br>Both A and B are Pareto-optimal (neither dominates). Write the QB answer (B) but mention that ratio normalisation favours A. See Errata.", tag: "Multi-objective" },
    { q: "10. <b>Baseline vs. Optimal Comparison.</b> Baseline cost = ₹10,00,000; optimized model reduces cost by 15%. What is the optimal cost?",
      o: ["₹8,00,000", "₹8,50,000", "₹8,75,000", "₹9,00,000"], a: 1,
      e: "<b>Formula:</b> Optimal cost = Baseline × (1 − saving %)<br>= 10,00,000 × (1 − 0.15) = 10,00,000 × 0.85 = <b>₹8,50,000</b>; saving = ₹1,50,000.<br>The QB first prints “Answer: C” and then corrects itself to <b>(b) ₹8,50,000</b>; the corrected key is used. ₹8,75,000 would be a 12.5 % saving.", tag: "Baseline vs optimal" }
  ],
  partC: [
    { q: "1. Explain the importance of supply chain network modeling. How does modeling help in reducing costs and improving service levels in a multi-echelon supply chain? Provide one example.",
      tag: "Value of network modeling",
      ans: `<h5>Introduction</h5>
<p><b>Supply chain network modeling</b> is the use of a mathematical (usually mixed-integer linear programming) model of the whole network — suppliers, plants, warehouses/DCs and customers — to decide <b>how many facilities to have, where, how large, what each makes or stocks, and which customers each serves</b>, so that total landed cost is minimised while a required service level is met. Because these decisions lock in 70–80 % of logistics cost for 5–20 years, they are among the most valuable decisions an analytics team supports.</p>
<h5>Why modeling is important</h5>
<ul>
<li><b>Too many combinations for intuition:</b> with 20 candidate DC sites there are 2²⁰ ≈ 10 lakh open/close combinations, before even assigning customers. An optimiser searches them systematically.</li>
<li><b>Quantifies trade-offs:</b> more DCs → lower outbound transport and faster delivery but higher fixed, inventory and inbound costs. The model finds the bottom of this U-shaped total-cost curve.</li>
<li><b>Fact-based baseline:</b> a validated baseline of today’s network exposes where money is lost; the optimal baseline shows quick wins without new buildings.</li>
<li><b>What-if and sensitivity analysis:</b> fuel price, demand growth, new GST rules, service promises can be tested before committing capital.</li>
<li><b>Communication:</b> maps and cost tables give management a shared, defensible story.</li>
</ul>
<h5>How it cuts cost and raises service in a multi-echelon chain</h5>
<div class="tbl-wrap"><table><tr><th>Lever in the model</th><th>Cost effect</th><th>Service effect</th></tr>
<tr><td>Optimal number & location of DCs (tier 2)</td><td>Balances fixed cost vs outbound freight</td><td>DCs nearer customers → shorter lead time</td></tr>
<tr><td>Plant-to-DC sourcing (tier 1→2)</td><td>Bulk FTL inbound, cheapest plant per product</td><td>Avoids stock-outs from overloaded plants</td></tr>
<tr><td>Capacity constraints</td><td>Prevents costly overtime/outsourcing</td><td>Realistic, executable plan</td></tr>
<tr><td>Service-level constraint (e.g. 95 % of demand within 1 day)</td><td>Shows the price of each extra % of service</td><td>Guarantees the promise</td></tr>
<tr><td>Inventory positioning across echelons</td><td>Pools safety stock centrally</td><td>Keeps fast movers forward</td></tr></table></div>
<p>Modeling all echelons together prevents <b>sub-optimisation</b> — e.g. a plant minimising its own freight by shipping only full trucks to one DC while that DC then pays expensive long-haul last-mile deliveries.</p>
<h5>Example</h5>
<p>A FMCG company (think Hindustan Unilever-style) has 2 plants (Haridwar, Pune), 6 DCs and 400 distributor zones. The baseline model reproduces actual cost of ₹200 crore/yr. The <b>optimal baseline</b> (same sites, re-assigned flows) costs ₹188 crore — a 6 % saving from simply re-routing. A redesign scenario closing 2 small DCs and opening 1 in Nagpur costs ₹176 crore and raises next-day coverage from 82 % to 93 %. Real cases echo this: <b>Lidl</b> cut transport cost about 15 % by relocating warehouses nearer cities; <b>Amazon</b> places fulfilment centres near metros to offer one-day delivery.</p>
<h5>Analogy</h5>
<p>Planning where to keep snack stocks at home, the hostel room and a friend’s place before a Diwali party: a little arithmetic on who eats what, where, beats guessing — and avoids running to the shop five times.</p>
<h5>Conclusion</h5>
<p>Network modeling turns a high-stakes, long-lived decision into a quantified, testable plan: it finds the least-cost configuration, shows the cost of every service promise, and tests robustness — typically delivering 5–15 % savings in logistics cost together with better service.</p>`,
      pts: ["Definition: model of facilities, flows, costs to decide number/location/size/sourcing", "Strategic, long-lived, capital-intensive decision — intuition fails due to combinatorial size", "Trade-off: fixed + inventory cost vs transport cost & service (U-shaped curve)", "Baseline → optimal baseline → scenarios; what-if & sensitivity", "Multi-echelon: joint optimisation avoids sub-optimisation; inventory pooling; service constraint", "Worked example with ₹ numbers (baseline vs optimised) and a real company (Lidl/Amazon)", "Conclusion: cost reduction + service improvement + robustness"] },

    { q: "2. Describe how the center of gravity method can be used to determine optimal facility locations. Explain how a distance-based approach complements this method in facility siting decisions.",
      tag: "Center of gravity & distance-based",
      ans: `<h5>Introduction</h5>
<p>The <b>centre-of-gravity (COG) method</b> is the simplest quantitative facility-location tool. It treats each customer as a weight placed on a map and finds the balance point — the location that keeps the volume-weighted distance to customers low. It builds intuition and gives a first-cut location.</p>
<h5>Steps of the COG method</h5>
<ol>
<li>Place all demand points on a grid or use latitude/longitude (xᵢ, yᵢ).</li>
<li>Assign each a weight wᵢ = annual volume (or volume × transport rate if rates differ).</li>
<li>Compute <b>X* = Σwᵢxᵢ / Σwᵢ</b> and <b>Y* = Σwᵢyᵢ / Σwᵢ</b>.</li>
<li>Find the nearest practical site (highway, land, labour) to (X*, Y*).</li>
<li>(Optional) Refine with the Weiszfeld iteration to truly minimise Σwᵢ·dᵢ, or use k-means-style clustering to find several COGs for several DCs.</li>
</ol>
<h5>Worked example</h5>
<p>Cities A(10,20, 100 units), B(20,30, 200), C(30,10, 300): X* = (1,000+4,000+9,000)/600 = <b>23.33</b>; Y* = (2,000+6,000+3,000)/600 = <b>18.33</b>. The warehouse is pulled toward C, which holds half the demand.</p>
<h5>Limitations of COG</h5>
<ul><li>Uses straight-line distance — ignores roads, rivers, mountains (the point may fall in a lake or the Western Ghats).</li>
<li>Assumes transport cost is linear in distance and the same rate everywhere.</li>
<li>Ignores fixed facility costs, capacities, labour, taxes and service constraints.</li>
<li>Gives one (or k) points, not a choice among real candidate sites.</li></ul>
<h5>How the distance-based approach complements it</h5>
<p>The <b>distance-based approach</b> (p-median model) starts from a list of <b>real candidate sites</b> and uses actual road distances. A MILP chooses exactly P sites and assigns each customer to one open site to minimise Σᵢ Σⱼ dᵢ·distᵢⱼ·Yᵢⱼ, subject to: each customer assigned once (ΣⱼYᵢⱼ = 1), assignment only to open sites (Yᵢⱼ ≤ Xⱼ) and ΣXⱼ = P.</p>
<div class="tbl-wrap"><table><tr><th>Aspect</th><th>Centre of gravity</th><th>Distance-based (p-median)</th></tr>
<tr><td>Output</td><td>Any point on the map</td><td>Best sites from a candidate list</td></tr>
<tr><td>Distance</td><td>Straight-line</td><td>Road distance/drive time</td></tr>
<tr><td>Facilities</td><td>One (or clusters)</td><td>P chosen together, with assignments</td></tr>
<tr><td>Service view</td><td>None</td><td>% demand within X km, average distance</td></tr>
<tr><td>Use</td><td>Intuition, shortlist area</td><td>Final siting, scenario runs</td></tr></table></div>
<p>Used together: COG shortlists the region (e.g. “around Nagpur”); candidate sites in that region (Nagpur, Wardha, Butibori) are fed into the distance-based model, which also reports how average distance falls as P rises (diminishing returns) and what % of demand lies within a service radius.</p>
<h5>Analogy</h5>
<p>Friends from Thane, Andheri and Dadar choosing a café: averaging home locations gives a point in the sea (COG); then you pick the actual café, among real ones, with least total travel (distance-based).</p>
<h5>Conclusion</h5>
<p>COG is fast and intuitive but approximate; the distance-based optimisation adds real geography, candidate sites, multiple facilities and service metrics. Together they move a team from intuition to a defensible siting decision.</p>`,
      pts: ["COG definition: demand-weighted average of coordinates", "Formulae X* = Σwx/Σw, Y* = Σwy/Σw with a worked numeric example", "Assumptions/limitations: straight-line, linear cost, no fixed cost/capacity, may land in infeasible place", "Distance-based = p-median MILP over candidate sites with real road distances", "Constraints: assign once, assign to open site, P facilities", "Complementarity: COG to shortlist → distance model to choose; diminishing returns of more sites", "Conclusion with analogy"] },

    { q: "3. Discuss how adding capacity and outbound transportation affects supply chain network performance. Explain the impact of facility fixed and variable costs on decision-making with a simple numerical illustration.",
      tag: "Capacity, transport, fixed & variable costs",
      ans: `<h5>Introduction</h5>
<p>The basic distance model assumes every facility can serve unlimited demand and that cost equals distance. Real networks have <b>capacity limits</b>, transport is charged in <b>₹ per unit-km by lane and mode</b>, and facilities incur <b>fixed and variable costs</b>. Adding these makes the model realistic and often changes the answer.</p>
<h5>Effect of adding capacity</h5>
<ul>
<li>Constraint Σᵢ dᵢYᵢⱼ ≤ Capⱼ·Xⱼ — a site can handle only what its space/labour allows.</li>
<li>Some customers are no longer served by their nearest site → average distance and cost <b>rise</b> compared with the uncapacitated model, but the plan becomes executable.</li>
<li>Capacity may force opening an extra facility or expanding one (capacity options S/M/L each with its own fixed cost).</li>
<li>Utilisation = load/capacity (450/500 = 90 %) flags bottlenecks; planners keep a buffer (~85–90 %).</li>
</ul>
<h5>Effect of adding outbound transportation</h5>
<ul>
<li>Cost = rate × distance × volume (₹5 × 300 km × 400 units = ₹6,00,000).</li>
<li>Rates differ: FTL is cheaper per unit-km than LTL/parcel; hilly or north-east lanes cost more; so the cheapest site is not always the nearest.</li>
<li>Makes the trade-off visible: more DCs reduce outbound ₹ but raise inbound and fixed costs.</li>
<li>Adds realism and complexity (more data: lanes, modes, rates).</li>
</ul>
<h5>Fixed vs variable facility costs</h5>
<p><b>Fixed cost (F)</b> — rent/lease or depreciation, base staff, security, IT — paid if the site is open. <b>Variable cost (v)</b> — handling/production cost per unit. Total = Σ F·X + Σ v·throughput + transport. Fixed costs favour <b>fewer, larger</b> sites (economies of scale); low variable cost favours sending volume to efficient sites; transport favours <b>more, closer</b> sites.</p>
<h5>Numerical illustration</h5>
<div class="tbl-wrap"><table><tr><th></th><th>Site P (big, far)</th><th>Site Q (small, near)</th></tr>
<tr><td>Fixed cost F</td><td>₹10,00,000</td><td>₹4,00,000</td></tr>
<tr><td>Variable cost v (incl. outbound) per unit</td><td>₹40</td><td>₹70</td></tr>
<tr><td>Cost at 15,000 units</td><td>10,00,000+6,00,000 = ₹16,00,000</td><td>4,00,000+10,50,000 = ₹14,50,000</td></tr>
<tr><td>Cost at 30,000 units</td><td>10,00,000+12,00,000 = ₹22,00,000</td><td>4,00,000+21,00,000 = ₹25,00,000</td></tr></table></div>
<p><b>Break-even:</b> 10,00,000 + 40Q = 4,00,000 + 70Q → Q = 6,00,000/30 = <b>20,000 units</b>. Below 20,000 units the low-fixed-cost site Q is cheaper; above it the high-fixed, low-variable site P wins. So fixed/variable structure, together with forecast volume, decides the choice. Also: plant cost ₹1,00,000 + ₹50×3,000 = ₹2,50,000 shows fixed cost’s share falling as volume grows.</p>
<h5>Analogy</h5>
<p>A college canteen deciding between buying a big oven (high fixed, cheap per batch) or renting a small one (low fixed, costly per batch): the right choice depends on how many samosas are sold per day.</p>
<h5>Conclusion</h5>
<p>Capacity makes solutions feasible, outbound transport makes them cost-accurate, and fixed + variable costs reveal the scale-vs-proximity trade-off. Together they convert a distance model into a true total-cost network design.</p>`,
      pts: ["Capacity constraint formula; nearest-site assignment broken; may need extra/expanded site; utilisation", "Outbound cost = rate × distance × volume; mode/lane rates; cheapest ≠ nearest", "Adds realism and complexity; transport vs fixed-cost trade-off", "Fixed cost definition & examples; variable cost definition & examples", "Total-cost objective ΣF·X + Σv·Q + transport", "Numerical break-even example (Q* = ΔF/Δv) with interpretation", "Conclusion: feasibility + accuracy + scale-vs-proximity trade-off"] },

    { q: "4. Explain the challenges in designing a supply chain network for multiple products across multiple sites. How does multi-objective optimization help in balancing cost, service, and other conflicting objectives?",
      tag: "Multi-product, multi-site & MOO",
      ans: `<h5>Introduction</h5>
<p>Most firms make many products in several plants and ship them through shared DCs. A <b>multi-product, multi-site</b> network model decides which plant produces which product for which DC/customer (<b>production sourcing</b>) and where to stock it — while management cares about several goals at once: cost, service, sustainability and resilience.</p>
<h5>Challenges of multi-product, multi-site design</h5>
<ul>
<li><b>Model size:</b> variables multiply by products × plants × DCs × customers — e.g. 50 product families × 5 plants × 10 DCs × 300 zones = 7.5 lakh flow variables.</li>
<li><b>Plant capability:</b> not every plant can make every product (technology, licences, food-grade lines).</li>
<li><b>Shared capacity:</b> products compete for the same lines and warehouse space; capacity is in hours or pallets, not units.</li>
<li><b>Different cost structures:</b> production cost, freight rate (weight/cube) and handling differ by product and site.</li>
<li><b>Single vs multi-sourcing:</b> single sourcing is simple; multi-sourcing balances cost and risk but complicates planning.</li>
<li><b>Flow balance at every DC for every product</b>; inventory and demand variability per product.</li>
<li><b>Data aggregation:</b> thousands of SKUs must be grouped into families without losing accuracy.</li>
<li><b>Conflicting goals</b> across products (e.g. premium items need speed, bulk items need low cost).</li>
</ul>
<h5>How multi-objective optimisation (MOO) helps</h5>
<p>Cost, service, CO₂ and resilience conflict — no single design is best on all. MOO makes the trade-off explicit:</p>
<ul>
<li><b>Weighted sum:</b> minimise w₁·(normalised cost) + w₂·(normalised CO₂) − w₃·(service). Weights reflect management priority.</li>
<li><b>ε-constraint:</b> minimise cost subject to service ≥ 95 % (then 90 %, 98 %…) — each run gives one trade-off point.</li>
<li><b>Goal programming:</b> set targets (cost ≤ ₹180 cr, CO₂ ≤ 9,000 t) and minimise deviations.</li>
<li><b>Pareto frontier:</b> the set of non-dominated designs; managers choose the “knee” where extra service becomes very expensive.</li>
</ul>
<div class="tbl-wrap"><table><tr><th>Design</th><th>Cost (₹ cr)</th><th>% demand next-day</th><th>CO₂ (kt)</th></tr>
<tr><td>3 DCs</td><td>160</td><td>72</td><td>11</td></tr><tr><td>5 DCs</td><td>168</td><td>88</td><td>9.5</td></tr>
<tr><td>8 DCs</td><td>185</td><td>96</td><td>9.0</td></tr><tr><td>12 DCs</td><td>215</td><td>98</td><td>9.2</td></tr></table></div>
<p>Going 3→5 DCs buys +16 points of service for ₹8 cr; 8→12 buys only +2 points for ₹30 cr — the knee is around 5–8 DCs. Example: Multi-site sourcing at 300 units @ ₹20 and 500 @ ₹25 gives a weighted average ₹23.1/unit; the model could shift volume to the cheaper site if capacity allows, trading off freight and risk.</p>
<h5>Analogy</h5>
<p>Choosing a cricket XI: you want batting depth, bowling options and fielding — more of one means less of another; selectors pick a balanced team, not the 11 best batsmen.</p>
<h5>Conclusion</h5>
<p>Multi-product, multi-site design is large, constrained and full of interactions; MOO tools (weighted sum, ε-constraint, goal programming, Pareto analysis) turn conflicting goals into a menu of efficient choices so management can pick a transparent, balanced network.</p>`,
      pts: ["Definition of multi-product multi-site model & production sourcing", "Challenges: size, plant capability, shared capacity, product-specific costs, flow balance, single vs multi-sourcing, aggregation", "Conflicting objectives: cost, service, CO₂, resilience", "MOO methods: weighted sum (with normalisation), ε-constraint, goal programming", "Pareto frontier, dominated vs non-dominated, knee point", "Numerical/tabular illustration", "Conclusion"] },

    { q: "5. Discuss the role of data aggregation in network design. How can sensitivity analysis and baseline vs. optimal baseline comparisons aid managers in making robust supply chain decisions?",
      tag: "Aggregation, sensitivity & baselines",
      ans: `<h5>Introduction</h5>
<p>Network design is strategic: it needs the right big-picture data, a trustworthy reference point and confidence that the answer will hold if the world changes. <b>Data aggregation</b>, <b>baseline/optimal-baseline comparison</b> and <b>sensitivity analysis</b> deliver these three things.</p>
<h5>Role of data aggregation</h5>
<ul>
<li><b>Customer aggregation:</b> lakhs of ship-to addresses grouped into a few hundred demand zones (3-digit PIN codes, districts, city clusters). Studies (Simchi-Levi et al.) show ~200 well-chosen zones cause &lt; 1 % error in transport cost.</li>
<li><b>Product aggregation:</b> thousands of SKUs grouped into families with similar sourcing, weight/cube and flow patterns.</li>
<li><b>Time aggregation:</b> annual (or peak-season) volumes rather than daily orders.</li>
<li><b>Benefits:</b> solvable model size, less noise (aggregate forecasts are more accurate), faster scenario runs, easier explanation.</li>
<li><b>Cautions:</b> aggregate only items/customers that behave alike; level depends on the purpose and scope of the study; keep large customers separate.</li>
</ul>
<h5>Baseline vs optimal baseline</h5>
<ol>
<li><b>Baseline</b> — model of the current network with actual flows; validated so modeled cost ≈ actual accounts (within a few %). This builds trust in data and costs.</li>
<li><b>Optimal baseline</b> — same facilities and constraints, but the optimiser chooses flows/assignments. Gap = savings from operational fixes (no capital needed).</li>
<li><b>Scenarios</b> (open/close/relocate) are compared with the optimal baseline, so savings from redesign are not inflated by savings that re-routing alone would have achieved.</li>
</ol>
<p><i>Illustration:</i> Baseline ₹10,00,000; optimal baseline 15 % lower = ₹8,50,000; new 4-DC scenario ₹8,10,000. True benefit of the redesign = ₹40,000 (≈ 4.7 %), not ₹1,90,000.</p>
<h5>Sensitivity analysis</h5>
<ul>
<li>Change one input at a time (fuel ±20 %, demand growth 0–15 %, rent ±10 %, service radius 300/500 km) and re-solve.</li>
<li><b>Sensitivity ratio</b> = %Δ output / %Δ input — e.g. transport rate +20 % → total cost +10 % → ratio 0.5.</li>
<li>If the recommended footprint stays the same across the range, the decision is <b>robust</b>; if it flips, managers know which assumptions need better data, contracts or hedges.</li>
<li>Scenario analysis extends this: optimistic/normal/pessimistic combinations of demand, supply and cost.</li>
</ul>
<h5>How these aid robust decisions</h5>
<div class="tbl-wrap"><table><tr><th>Tool</th><th>Manager’s question answered</th></tr>
<tr><td>Aggregation</td><td>Can we model the whole country quickly and accurately?</td></tr>
<tr><td>Baseline</td><td>Does the model reproduce reality — can we trust it?</td></tr>
<tr><td>Optimal baseline</td><td>How much can we save without new buildings?</td></tr>
<tr><td>Sensitivity</td><td>Will the answer still be right if costs/demand change?</td></tr></table></div>
<h5>Analogy</h5>
<p>Planning a monthly kirana budget: you group items into categories (aggregation), check last month’s actual bill (baseline), see what you’d have paid buying smarter at the same shops (optimal baseline), and ask “what if onion prices double?” (sensitivity).</p>
<h5>Conclusion</h5>
<p>Aggregation makes the model tractable, the baseline makes it credible, the optimal baseline makes comparisons fair, and sensitivity analysis makes the decision robust — together they give managers confidence to commit to long-term network investments.</p>`,
      pts: ["Aggregation types: customer (zones), product (families), time", "Benefits: tractability, less noise, speed; <1 % error evidence; level depends on purpose", "Baseline definition & validation against actual costs", "Optimal baseline: same sites, optimised flows; fair comparison for scenarios", "Numerical illustration of baseline → optimal → scenario", "Sensitivity analysis: one-at-a-time changes, ratio formula, robustness", "Conclusion linking all three to robust decisions"] }
  ]
};
