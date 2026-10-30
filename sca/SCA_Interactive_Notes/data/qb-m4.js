/* Question bank – Module 4: Demand Fulfillment Analytics (OLMDS609-QB, lines 1313–1850)
   Part A = 50 MCQs, Part B = 10 numericals, Part C = 5 descriptive questions.
   a = index of the answer printed in the QB key (for Part B Q2, Q9, Q10 the QB itself prints a "✅ Correct Answer" correction – that corrected key is used). */
window.QUIZ_DATA = {
  partA: [
    { q: "1. What is the primary goal of demand fulfillment analytics?", o: ["Increase production cost", "Optimize customer satisfaction while minimizing cost", "Reduce demand variability", "Maximize stock levels"], a: 1,
      e: "Demand fulfillment analytics is about getting the right product to the right place at the right time <b>at the right cost</b> – i.e. a high service level without wasting money. (a) is the opposite of what any analytics aims for; (c) demand variability comes from customers and can only be <i>managed</i>, not removed; (d) maximising stock raises holding cost. Think of Swiggy Instamart: keep the dark store stocked enough that you rarely see ‘out of stock’, but not so much that milk expires.", tag: "Demand fulfillment" },
    { q: "2. Which of the following is not a key element of demand fulfillment?", o: ["Forecasting demand", "Managing customer orders", "Increasing fixed costs", "Balancing supply and demand"], a: 2,
      e: "Forecasting, order management (allocation, promising, delivery) and demand–supply matching are the core elements. Deliberately <b>increasing fixed costs</b> is never a goal – fixed costs (rent, machines) are something we try to control.", tag: "Demand fulfillment" },
    { q: "3. Price optimization helps companies to:", o: ["Minimize product range", "Set prices to maximize revenue or profit", "Reduce customer satisfaction", "Eliminate competitors"], a: 1,
      e: "Price optimization uses the price–demand relationship to find the price that gives the highest profit (or revenue / market share). It does not decide product range (a), does not aim to hurt customers (c), and is not about eliminating competitors (d) – that would be predatory pricing, a legal problem.", tag: "Price optimization" },
    { q: "4. Which analytical technique is often used for price optimization?", o: ["Linear regression", "Decision trees", "Elasticity modeling", "K-means clustering"], a: 2,
      e: "<b>Elasticity modeling</b> measures how sensitive demand is to price, which is the heart of pricing. Regression is often the <i>tool</i> used to estimate the elasticity (log–log regression), but the technique the question wants is elasticity modeling. Decision trees and K-means (customer segmentation) are classification / grouping tools, not pricing models.", tag: "Price optimization" },
    { q: "5. What is the goal of optimizing inventory levels in a distribution network?", o: ["Maximize inventory holding", "Balance service level and carrying cost", "Minimize transportation costs only", "Increase production time"], a: 1,
      e: "More stock = higher service level but higher carrying (holding) cost; less stock = cheaper but more stockouts. Inventory optimization finds the balance across warehouses and stores. (c) is too narrow – transport is only one cost; (a) and (d) are undesirable.", tag: "Inventory optimization" },
    { q: "6. The transportation model in supply chain analytics helps to:", o: ["Determine optimal production rates", "Decide the most cost-effective shipping routes", "Forecast customer demand", "Analyze customer satisfaction"], a: 1,
      e: "The transportation model decides how many units to ship on each source→destination route so that total shipping cost is minimum while respecting supply and demand. Production rates are aggregate planning, demand forecasting is predictive analytics, satisfaction analysis is marketing.", tag: "Transportation modeling" },
    { q: "7. What does delayed differentiation mean?", o: ["Producing customized products early in the process", "Postponing product customization until customer demand is known", "Reducing lead time through batch processing", "Eliminating customization"], a: 1,
      e: "Delayed differentiation (postponement) keeps the product generic as long as possible and adds the final ‘personal’ touch (colour, label, configuration) only after the real order arrives – like Asian Paints tinting a white base into your chosen shade at the dealer. (a) is the opposite; (c) and (d) are unrelated.", tag: "Delayed differentiation" },
    { q: "8. Mass customization aims to:", o: ["Provide unique products for each customer efficiently", "Produce one standard product for all customers", "Reduce flexibility", "Decrease variety in production"], a: 0,
      e: "Mass customization = tailored products at near mass-production cost (e.g. Dell build-to-order laptops, Nike By You shoes). (b) is pure mass production; (c) and (d) contradict the idea of customization.", tag: "Mass customization" },
    { q: "9. Predictive analytics in supply chains focuses on:", o: ["Describing historical data", "Predicting future outcomes", "Controlling daily operations", "Calculating production cost only"], a: 1,
      e: "Descriptive = what happened; predictive = what will happen; prescriptive = what should we do. Predictive analytics forecasts demand, risks, delays and costs. (a) is descriptive; (c) is operational control; (d) is cost accounting.", tag: "Predictive analytics" },
    { q: "10. The Solver tool in Excel is primarily used for:", o: ["Data visualization", "Optimization problems", "Forecasting", "Simulation"], a: 1,
      e: "Excel Solver finds the values of decision cells that maximise/minimise an objective cell subject to constraints – i.e. optimization (LP, nonlinear, integer). Charts do visualization; FORECAST/ETS functions do forecasting; Data Tables/RAND() do simulation.", tag: "Excel Solver" },
    { q: "11. In a transportation problem, the objective is usually to:", o: ["Maximize distance traveled", "Minimize total transportation cost", "Maximize production output", "Increase inventory levels"], a: 1,
      e: "Objective: Minimize Z = ΣΣ c<sub>ij</sub>x<sub>ij</sub> (cost per unit on route i→j × units shipped). Nobody wants to maximise distance; production output and inventory are other models.", tag: "Transportation modeling" },
    { q: "12. The Newsvendor Problem primarily deals with:", o: ["Overproduction and underproduction trade-offs", "Employee scheduling", "Warehouse layout", "Product marketing"], a: 0,
      e: "The newsvendor must order once before uncertain demand: order too many → leftovers (overage cost); too few → lost sales (underage cost). The model balances the two. The other options are unrelated OM topics.", tag: "Newsvendor" },
    { q: "13. In the Newsvendor Problem, the optimal order quantity balances:", o: ["Purchase price and labor cost", "Cost of shortage and cost of excess inventory", "Marketing and advertising cost", "Transportation and warehouse cost"], a: 1,
      e: "Q* is set where the expected cost of one more unit left over (C<sub>o</sub>) equals the expected cost of one unit short (C<sub>u</sub>) – giving the critical ratio C<sub>u</sub>/(C<sub>u</sub>+C<sub>o</sub>). Labour, marketing and transport costs are not the trade-off in this model.", tag: "Newsvendor" },
    { q: "14. Demand uncertainty can be handled effectively using:", o: ["Historical averages", "Predictive analytics and simulation", "Ignoring fluctuations", "Increasing buffer stock indefinitely"], a: 1,
      e: "Predictive models estimate the likely demand and its spread; simulation (e.g. Monte Carlo) tests decisions against many possible futures. A plain historical average hides variability (a), ignoring it (c) causes stockouts, and endless buffer stock (d) is unaffordable.", tag: "Demand uncertainty" },
    { q: "15. Which model helps in evaluating risk and alternatives in demand fulfillment?", o: ["Regression model", "Decision analysis model", "Time series model", "Neural network model"], a: 1,
      e: "Decision analysis (payoff tables, decision trees, expected monetary value, scenario analysis) is built to compare alternatives under risk. Regression, time series and neural networks are prediction tools – they feed decision analysis but do not themselves compare alternatives.", tag: "Predictive analytics" },
    { q: "16. The goal of prescriptive analytics in demand fulfillment is to:", o: ["Describe past trends", "Predict future demand", "Recommend optimal actions", "Record customer data"], a: 2,
      e: "Prescriptive analytics answers ‘what should we do?’ – e.g. Solver telling you how much to ship on each route, or the newsvendor telling you how many to order. (a) is descriptive, (b) predictive, (d) is data capture.", tag: "Analytics types" },
    { q: "17. When using Solver for distribution problems, what is typically minimized?", o: ["Total transportation cost", "Customer satisfaction score", "Warehouse storage space", "Delivery time"], a: 0,
      e: "The usual objective cell is total transportation (distribution) cost = SUMPRODUCT(cost matrix, shipment matrix). You would never minimise satisfaction; storage space and delivery time can be constraints or alternate objectives but are not the ‘typical’ one.", tag: "Excel Solver" },
    { q: "18. The Newsvendor model is most applicable when:", o: ["Demand is deterministic", "Demand is uncertain and perishable", "Inventory is unlimited", "Lead time is zero"], a: 1,
      e: "It is a single-period model for products whose value collapses after the season – newspapers, flowers, sweets for Diwali, fashion, monsoon umbrellas. If demand were known (a) you would simply order that amount; unlimited inventory (c) and zero lead time (d) remove the problem.", tag: "Newsvendor" },
    { q: "19. Forecasting is critical for demand fulfillment because it:", o: ["Increases inventory cost", "Helps in planning production and logistics", "Decreases responsiveness", "Adds uncertainty"], a: 1,
      e: "Every fulfilment plan – production, purchase, stock positioning, trucks – starts from a forecast. Good forecasts reduce cost and uncertainty and improve responsiveness, so (a), (c), (d) are the opposite of its effect.", tag: "Forecasting" },
    { q: "20. Price elasticity measures the:", o: ["Sensitivity of demand to price changes", "Production efficiency", "Supplier reliability", "Quality variation"], a: 0,
      e: "Price elasticity E = %ΔQuantity ÷ %ΔPrice. E = −2 means a 1% price rise cuts demand by 2%. The other options are operational metrics unrelated to price.", tag: "Price optimization" },
    { q: "21. What is risk evaluation in demand fulfillment?", o: ["Ignoring uncertainty", "Assessing potential variability in outcomes", "Forecasting only demand increase", "Calculating average sales"], a: 1,
      e: "Risk = how much the outcome (cost, service, profit) could vary from what we expect, and how likely the bad cases are. Risk evaluation measures that spread (range, standard deviation, probability of stockout). Averages alone (d) hide risk; looking only at increases (c) is one-sided.", tag: "Predictive analytics" },
    { q: "22. Which Solver method is most suitable for nonlinear optimization problems?", o: ["GRG Nonlinear", "Simplex LP", "Evolutionary", "Both A and C"], a: 3,
      e: "Excel Solver has three engines: <b>Simplex LP</b> (linear only), <b>GRG Nonlinear</b> (smooth nonlinear problems, e.g. profit = (P−c)(a−bP)), and <b>Evolutionary</b> (non-smooth/discontinuous problems with IF, VLOOKUP, etc.). Both GRG and Evolutionary handle nonlinearity, hence (d).", tag: "Excel Solver" },
    { q: "23. The objective of transportation modeling is:", o: ["To increase transport frequency", "To optimize cost and service levels in distribution", "To maximize holding cost", "To increase the number of warehouses"], a: 1,
      e: "Transportation modeling finds the cheapest feasible flow that still meets every customer’s demand (service). More frequent trips (a) or more warehouses (d) may or may not be optimal – they are outputs, not objectives; maximising holding cost (c) is absurd.", tag: "Transportation modeling" },
    { q: "24. Mass customization combines:", o: ["Customization and economies of scale", "Batch processing and quality control", "Standardization and automation", "Variety and randomness"], a: 0,
      e: "It joins the personal fit of craft production with the low unit cost (economies of scale) of mass production, usually through modular design and postponement. (c) describes plain mass production; (b) and (d) are not the defining idea.", tag: "Mass customization" },
    { q: "25. The Solver tool is based on which type of modeling technique?", o: ["Descriptive modeling", "Optimization modeling", "Simulation modeling", "Forecasting modeling"], a: 1,
      e: "Solver = objective + decision variables + constraints → optimization (mathematical programming). It is prescriptive, not descriptive, simulation or forecasting.", tag: "Excel Solver" },
    { q: "26. The risk of stockout refers to:", o: ["Excessive inventory holding", "Running out of stock when demand exceeds supply", "Decline in product price", "High supplier lead time"], a: 1,
      e: "A stockout happens when demand during a period exceeds the stock on hand, leading to backorders or lost sales. (a) is overstocking; (c) and (d) are different risks (a long lead time can <i>cause</i> stockouts but is not the definition).", tag: "Service level" },
    { q: "27. Which method can help evaluate alternative supply chain strategies under uncertainty?", o: ["Monte Carlo simulation", "Regression analysis", "Pareto analysis", "Histogram plotting"], a: 0,
      e: "Monte Carlo simulation draws thousands of random demand/lead-time scenarios and computes the cost or profit of each strategy, giving the full distribution (average and risk). Regression estimates relationships, Pareto ranks items (ABC), histograms only display data.", tag: "Predictive analytics" },
    { q: "28. Delayed differentiation is also called:", o: ["Postponement strategy", "Advance production", "Demand amplification", "Lead time reduction"], a: 0,
      e: "Delayed differentiation = postponement. Advance production is speculation (the opposite); demand amplification is the bullwhip effect; lead-time reduction is a possible benefit, not the name.", tag: "Delayed differentiation" },
    { q: "29. A key assumption of the Newsvendor model is:", o: ["Constant demand", "Single-period demand", "Multi-period replenishment", "Infinite supply"], a: 1,
      e: "One ordering decision, one selling season, no second chance to reorder. Constant demand (a) is an EOQ assumption; multi-period replenishment (c) is (Q,R) / periodic-review inventory; infinite supply (d) is not the key assumption.", tag: "Newsvendor" },
    { q: "30. The critical ratio in the Newsvendor problem is:", o: ["Probability of selling all units", "Ratio of underage cost to total cost", "Safety stock level", "Lead time factor"], a: 1,
      e: "CR = C<sub>u</sub>/(C<sub>u</sub>+C<sub>o</sub>) – the underage cost divided by the <i>sum of underage and overage costs</i> (that is what ‘total cost’ means here). CR equals P(Demand ≤ Q*), the probability of <b>not</b> stocking out; the probability of selling all units is P(D ≥ Q*) = 1 − CR, so (a) is wrong. It is not a stock level or lead-time factor.", tag: "Newsvendor" },
    { q: "31. Which of these is an input to a transportation model?", o: ["Demand at destinations", "Supply at sources", "Transportation costs per route", "All of the above"], a: 3,
      e: "A transportation model needs all three: supply (capacity) at each source, demand at each destination and the unit cost matrix c<sub>ij</sub>. The output is the shipment quantities x<sub>ij</sub>.", tag: "Transportation modeling" },
    { q: "32. Predictive analytics uses which type of data?", o: ["Only current data", "Historical data to predict future outcomes", "Randomized data", "Only qualitative data"], a: 1,
      e: "Predictive models learn patterns from historical (and current) data and project them forward. ‘Only current’ or ‘only qualitative’ is too restrictive; randomized data is used in simulation, not as the basis of prediction.", tag: "Predictive analytics" },
    { q: "33. In Solver, constraints represent:", o: ["Possible objective values", "Limitations on resources or variables", "Data input range", "Solution output"], a: 1,
      e: "Constraints are the rules the solution must obey – factory capacity ≤ 350, warehouse receipt = demand, shipments ≥ 0, integer. The objective value, inputs and outputs are different parts of the model.", tag: "Excel Solver" },
    { q: "34. Mass customization enhances customer satisfaction by:", o: ["Reducing product diversity", "Tailoring products to customer preferences", "Limiting product options", "Increasing price rigidity"], a: 1,
      e: "Customers get what they personally want (size, colour, features) – e.g. a Domino’s pizza with your own toppings, made in minutes. The other options reduce choice or flexibility.", tag: "Mass customization" },
    { q: "35. Forecasting error indicates:", o: ["The deviation between actual and predicted demand", "Inventory surplus", "Manufacturing defect", "Order fulfillment rate"], a: 0,
      e: "Forecast error e<sub>t</sub> = Actual<sub>t</sub> − Forecast<sub>t</sub>. Summaries: MAD/MAE, MSE, MAPE, bias. Surplus inventory may be a <i>result</i> of forecast error but is not its definition.", tag: "Forecasting" },
    { q: "36. Which analytical technique is often used to model transportation problems?", o: ["Linear programming", "Regression analysis", "Decision trees", "Correlation analysis"], a: 0,
      e: "The transportation problem is a special linear program (linear cost objective, linear supply/demand constraints), solved by Simplex/transportation methods or Excel Solver’s Simplex LP. The others are statistical/decision tools.", tag: "Transportation modeling" },
    { q: "37. A demand fulfillment strategy that reduces lost sales is:", o: ["Safety stock optimization", "Production delay", "Price hike", "Supplier elimination"], a: 0,
      e: "Right-sized safety stock absorbs demand and lead-time variability so customers find the product on the shelf. Delaying production, raising prices or cutting suppliers would increase lost sales.", tag: "Service level" },
    { q: "38. Demand forecasting models are primarily:", o: ["Descriptive", "Predictive", "Prescriptive", "Diagnostic"], a: 1,
      e: "Forecasts estimate future demand → predictive. Descriptive reports what happened, diagnostic explains why, prescriptive recommends what to do.", tag: "Analytics types" },
    { q: "39. The risk of overstocking leads to:", o: ["Higher holding costs", "Lower service levels", "Shorter lead time", "Increased flexibility"], a: 0,
      e: "Excess stock ties up cash and adds storage, insurance, obsolescence and markdown costs. Overstocking actually raises (not lowers) service level; it does not shorten lead time or add flexibility.", tag: "Inventory optimization" },
    { q: "40. Price optimization often uses:", o: ["Predictive demand elasticity models", "Safety stock models", "Network flow analysis", "Regression trees"], a: 0,
      e: "Price optimization predicts demand at each candidate price using elasticity / demand-response models and then picks the price with highest profit. Safety stock is inventory, network flow is transportation, regression trees are a general ML method.", tag: "Price optimization" },
    { q: "41. A key advantage of mass customization is:", o: ["Increased standardization", "Economies of scale with personalization", "Reduced flexibility", "Longer lead times"], a: 1,
      e: "The main benefit is personalization while still enjoying scale economies. More standardization (a) is mass production; reduced flexibility (c) and longer lead times (d) are disadvantages.", tag: "Mass customization" },
    { q: "42. The Newsvendor model is an example of:", o: ["Descriptive analytics", "Prescriptive analytics under uncertainty", "Predictive analytics only", "Simulation modeling"], a: 1,
      e: "It uses a predicted demand distribution (predictive input) but its output is a <b>recommended order quantity</b> – a prescriptive decision under uncertainty. It is an analytical optimization model, not a simulation (though it can be checked by simulation).", tag: "Newsvendor" },
    { q: "43. In Solver, the objective function can be:", o: ["Maximized or minimized", "Only maximized", "Only minimized", "Fixed"], a: 0,
      e: "Solver’s ‘To:’ option offers Max, Min or Value Of – so the objective can be maximised (profit) or minimised (cost); it can even be set to a target value.", tag: "Excel Solver" },
    { q: "44. A higher service level in inventory optimization implies:", o: ["More frequent stockouts", "Fewer backorders", "Lower responsiveness", "Higher uncertainty"], a: 1,
      e: "Service level = probability of not stocking out in a cycle (or share of demand met). Higher service level → fewer stockouts and backorders, at the price of more safety stock.", tag: "Service level" },
    { q: "45. Demand uncertainty can be mitigated by:", o: ["Increasing lead times", "Improving forecasting accuracy", "Ignoring customer demand", "Reducing data collection"], a: 1,
      e: "Better forecasts shrink the error σ, so less safety stock is needed. Longer lead times (a) increase exposure to uncertainty; ignoring demand or collecting less data make it worse.", tag: "Demand uncertainty" },
    { q: "46. Transportation modeling provides insight into:", o: ["Customer demographics", "Cost-efficient logistics network design", "Product innovation", "Quality inspection"], a: 1,
      e: "By showing which lanes are used, which plants are capacity-bound and how costs change with what-if analysis, transportation models guide cost-efficient logistics network design.", tag: "Transportation modeling" },
    { q: "47. Which function is optimized in the Newsvendor model?", o: ["Expected profit", "Expected loss", "Transportation cost", "Supplier reliability"], a: 0,
      e: "The classic formulation maximises <b>expected profit</b>. (Minimising expected under/overage cost gives the same Q* – it is an equivalent view – but the QB key takes the profit form.) Transport cost and supplier reliability are not part of the model.", tag: "Newsvendor" },
    { q: "48. What is the best tool to simulate uncertainty in demand fulfillment?", o: ["Monte Carlo simulation", "Solver", "Pivot Table", "Histogram"], a: 0,
      e: "Monte Carlo generates random demand values from a distribution (e.g. =NORM.INV(RAND(),μ,σ) in Excel) and repeats the calculation thousands of times. Solver optimizes, pivot tables summarise, histograms display.", tag: "Predictive analytics" },
    { q: "49. In the Solver tool, decision variables represent:", o: ["Values to be determined for optimization", "Constraints of the problem", "Constants in the model", "Output results"], a: 0,
      e: "Decision variables (‘By Changing Variable Cells’) are the unknowns Solver changes – e.g. units shipped on each route. Constants are parameters (costs, capacities); constraints are limits; the objective cell is the output.", tag: "Excel Solver" },
    { q: "50. The key output of demand fulfillment analytics is:", o: ["Optimal inventory, pricing, and distribution decisions", "Product quality report", "Supplier contracts", "Employee performance data"], a: 0,
      e: "The whole module – price optimization, inventory optimization, transportation/Solver, postponement, newsvendor – produces decisions on how much to stock, what to charge and how to ship. The others belong to quality, procurement and HR.", tag: "Demand fulfillment" }
  ],
  partB: [
    { q: "<b>1. Price Optimization.</b> A retailer sells a product for ₹100 at a demand of 1000 units. When the price is increased to ₹120, demand falls to 800 units. What is the price elasticity of demand?", o: ["-0.8", "-1.0", "-1.2", "-1.5"], a: 1,
      e: `<b>Formula:</b> Price elasticity E = %ΔQ ÷ %ΔP (percentage changes measured from the starting point, as the QB does).<br>
<b>Step 1:</b> %ΔQ = (800 − 1000) / 1000 = −200/1000 = −0.20 (−20%).<br>
<b>Step 2:</b> %ΔP = (120 − 100) / 100 = 20/100 = +0.20 (+20%).<br>
<b>Step 3:</b> E = −0.20 / 0.20 = <b>−1.0</b> (no units – it is a ratio of percentages).<br>
<b>Interpretation:</b> |E| = 1 → <i>unit elastic</i>: a 1% price rise cuts demand by about 1%, so revenue hardly changes (₹1,00,000 at ₹100 vs ₹96,000 at ₹120). Whether the higher price is better depends on unit cost – at a unit cost of ₹60, profit rises from ₹40,000 to ₹48,000.<br>
<i>Note:</i> if the <b>midpoint (arc)</b> formula is used, E = (−200/900) ÷ (20/110) = −0.222/0.182 = −1.22 ≈ −1.2 (option c). The QB uses the simple point formula, so the key (b) is consistent with its method – see Errata.`, tag: "Price elasticity" },
    { q: "<b>2. Newsvendor Problem.</b> A newspaper vendor pays ₹15 per paper and sells it for ₹25. Unsold papers have no value. If the demand is normally distributed with mean = 100 and σ = 20, the critical ratio (Cu/(Cu+Co)) is:", o: ["0.4", "0.5", "0.6", "0.7"], a: 0,
      e: `<b>Key printed in QB:</b> first ‘Answer: C’, then the QB itself prints a correction “✅ Correct Answer: A (0.4)”. The corrected key A is right.<br>
<b>Step 1 – Underage cost</b> (profit lost on each paper we were short): C<sub>u</sub> = price − cost = 25 − 15 = ₹10.<br>
<b>Step 2 – Overage cost</b> (loss on each unsold paper): C<sub>o</sub> = cost − salvage = 15 − 0 = ₹15.<br>
<b>Step 3 – Critical ratio:</b> CR = C<sub>u</sub>/(C<sub>u</sub>+C<sub>o</sub>) = 10/(10+15) = 10/25 = <b>0.40</b>.<br>
<b>Going one step further (optimal order):</b> z = NORM.S.INV(0.40) = −0.253 → Q* = μ + zσ = 100 + (−0.253)(20) = 94.9 ≈ <b>95 papers</b>.<br>
<b>Interpretation:</b> because a leftover paper (₹15 lost) hurts more than a missed sale (₹10 lost), the vendor should order slightly <i>less</i> than average demand. Option (c) 0.6 is what you get if you wrongly swap C<sub>u</sub> and C<sub>o</sub> (15/25).`, tag: "Newsvendor" },
    { q: "<b>3. Inventory Optimization.</b> A warehouse holds average inventory of 500 units at a unit cost of ₹200. The annual holding cost rate is 10%. What is the annual holding cost?", o: ["₹5,000", "₹8,000", "₹10,000", "₹12,000"], a: 2,
      e: `<b>Formula:</b> Annual holding cost = Average inventory × Unit cost × Holding cost rate (i).<br>
<b>Substitution:</b> = 500 units × ₹200/unit × 0.10 per year.<br>
<b>Arithmetic:</b> 500 × 200 = ₹1,00,000 worth of stock on average; × 0.10 = <b>₹10,000 per year</b>.<br>
<b>Interpretation:</b> every rupee of stock sitting in the warehouse costs 10 paise a year (capital, space, insurance, obsolescence) – this is the cost that inventory optimization tries to trade off against service level. (a) ₹5,000 would come from wrongly halving the average inventory a second time.`, tag: "Holding cost" },
    { q: "<b>4. Forecasting Accuracy.</b> Forecasted demand = 1200, Actual demand = 1000. Find the Mean Absolute Percentage Error (MAPE).", o: ["10%", "15%", "20%", "25%"], a: 2,
      e: `<b>Formula:</b> MAPE = (1/n) Σ |A<sub>t</sub> − F<sub>t</sub>| / A<sub>t</sub> × 100. With one period, n = 1.<br>
<b>Substitution:</b> |1000 − 1200| / 1000 × 100 = 200/1000 × 100.<br>
<b>Answer:</b> <b>20%</b>.<br>
<b>Interpretation:</b> the forecast missed by one-fifth of actual demand; because forecast > actual, this is an <i>over-forecast</i> (positive bias) that would leave about 200 extra units in stock. Note that MAPE divides by <b>actual</b> demand; dividing by the forecast (200/1200 = 16.7%) is a common mistake.`, tag: "Forecast error" },
    { q: "<b>5. Transportation Modeling.</b> If total transportation cost is ₹50,000 and 1,000 units are shipped, what is the average cost per unit?", o: ["₹40", "₹45", "₹50", "₹55"], a: 2,
      e: `<b>Formula:</b> Average transport cost per unit = Total transportation cost ÷ Units shipped.<br>
<b>Substitution:</b> ₹50,000 ÷ 1,000 units = <b>₹50 per unit</b>.<br>
<b>Interpretation:</b> this KPI lets a manager compare lanes, carriers or months – if a Solver re-allocation brings total cost to ₹45,000 for the same 1,000 units, the cost per unit falls to ₹45 (a 10% saving).`, tag: "Transportation cost" },
    { q: "<b>6. Safety Stock Calculation.</b> Average daily demand = 80 units, lead time = 5 days, and standard deviation of demand = 10 units. For a 95% service level (z = 1.65), find safety stock.", o: ["60 units", "70 units", "75 units", "80 units"], a: 1,
      e: `<b>⚠ QB key says (b) 70 units, but its own arithmetic is wrong – none of the options is correct.</b><br>
<b>Formula:</b> Safety stock SS = z × σ<sub>d</sub> × √L (σ<sub>d</sub> = std. dev. of <i>daily</i> demand, L = lead time in days).<br>
<b>Substitution:</b> SS = 1.65 × 10 × √5.<br>
<b>Arithmetic:</b> √5 = 2.236 → 1.65 × 10 = 16.5 → 16.5 × 2.236 = <b>36.9 ≈ 37 units</b> (the QB prints 73.6, which is about double the correct value).<br>
<b>Reorder point:</b> ROP = d × L + SS = 80 × 5 + 37 = 400 + 37 = <b>437 units</b>.<br>
<b>Interpretation:</b> 37 extra units cover demand variability during the 5-day lead time so that 95% of replenishment cycles have no stockout. In the exam, show the correct working (≈37 units) and mention the key; of the printed options the nearest is (a) 60. See Errata.`, tag: "Safety stock" },
    { q: "<b>7. Price Optimization (Profit).</b> Selling price per unit = ₹250, variable cost = ₹150, and fixed cost = ₹20,000. How many units must be sold to break even?", o: ["150 units", "200 units", "250 units", "300 units"], a: 1,
      e: `<b>Formula:</b> Break-even quantity Q<sub>BE</sub> = Fixed cost ÷ (Selling price − Variable cost) = F ÷ contribution per unit.<br>
<b>Step 1:</b> Contribution per unit = 250 − 150 = ₹100.<br>
<b>Step 2:</b> Q<sub>BE</sub> = 20,000 ÷ 100 = <b>200 units</b>.<br>
<b>Check:</b> Revenue 200 × 250 = ₹50,000; Cost 20,000 + 200 × 150 = ₹50,000 → profit 0 ✔.<br>
<b>Interpretation:</b> every unit beyond 200 adds ₹100 profit. A price cut to ₹225 would lower contribution to ₹75 and raise break-even to 267 units – which is why pricing decisions must be linked to the demand response.`, tag: "Break-even" },
    { q: "<b>8. Transportation Capacity.</b> Plant A can ship 400 units, Plant B can ship 600 units. Total demand across all destinations = 900 units. How many units will remain unused in total capacity?", o: ["50", "80", "100", "120"], a: 2,
      e: `<b>Step 1 – Total supply:</b> 400 + 600 = 1,000 units.<br>
<b>Step 2 – Unused capacity:</b> Supply − Demand = 1,000 − 900 = <b>100 units</b>.<br>
<b>Interpretation:</b> supply ≠ demand, so this is an <b>unbalanced</b> transportation problem. To solve it by the transportation method we add a <i>dummy destination</i> with demand 100 and zero shipping cost; whatever the model ‘ships’ to the dummy is the capacity left idle (in Excel Solver we simply write supply constraints as ≤ instead of =).`, tag: "Unbalanced transportation" },
    { q: "<b>9. Forecasting.</b> Using a 3-month moving average, find the forecast for month 4 given demands: Month 1 = 100, Month 2 = 150, Month 3 = 200.", o: ["150", "160", "170", "180"], a: 0,
      e: `<b>Key printed in QB:</b> first ‘Answer: C’, then the QB prints the correction “✅ Correct Answer: A (150)”. A is right.<br>
<b>Formula:</b> F<sub>4</sub> = (D<sub>1</sub> + D<sub>2</sub> + D<sub>3</sub>) / 3.<br>
<b>Substitution:</b> (100 + 150 + 200) / 3 = 450 / 3 = <b>150 units</b>.<br>
<b>Interpretation:</b> the simple moving average gives equal weight to the three months, so it <i>lags</i> a rising trend (demand is growing by 50 a month, yet the forecast is only 150). A weighted MA with weights 3-2-1 (recent heaviest) gives (3×200 + 2×150 + 1×100)/6 = 1000/6 = 166.7 ≈ 170 – probably where the original key ‘C’ came from.`, tag: "Moving average" },
    { q: "<b>10. Expected Monetary Value (Decision Analysis).</b> A company faces two demand scenarios: High demand (P = 0.6, profit = ₹80,000); Low demand (P = 0.4, profit = ₹40,000). What is the Expected Monetary Value (EMV)?", o: ["₹50,000", "₹56,000", "₹60,000", "₹64,000"], a: 3,
      e: `<b>Key printed in QB:</b> first ‘Answer: C’, then the QB prints the correction “✅ Correct Answer: D (₹64,000)”. D is right.<br>
<b>Formula:</b> EMV = Σ P(scenario) × Payoff(scenario).<br>
<b>Substitution:</b> EMV = 0.6 × 80,000 + 0.4 × 40,000 = 48,000 + 16,000 = <b>₹64,000</b>.<br>
<b>Interpretation:</b> if this decision were repeated many times, the average profit would be ₹64,000. The range (₹40,000–₹80,000) shows the <i>risk</i>; σ = √[0.6(16,000)² + 0.4(24,000)²] = ₹19,596. Option (c) ₹60,000 is the simple average that ignores probabilities.`, tag: "EMV / decision analysis" }
  ],
  partC: [
    { q: "1. Explain the concept of demand fulfillment in supply chain management. How can optimizing inventory levels across a distribution network help meet service levels while minimizing costs? Provide a short example.", tag: "Demand fulfillment & inventory",
      ans: `<h5>Introduction – what is demand fulfillment?</h5>
<p><b>Demand fulfillment</b> is the set of processes that turn a customer order into a delivered product – getting the <b>right product to the right place at the right time, in the right quantity and at the right cost</b>. <b>Demand fulfillment analytics</b> uses data, statistical methods and optimization to make these decisions. Its four building blocks (class deck) are:</p>
<ul><li><b>Demand–supply matching</b> – aligning available stock and capacity with customer orders.</li>
<li><b>Order fulfillment &amp; allocation</b> – deciding which warehouse/plant serves which order or region.</li>
<li><b>Service level &amp; fill rate</b> – measuring how completely demand is met (cycle service level = P(no stockout in a cycle); fill rate = units shipped from stock ÷ units ordered).</li>
<li><b>Backorders, stockouts &amp; lost sales</b> – the consequences of unmet demand (delayed revenue, lost revenue, lost goodwill).</li></ul>
<h5>Why inventory optimization across the network matters</h5>
<p>Inventory is the buffer that lets a firm fulfil demand instantly. Too little → stockouts and lost sales; too much → high <b>holding (carrying) cost</b> (capital, space, insurance, obsolescence, typically 15–25% of item value per year). Inventory optimization decides <b>how much stock to keep at each location</b> of a multi-echelon network (plant → DC → stores) using:</p>
<ul><li><b>Safety stock</b> SS = z·σ<sub>d</sub>·√L – sized for the target service level (z = 1.65 for 95%).</li>
<li><b>Reorder point</b> ROP = d·L + SS and <b>EOQ</b> = √(2DS/H) – when and how much to replenish.</li>
<li><b>Centralized vs decentralized stock</b> – pooling demand in fewer locations reduces total safety stock (risk pooling).</li>
<li><b>Allocation among DCs</b> – placing fast movers close to customers, slow movers centrally; rebalancing between DCs.</li></ul>
<p>The objective is to <b>minimize total inventory + logistics cost subject to the required service level</b>.</p>
<h5>Short numerical example (risk pooling)</h5>
<p>An electronics retailer serves 3 regions. Weekly demand in each region has σ = 100 units, lead time = 1 week, target service level 95% (z = 1.65), item value ₹5,000, holding rate 20%/yr.</p>
<table><tr><th>Design</th><th>Safety stock</th><th>Annual holding cost of SS</th></tr>
<tr><td>3 regional warehouses</td><td>3 × 1.65 × 100 = 495 units</td><td>495 × 5,000 × 0.2 = ₹4,95,000</td></tr>
<tr><td>1 central DC (σ = 100√3 = 173)</td><td>1.65 × 173 = 286 units</td><td>286 × 5,000 × 0.2 = ₹2,86,000</td></tr></table>
<p>Same 95% service level, <b>209 fewer units and ₹2.09 lakh less holding cost</b> per year. The trade-off: the central DC is farther from customers, so outbound transport cost and delivery time rise – analytics compares both and may choose a hybrid (fast movers regional, slow movers central). Allocation analytics then decides which warehouse supplies each region so that transport cost is minimum and no region stocks out.</p>
<h5>Everyday analogy</h5>
<p>A family keeps one big stock of rice in the kitchen instead of a separate bag in every room – the total needed for ‘safety’ is much smaller, but someone must walk to the kitchen (transport).</p>
<h5>Conclusion</h5>
<p>Demand fulfillment links forecasting, inventory, allocation and transport. Optimizing inventory across the network – right safety stock, smart positioning and pooling – lets a firm hit its service-level target with the minimum total cost, as Amazon and Walmart do with their multi-tier fulfilment centres.</p>`,
      pts: ["Definition: right product, place, time, quantity and cost", "Elements: demand–supply matching, order allocation, service level/fill rate, backorders/stockouts/lost sales", "Trade-off: service level vs holding (carrying) cost", "Tools: safety stock z·σ·√L, ROP, EOQ, multi-echelon placement", "Centralized vs decentralized inventory and risk pooling (√n effect)", "Worked example with numbers showing cost saved at same service level", "Allocation of warehouses to regions to minimize transport cost while avoiding stockouts"] },

    { q: "2. Discuss how price optimization can influence demand and profitability in a supply chain. Illustrate your answer with a simple numerical example showing the effect of changing price on demand.", tag: "Price optimization",
      ans: `<h5>Introduction</h5>
<p><b>Price optimization</b> determines the selling price that maximizes <b>profit, revenue or market share</b>, taking into account how customers respond to price and market conditions. In a supply chain, price is a <b>lever on demand</b>: it changes how much must be produced, stored and shipped, so it affects both the revenue line and the cost line.</p>
<h5>Key concepts (class deck)</h5>
<ul><li><b>Price–demand relationship</b> – usually downward sloping; a linear model is Q = a − bP.</li>
<li><b>Price elasticity of demand</b> E = %ΔQ / %ΔP. |E| &gt; 1 elastic (price cut raises revenue), |E| &lt; 1 inelastic (price rise raises revenue), |E| = 1 unit elastic.</li>
<li><b>Dynamic &amp; promotional pricing</b> – adjusting price by time, channel or offer (airline fares, Uber surge, Flipkart Big Billion Days).</li>
<li><b>Pricing under uncertainty</b> – sensitivity analysis: how profit changes if demand response or cost differs from the estimate.</li></ul>
<h5>Effect on the supply chain</h5>
<ul><li><b>Demand shaping</b>: discounts in slack periods fill idle capacity; higher prices in peak periods ration scarce stock.</li>
<li><b>Bullwhip risk</b>: deep, irregular promotions create order spikes (forward buying) – stable ‘every day low price’ (Walmart) smooths demand.</li>
<li><b>Inventory clearance</b>: markdown optimization for seasonal goods (Zara, fashion) recovers value from leftovers.</li>
<li><b>Profit, not volume</b>: the profit-maximizing price balances margin per unit against units sold.</li></ul>
<h5>Numerical illustration</h5>
<p>A retailer sells 1,000 units at ₹100 and 800 units at ₹120 (QB Part B Q1). Elasticity = (−200/1000)/(20/100) = <b>−1.0</b>. Fitting a straight line through the two points: b = 200/20 = 10, a = 1000 + 10×100 = 2000 → <b>Q = 2000 − 10P</b>. Unit cost c = ₹60.</p>
<table><tr><th>Price ₹</th><th>Demand</th><th>Revenue ₹</th><th>Profit = (P−60)Q ₹</th></tr>
<tr><td>90</td><td>1,100</td><td>99,000</td><td>33,000</td></tr>
<tr><td>100</td><td>1,000</td><td>1,00,000</td><td>40,000</td></tr>
<tr><td>120</td><td>800</td><td>96,000</td><td>48,000</td></tr>
<tr><td><b>130</b></td><td><b>700</b></td><td>91,000</td><td><b>49,000 (max)</b></td></tr>
<tr><td>150</td><td>500</td><td>75,000</td><td>45,000</td></tr></table>
<p>Calculus check: Profit π = (P − c)(a − bP); dπ/dP = 0 gives <b>P* = (a/b + c)/2 = (200 + 60)/2 = ₹130</b>. Revenue is highest at P = a/2b = ₹100, but <b>profit</b> is highest at ₹130 – and at ₹130 the firm also needs to produce, store and ship 300 fewer units than at ₹100, lowering inventory and transport needs.</p>
<h5>Everyday analogy</h5>
<p>A college canteen raising samosa price from ₹15 to ₹20 sells fewer samosas but may earn more profit and waste less oil and dough – up to a point, after which students walk to the tea stall outside.</p>
<h5>Conclusion</h5>
<p>Price optimization uses elasticity models to find the price that maximizes profit while matching demand to supply capacity. Because price drives volume, pricing and supply-chain planning must be done together (Excel Solver with GRG Nonlinear can solve such problems).</p>`,
      pts: ["Definition: price that maximizes profit/revenue/market share given demand response", "Price elasticity formula and elastic/inelastic interpretation", "Price–demand model (e.g. Q = a − bP); dynamic, promotional pricing, pricing under uncertainty", "Supply-chain impact: demand shaping, capacity use, bullwhip from promotions, markdowns", "Numerical table showing demand, revenue and profit at several prices", "Profit-maximizing price differs from revenue-maximizing price", "Sensitivity analysis / Solver (GRG Nonlinear) for pricing"] },

    { q: "3. Explain how transportation modeling can be used to minimize logistics costs. How can tools like Excel Solver be used to determine the optimal allocation of shipments between multiple warehouses and customers?", tag: "Transportation & Solver",
      ans: `<h5>Introduction</h5>
<p><b>Transportation modeling</b> determines the optimal movement of products from <b>sources</b> (plants, suppliers, warehouses) to <b>destinations</b> (DCs, customers) so that total transportation cost is minimum while every supply limit and demand requirement is respected. It is a special <b>linear programming (LP)</b> model.</p>
<h5>Model formulation</h5>
<ul><li><b>Decision variables</b>: x<sub>ij</sub> = units shipped from source i to destination j.</li>
<li><b>Objective</b>: Minimize Z = Σ<sub>i</sub>Σ<sub>j</sub> c<sub>ij</sub>x<sub>ij</sub> (c<sub>ij</sub> = cost per unit on route i→j, from the transportation cost matrix).</li>
<li><b>Supply constraints</b>: Σ<sub>j</sub> x<sub>ij</sub> ≤ S<sub>i</sub> for each source.</li>
<li><b>Demand constraints</b>: Σ<sub>i</sub> x<sub>ij</sub> = D<sub>j</sub> (or ≥) for each destination.</li>
<li><b>Non-negativity</b> x<sub>ij</sub> ≥ 0 (integer if units are indivisible).</li>
<li><b>Balanced</b> if ΣS = ΣD; otherwise <b>unbalanced</b> – add a dummy source/destination with zero cost.</li></ul>
<h5>How it minimizes logistics cost</h5>
<p>It systematically chooses cheap lanes, uses capacity where it is cheapest, shows which plants are bottlenecks (shadow prices), and supports <b>what-if / sensitivity analysis</b> (fuel price rise, closing a plant, a new DC).</p>
<h5>Solving with Excel Solver – steps</h5>
<ol><li>Enter the cost matrix (e.g. B3:E5), supplies and demands.</li>
<li>Create a blank shipment grid of the same size (B9:E11) – the <b>decision variable cells</b>.</li>
<li>Row totals =SUM(B9:E9) (shipped from each factory) and column totals (received by each warehouse).</li>
<li>Objective cell: =SUMPRODUCT(B3:E5, B9:E11).</li>
<li>Data → Solver: Set Objective = total cost, <b>To: Min</b>, By Changing B9:E11; constraints: row totals ≤ capacity, column totals = demand, (optional int); tick ‘Make unconstrained variables non-negative’; method <b>Simplex LP</b>.</li>
<li>Solve → read the allocation, minimum cost, check all demands met; generate the <b>Sensitivity Report</b> (reduced costs, shadow prices).</li></ol>
<h5>Worked example (class deck: 3 factories, 4 warehouses)</h5>
<table><tr><th>Cost ₹/unit</th><th>W1</th><th>W2</th><th>W3</th><th>W4</th><th>Supply</th></tr>
<tr><td>F1</td><td>8</td><td>6</td><td>10</td><td>9</td><td>350</td></tr>
<tr><td>F2</td><td>9</td><td>12</td><td>13</td><td>7</td><td>500</td></tr>
<tr><td>F3</td><td>14</td><td>9</td><td>16</td><td>5</td><td>400</td></tr>
<tr><td>Demand</td><td>450</td><td>200</td><td>300</td><td>300</td><td>1250 = 1250</td></tr></table>
<p>A naive North-West-corner plan costs ₹11,800. Solver’s optimum: <b>F1→W2 100, F1→W3 250, F2→W1 450, F2→W3 50, F3→W2 100, F3→W4 300</b>; cost = 600 + 2,500 + 4,050 + 650 + 900 + 1,500 = <b>₹10,200</b> (13.6% saving). Every warehouse gets exactly its demand and every factory is fully used. This answers the deck’s four questions: how much each factory ships, which factory supplies which warehouse, the minimum cost, and whether all demand is satisfied.</p>
<h5>Everyday analogy</h5>
<p>Like a Swiggy dispatcher assigning orders from several kitchens to customers so total rider-kilometres are least, without any kitchen cooking more than it can.</p>
<h5>Conclusion</h5>
<p>Transportation modeling converts a messy shipping decision into a clear LP; Excel Solver makes it solvable in minutes and adds integer/binary options and sensitivity analysis for network decisions.</p>`,
      pts: ["Definition: optimal flow from sources to destinations at minimum cost", "Formulation: x_ij, Min Z = ΣΣ c_ij x_ij, supply ≤, demand =, non-negativity", "Balanced vs unbalanced (dummy row/column)", "Solver steps: decision cells, SUMPRODUCT objective, constraints, Simplex LP", "Interpreting results and sensitivity report (shadow prices, reduced costs)", "Worked numerical allocation with total cost", "What-if analysis for network design"] },

    { q: "4. Define delayed differentiation and mass customization in the context of supply chains. Explain how these strategies can improve service levels while controlling inventory costs, using an example scenario.", tag: "Postponement & mass customization",
      ans: `<h5>Definitions</h5>
<p><b>Delayed differentiation (postponement)</b> is a supply-chain strategy in which product customization is <b>delayed until actual customer demand is known</b>. A common, generic base product is made in advance; the final, variety-creating step (packaging, labelling, colouring, configuration) is done only after the order arrives.</p>
<p><b>Mass customization</b> is the ability to provide <b>individually tailored products at near mass-production cost and speed</b> – it combines customization with economies of scale, typically using modular design, flexible processes and postponement.</p>
<h5>How it works (class deck flow)</h5>
<p><b>Common base product</b> (made to stock, generic) → <b>customer order received</b> (demand becomes known) → <b>final customization</b> (packaging, labelling, configuration). The point where the product becomes specific is the <b>push–pull boundary / decoupling point</b>: upstream is forecast-driven, downstream is order-driven.</p>
<h5>Benefits</h5>
<ul><li><b>Reduced inventory risk</b> – forecasting a generic product is far more accurate than forecasting each variant (aggregate forecasts are better).</li>
<li><b>Less finished-goods inventory</b> – stock is held as undifferentiated items; safety stock is pooled across variants.</li>
<li><b>Flexible manufacturing &amp; distribution</b> – the same base can be turned into whichever variant sells.</li>
<li><b>Better fit to demand uncertainty</b> – fewer stockouts of popular variants and fewer leftovers of unpopular ones → higher service level.</li></ul>
<h5>Example scenario (numerical)</h5>
<p>A paint company sells 4 shades. Weekly demand for each shade: mean 100 litres, σ = 40, independent; lead time 1 week; 95% service (z = 1.65).</p>
<table><tr><th>Strategy</th><th>Safety stock</th></tr>
<tr><td>Make-to-stock 4 finished shades</td><td>4 × 1.65 × 40 = <b>264 litres</b></td></tr>
<tr><td>Hold white base, tint at dealer (postponement)</td><td>1.65 × 40 × √4 = <b>132 litres</b></td></tr></table>
<p>The same 95% service level needs <b>50% less safety stock</b>; and because any litre of base can become any shade, a sudden craze for one shade no longer causes a stockout. This is exactly what <b>Asian Paints</b> does with in-store tinting machines offering 1,800+ shades from a few bases. Cost of the strategy: tinting machines at dealers, slightly longer order-to-delivery time and possibly higher unit processing cost.</p>
<h5>Other real examples</h5>
<ul><li><b>Benetton</b> – knits undyed sweaters, dyes them after seeing which colours sell.</li>
<li><b>HP DeskJet</b> – generic printer shipped to regional DCs; country-specific power supply and manuals added locally.</li>
<li><b>Dell</b> – build-to-order PCs from standard modules (mass customization).</li>
<li><b>Nike By You / Domino’s</b> – customer-designed products assembled from standard components.</li></ul>
<h5>Everyday analogy</h5>
<p>A pani-puri vendor fills each puri only when you order – the puris and fillings are stored generic, so he never wastes pre-filled puris and serves sweet or spicy exactly as you like.</p>
<h5>Conclusion</h5>
<p>Postponement and mass customization let firms offer wide variety and high service levels without a matching explosion in inventory – a key demand-fulfillment strategy when variety is high and demand for individual variants is uncertain.</p>`,
      pts: ["Definition of delayed differentiation / postponement (customize after demand known)", "Definition of mass customization (customization + economies of scale)", "Flow: common base → customer order → final customization; push–pull boundary", "Benefits: reduced inventory risk, less finished goods, flexibility, better fit to uncertainty", "Risk pooling: safety stock reduced by √n", "Numerical or descriptive example scenario (paint tinting, Benetton, HP, Dell)", "Costs / limitations: process redesign, slightly longer lead time"] },

    { q: "5. Describe the Newsvendor model and its relevance in managing demand uncertainty. Explain how overstock and understock costs are balanced to determine the optimal order quantity, with a simple numerical illustration.", tag: "Newsvendor model",
      ans: `<h5>Introduction</h5>
<p>The <b>Newsvendor model</b> is a fundamental <b>single-period inventory model</b> for products that have a limited selling period or lose value after it – newspapers, fashion, flowers, food, festival items, seasonal goods. One order is placed <b>before</b> demand is known; there is no chance to reorder.</p>
<h5>Relevance to demand uncertainty</h5>
<p>Demand is random (described by a probability distribution, often normal with mean μ and std. dev. σ). Ordering too many leaves unsold stock; ordering too few loses sales. The model converts this uncertainty into a <b>prescriptive</b> decision – the order quantity that maximizes expected profit.</p>
<h5>The two costs</h5>
<ul><li><b>Underage (understock) cost C<sub>u</sub></b> – cost of ordering one unit too few = lost margin = price − cost (+ lost goodwill).</li>
<li><b>Overage (overstock) cost C<sub>o</sub></b> – cost of ordering one unit too many = cost − salvage value (+ disposal).</li></ul>
<h5>Balancing the costs – the critical ratio</h5>
<p>Consider adding the Q-th unit. It is sold with probability P(D ≥ Q), earning C<sub>u</sub>; it is left over with probability P(D &lt; Q), losing C<sub>o</sub>. Keep adding units while expected gain ≥ expected loss. The optimum is reached when</p>
<p><b>P(D ≤ Q*) = CR = C<sub>u</sub> / (C<sub>u</sub> + C<sub>o</sub>)</b>; for normal demand <b>Q* = μ + z·σ</b>, z = NORM.S.INV(CR).</p>
<p>If C<sub>u</sub> &gt; C<sub>o</sub> (high margin, cheap leftovers) → CR &gt; 0.5 → order <b>more</b> than mean demand; if C<sub>o</sub> &gt; C<sub>u</sub> → order <b>less</b> than the mean.</p>
<h5>Numerical illustration</h5>
<p>A shop buys Diwali decorative lamps at ₹60, sells at ₹100; leftovers are sold after Diwali at ₹30. Demand ~ Normal(μ = 500, σ = 100).</p>
<ul><li>C<sub>u</sub> = 100 − 60 = ₹40; C<sub>o</sub> = 60 − 30 = ₹30.</li>
<li>CR = 40 / (40 + 30) = <b>0.571</b>.</li>
<li>z = NORM.S.INV(0.571) ≈ <b>0.18</b>.</li>
<li>Q* = 500 + 0.18 × 100 = <b>518 lamps</b>.</li>
<li>Expected outcome (normal loss function): ≈ 31.5 lamps of lost sales, ≈ 49.5 lamps left over, expected profit ≈ ₹17,250.</li></ul>
<p>Compare the QB newspaper case (cost ₹15, price ₹25, no salvage, μ = 100, σ = 20): C<sub>u</sub> = 10, C<sub>o</sub> = 15, CR = 0.4, z = −0.25, Q* ≈ 95 – <b>below</b> the mean because leftovers are costlier than missed sales.</p>
<h5>Assumptions</h5>
<ul><li>Single period, one order; demand distribution known; costs linear and known; no inventory carried to the next period (only salvage).</li></ul>
<h5>Applications</h5>
<p>Retail and fashion buying (Zara season orders), newspapers and magazines, bakeries and food, airline overbooking, hotel rooms, festival and monsoon products, capacity reservation.</p>
<h5>Everyday analogy</h5>
<p>Mom deciding how many chapatis to make for guests: too few and someone stays hungry (embarrassing → high C<sub>u</sub>), too many and leftovers go to tomorrow’s breakfast (low C<sub>o</sub>) – so she makes a few more than the expected number.</p>
<h5>Conclusion</h5>
<p>The newsvendor model is the simplest rigorous way to manage demand uncertainty: it balances understock and overstock costs through the critical ratio and gives an optimal, explainable order quantity.</p>`,
      pts: ["Definition: single-period model for perishable/seasonal goods under uncertain demand", "Underage cost Cu = p − c; overage cost Co = c − s", "Critical ratio CR = Cu/(Cu+Co) = P(D ≤ Q*); marginal analysis reasoning", "Normal demand: Q* = μ + zσ", "Order above mean if Cu > Co, below if Co > Cu", "Full numerical illustration with CR, z and Q*", "Assumptions and applications (retail, fashion, newspapers, food)"] }
  ]
};
