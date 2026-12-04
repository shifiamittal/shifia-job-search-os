# Shifia Mittal: case studies

Shareable text version of the portfolio case studies. Client names are withheld and internal figures are rounded.

## 01. Deep Enterprise: from consulting projects to an AI supply chain platform
**Keystone.ai** · Enterprise AI, supply chain
**Role:** Principal PM, Technical. Strategy, roadmap, pricing and go-to-market.  
**Scope:** 30+ engineers and scientists, with the CEO and CTO

**Headline results**
- $7.5M: ARR across 5 enterprise clients
- 21–26%: better forecast accuracy (WAPE) than the client’s incumbent tool, by level
- 6 → 4 mo: platform deployment time
- $25M: annualized client savings

### The starting point
Keystone delivered demand forecasting as consulting. Each client needed about seven people on site for six months or more, and revenue grew one-for-one with headcount.

The client’s problem was familiar to any planner: inaccurate forecasts leading to overstock in some places and lost sales in others. Keystone’s problem was subtler. The same science, data engineering and interface work was being rebuilt from scratch for every client.

> The same pipelines, models and screens were being rebuilt for every client. That was a product waiting to be defined.

### My role
I wrote the strategy document that aligned the CEO and the President on becoming a product company, chose forecasting as the first product, and ran the roadmap with 30+ engineers and scientists in parallel lanes. With the CPO I organized the work into three lanes (customer data and deployment, forecasting models, the planner application) and ran weekly cross-team reviews. Customer feedback came in through lightweight interfaces from the first milestone. The platform MVP launched in three months.

### What the platform does
Four layers, built once and reused for every client.

- **Data foundation.** ERP, point-of-sale, EDI and external demand signals, unified into model-ready inputs.
- **AI forecasting.** Statistical, machine-learning, deep-learning and transformer models, with hierarchical reconciliation so forecasts agree from item level to total.
- **Monitoring and trust.** Accuracy, bias and drift detection, plus explanations of what drove each forecast.
- **Planner experience.** Forecast review, overrides and explanations in the planner’s workflow.

Forecasting was the entry point. Recommendations and agents followed on the same platform (see the Forecast Agent case study).

### Decisions that shaped it
- **Productize what repeats. Keep client-specific work adaptable.** I productized data pipelines, ML pipelines, monitoring and the application, and left data and deployment client-specific at first. Moving from consulting to product needs a deliberate boundary between what you standardize and what stays adaptable.
- **Deploy inside the client’s cloud, not as multi-tenant SaaS.** Leadership and investors wanted SaaS for the margins. Our enterprise clients had hard data-residency and environment-control requirements. I recommended a managed service in each client’s own environment, and answered the objection that it would slide us back into consulting by productizing deployment: infrastructure as code on AWS and Azure, reusable components and an upgrade process. _Outcome: About one month longer per deployment. It won two more clients with strict data-residency requirements that pure SaaS could not have served._
- **Modular services instead of a monolith.** Fortune 500 procurement wanted selective deployment, reliability isolation and low cost of change. Engineering pushed back on the timeline, so I framed it as business risk rather than tech debt: about six extra weeks up front against a rewrite roughly ten times as costly later. _Outcome: Six extra weeks. The platform passed the flagship client’s security review on time, and a second client onboarded six months later with no refactor._
- **Keep the sophisticated model. Build the layer that makes it trusted.** Planners at the flagship client overrode about half of the forecasts even though the platform was more accurate. Interviews and workflow observation surfaced two blockers: planners couldn’t see why a forecast changed, and forecasts were volatile. I kept the ensemble, added driver explanations, and moved retraining from weekly to quarterly plus on demand. I sequenced the work with RICE. I also separated two user types, planners who needed to trust the forecast and the client’s data scientists who needed to debug it, and served planners first because adoption depended on them. _Outcome: Forecast adoption rose from 50% to 60% on explainability alone. The agent took it to about 70%._
- **Start with a deliberately manual phase.** For the first clients I ran about three months of free, hands-on support, roughly one person per client across science, engineering and product. I aligned executives on the cost because it showed which pain points deserved a product fix. After the platform enhancements, support effort per client fell to about 30% of where it started.
- **Price by scope and capability.** I set tier-based subscription pricing. Tiers differed by scope (products and locations covered), by capability (forecasting, then recommendations, then agents) and by implementation. Managed services were included in the subscription at no extra charge.

### Forecast accuracy against the incumbent
Weighted absolute percentage error (WAPE) at the flagship Fortune 500 CPG client. Lower is better.

| Forecast level | Incumbent tool | Deep Enterprise | Improvement |
| --- | --- | --- | --- |
| Item, customer, location | 77% | 61% | 21% |
| Item, customer | 68% | 53% | 22% |
| Item, location | 67% | 52% | 23% |
| Item | 57% | 42% | 26% |

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Platform deployment time | 6 months | 4 months |  |
| Forecast adoption | 50% | 70% | Explainability took it to 60%, the agent to about 70%. |
| Planner override rate | 50% | 20% | Cumulative across all interventions: explanations, retraining cadence, the agent, tiered autonomy and the retrieval pipeline. |
| Revenue and impact | Consulting | $7.5M ARR | 5 enterprise clients and $25M in annualized client savings. |

### What I would do differently
I put too much early effort into model sophistication. The ensemble was accurate but volatile and hard to explain, and planners overrode it half the time. Explainability is a product problem, not only an ML problem. I now test whether users can explain and trust a model’s output before I invest in squeezing out more accuracy.

**Skills demonstrated:** 0→1 strategy, Enterprise go-to-market, Pricing and packaging, Architecture trade-offs, Executive alignment

_Client names are withheld. The flagship client is a Fortune 500 consumer packaged goods company._

---

## 02. Forecast Agent: from a prediction system to a decision system
**Keystone.ai** · AI agents, evaluation, supply chain
**Role:** Product owner. Workflow, agent design, guardrails, evals and the working prototype.  
**Scope:** Product, science and engineering, with planners at the flagship client

**Headline results**
- 4 hrs/day → 4 hrs/week: planner review effort
- 70%: of recommendations accepted at launch
- $5M → $2M: client overstock cost
- 30% → 80%: autonomous action acceptance after redesigning autonomy

### The problem
Our forecasting platform was about 20% more accurate than the client’s incumbent tool. Yet planners at the flagship client still spent around four hours a day reviewing thousands of SKUs, and often overrode forecasts without clear logic. The client was carrying about $5M in overstock cost, and losing the flagship would have meant losing the reference case for enterprise sales.

> Accuracy wasn’t the problem. Actionability was.

### Where AI belongs, and where it doesn’t
After studying planners’ workflows I found that exception detection followed repeatable criteria, so I kept it rules-based. Diagnosis was different. It meant forming hypotheses, querying several datasets and reading business context. That is where I used an agent, rather than writing ever more rules. Because a wrong forecast change would flow into inventory decisions, consequential actions stayed under planner approval.

### How one weekly cycle runs
The agent reviews each weekly cycle, picks the SKUs that need attention, and recommends one of five responses: monitor, correct the data, override the forecast, retrain the model, or escalate to a person.

1. **Trigger.** Starts the weekly review and routes the work.
2. **Triage.** Criteria-based detection flags SKUs that need attention.
3. **Diagnose.** Checks in a fixed order: data, features, model, then external signals.
4. **Recommend.** Picks the response and cites the evidence, using memory of prior incidents and overrides.
5. **Approve.** Autonomy depends on the risk tier. Planners see pre-filled evidence.

Built on LangGraph with memory, with tools called through MCP. I chose ReAct for auditability. An independent LLM-as-judge evaluator runs asynchronously, off the critical path. Guardrails live in the tool definitions, not in the prompts.

### Three tiers of autonomy
The principle: the accuracy of an action is not the same as the acceptability of an action.

- **Tier 1. Act.** Low-risk, reversible actions above a confidence threshold. The agent acts and logs.
- **Tier 2. Recommend.** The agent recommends with pre-filled evidence. A planner approves.
- **Tier 3. Surface.** The agent surfaces the issue and its findings. A person decides.

At launch the agent made no autonomous forecast changes.

### Decisions
- **Reset autonomy after the pilot.** Commercial pressure pushed toward maximum automation. In an early pilot the agent acted on mid-confidence reversible actions, and 60% were reversed because it couldn’t show convincing evidence. I reset to the three tiers and added independent faithfulness and tier-accuracy evals, audit logs and a canary rollout. _Outcome: Less automation than leadership first wanted. Autonomous action acceptance rose from 30% to 80%._
- **Prototype before asking for investment.** Resources were already stretched. I built a working prototype in Codex and showed that more than 70% of its recommendations were adopted in shadow mode. That data won leadership’s agreement to move two months of planned accuracy work onto agent capabilities, and it sped up engineering by about two months.
- **Replace static retrieval with a pipeline that keeps learning.** A static retrieval prototype reached 58% precision and recommended actions that had already been resolved. I built an incremental pipeline instead: multi-source ingestion, per-source chunking, quality gates, domain-adapted embeddings and a feedback loop, with weekly acceptance tests with the client. _Outcome: More engineering than static retrieval, under heavy pressure to ship fast. Retrieval precision rose from 0.58 to 0.81._
- **Fix grounding with metadata, not prompts.** Evals showed more than 60% of diagnostic failures involved a field with no description. I built a runtime data catalog, a metadata generation service with confidence gates, and a semantic layer, and I made the build fail on undescribed fields. I rejected embedding fine-tuning, more chunks and prompt-only fixes. A three-tier trust policy governed generated descriptions: auto-publish with an AI label above a high-confidence bar, human review in the middle, blocked below. _Outcome: Users re-asking dropped from 50% to 30%. Failures from undescribed fields fell from 60% to 40%._
- **Route by difficulty to fix unit economics.** In the pilot, model cost exceeded the cost of doing the work by hand. I tested models on cost, latency, quality and adoption, then routed simple cases to cheaper models and ambiguous ones to stronger models. _Outcome: About 30% lower run cost, with lower latency and unchanged quality and adoption._

### How I evaluated it
A plausible recommendation can still be wrong in production. Agent releases had to clear these gates before they reached production.

| Layer | What it checks | How |
| --- | --- | --- |
| Reference cases | Historical cases with expert-baselined diagnoses, including unsafe actions | A harness replays agent versions, tools, prompts and retrieval against them |
| Automated checks | Exception recall and precision, tool success, data freshness, citations, routing, policy compliance | Part of the evaluation harness |
| LLM-as-judge | Whether the evidence supports the recommendation | Independent judge, asynchronous |
| Expert review | Whether the recommendation is appropriate | Rubric scoring by domain experts |
| Shadow mode | Whether planners accept it | Launch gate: above 70% acceptance, expert quality above 8 of 10, no direct forecast changes |

After launch I tracked adoption, edits, rejection reasons, tool failures, cost per accepted recommendation and sampled traces.

### One exception, step by step
Illustrative walkthrough. Not client data.

| Step | What happens |
| --- | --- |
| Detect | A SKU’s forecast moves sharply against recent history and crosses the exception criteria. |
| Diagnose | The agent checks data first and finds a two-day gap in one retailer’s point-of-sale feed. It rules out features, the model and external signals in order. |
| Recall | It retrieves a prior incident with the same signature and the fix that worked. |
| Recommend | “Correct the data and re-run. No retrain needed.” This is a Tier 2 action, so the evidence is pre-filled for the planner. |
| Approve | The planner approves. The decision and its outcome are written back to memory. |

### When it went wrong
At one retailer, adoption fell from 70% to 50% over four weekly cycles. Traces showed the retailer had moved a warehouse. The agent didn’t have the new location data and gave a confident recommendation instead of escalating. I added the location dataset and a guardrail: act only with sufficient information. Adoption recovered to 70%.

Agents degrade in production on cases they haven’t seen. Continuous monitoring and regression tests are launch requirements, not follow-ups.

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Planner review effort | 4 hrs/day | 4 hrs/week |  |
| Client overstock cost | $5M | $2M |  |
| Recommendations accepted | Shadow gate: 70%+ | 70% at launch |  |
| Autonomous action acceptance | 30% | 80% | After the tiered-autonomy redesign. |
| Agent run cost | Baseline | About 30% lower | From routing by difficulty. |

The agent also contributed to the cumulative fall in planner override rate from 50% to 20%, described in the Deep Enterprise case study.

**Skills demonstrated:** Agent architecture, Evaluation design, Autonomy and guardrails, Unit economics, Hands-on prototyping

_Client names are withheld._

---

## 03. Enterprise AI data platform: one governed foundation instead of a data project per client
**Keystone.ai** · Data platforms, supply chain
**Role:** Product owner. Data model, customer requirements, guardrails and adoption.  
**Scope:** Team of 7–8 engineers

**Headline results**
- 3 mo → 3 wks: client deployment time
- 2 mo → 2 wks: client data discovery
- ~2 weeks: of data wrangling saved per model
- 6 weeks: to the first version

### The problem
Client data lived in SAP, Snowflake, S3, spreadsheets, point-of-sale systems, shared drives and laptops. For every client we rebuilt data models, spent weeks on discovery and wrote custom pipelines. Quality, access and governance varied from client to client. Scattered data was a security and trust risk as much as a speed problem.

### How it works
A layered architecture, from Bronze through Platinum, running on AWS and Azure with infrastructure as code. It is multi-tenant, and it anonymizes data and blocks PII.

1. **Sources.** SAP, Snowflake, S3, point-of-sale systems, files and APIs.
2. **Ingest.** Reusable connectors and centralized storage.
3. **Transform.** Standardized transformations in dbt, with reusable pipelines.
4. **Govern.** Centralized validation, metadata and catalog, lineage, and schema contracts.
5. **Access.** APIs for applications, data contracts for models, a Python library for scientists.

### Decisions
- **Standardize the model-facing contract, not the client’s data.** The CEO wanted every client normalized into one canonical schema. I started from his goals, faster onboarding and consistent model inputs, and quantified the weeks of mapping that approach would cost on existing clients. I proposed keeping client data in its native shape and standardizing what models consume: keys, timestamps, and time-variant versus time-invariant features. _Outcome: Onboarding shortened by about two weeks, and about two weeks of data wrangling saved per model._
- **Ship a thin slice in two to three weeks.** The CEO needed event-stream capability for a high-stakes prospect demo, and the full build would take three months. I met him one-on-one to find the real need, split the work into event-based features from existing data now and live ingestion later, and ring-fenced the team with the VP of Engineering. _Outcome: The demo shipped on time, the prospect became a paying customer, forecast accuracy rose about 5%, and the work became the platform’s foundation._
- **Three front doors for three audiences.** Data contracts for production science models, an API layer for application developers, and a Python library for data scientists. I owned the API catalog and release communication, which let application developers onboard five client dashboards. _Outcome: Platform-team support fell from 50% to 10% of the sprint._
- **Step back from the implementation.** Early on I wrote some SQL myself. The engineering lead pointed out that it was slowing the team down. I moved to owning the data model, the customer requirements and the guardrails (data quality, data contracts, adoption) and left implementation to engineering. A PRFAQ I wrote secured funding for four more engineers. _Outcome: The first version launched in six weeks._

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Client deployment | 3 months | 3 weeks |  |
| Client data discovery | 2 months | 2 weeks |  |
| Scientist time on data discovery | 2 hrs/day | 2 hrs/week |  |
| Data wrangling per model | Baseline | ~2 weeks saved |  |
| Platform-team support | 50% of sprint | 10% of sprint |  |

### Why it matters for AI
This is the unglamorous reason the agents in the Forecast Agent case study could be grounded at all. A reusable, governed data layer is what lets each new AI product start from trusted inputs instead of another round of data discovery.

**Skills demonstrated:** Data platform strategy, Governance and contracts, API product ownership, Build vs. step back, Influence on senior leaders

_Client names are withheld._

---

## 04. MDLC: a self-service MLOps platform that cut model deployment from months to half a day
**Amazon, ML platform for lending** · ML platforms, model governance, privacy
**Role:** Product owner. Vision, strategy, roadmap and adoption.  
**Scope:** 30+ scientists, engineers, risk, compliance and legal

**Headline results**
- ½ day: of science effort per deployment, down from 3–4 months of engineering
- 100+: production models, up from 50+, with no added headcount
- 6: science headcount saved per year across all platform features
- 8+ NPS: across 30+ scientists

### The problem
Amazon’s lending business ran 50+ risk models built by 30+ scientists, and the number was growing about 30% a year. Each model took three to four months of engineering to ship. Governance and privacy controls were inconsistent, which was a regulatory risk that grew with every model.

> The bottleneck wasn’t building models. It was the path from experiment to safe production.

### Platform design
Four capabilities on one path: experiment, pipeline, deploy, monitor, govern. Built on SageMaker, Step Functions, Lambda, Glue and ECR.

- **Self-service ML pipelines.** Data processing, training, inference and back-testing automation.
- **Automated deployment.** Containerization from a git link, deployment workflows and production handoff.
- **Monitoring and governance.** Performance tracking, drift detection, thresholds, versioning, lineage and a model inventory.
- **Privacy and compliance.** Data-sourcing automation and tooling for deletion and data-return requests, aligned to GDPR.

### Decisions
- **Talk to all three audiences before designing.** I interviewed scientists, engineers, and risk and compliance. My first governance proposal didn’t land with engineering: I hadn’t involved them at the problem stage, and the scientists’ pain points weren’t yet clear. I reworked it with scientists first, then engineering.
- **Standardize the common 80%. Start with a script, then a UI.** The first release was a Python-script flow that halved deployment time. A UI came next. I accepted some model-to-model variation, because custom setup would have cost each scientist one to two extra weeks. My strategy document secured two engineers for the MVP, then eight or more year over year.
- **Put monitoring before the model inventory.** Risk wanted an inventory and audit automation. Scientists were spending about four weeks per model on monitoring. I read the Federal Reserve’s SR 11-7 guidance end to end and found it covers the whole model lifecycle, not only an approval gate. I put automated monitoring first, with standard metrics and default thresholds. Scientists stayed accountable for model quality and Risk kept independent oversight. A senior technical manager doubted adoption, because past governance features had gone unused. I met him one-on-one, explained that these were fully automated, and validated the assumption with customers together. _Outcome: Monitoring went from 30 of 100 models to all 100 by default. Doing it model by model would have cost about 400 science-weeks of one-time effort._
- **Make privacy a platform default.** Amazon had central teams for EU and US privacy, but nobody had defined how the rules applied to ML models. I worked out the requirements with Amazon-wide privacy leads and Legal: on-demand deletion, returning customer data, and deletion when a legal retention period expires. Full automation would take about a year and a half, so I shipped a semi-automated version in about two months and put full automation on the roadmap. Because it was org-wide, I presented the policy to the VP of Data Privacy, the Amazon Payments VP and directors across Payments. _Outcome: It became standard policy across about 20 Payments teams and saved about 5 science FTE per year in my org._
- **Treat onboarding as a product.** A competing internal platform was easier to adopt because of its documentation and community. I put documentation, templates and community support on the roadmap, and wrote a feature comparison with SageMaker that the team shared with prospective customers and partners.

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Deployment | 3–4 months of engineering | ~½ day of science effort |  |
| Production models | 50+ | 100+ | With no added headcount. |
| Monitoring coverage | 30 models | All 100 | By default, no extra setup. |
| Science capacity | Baseline | 6 headcount saved per year | Total across all platform features. |
| Engineering capacity | Baseline | ~2 headcount saved | Over two years, from auto-containerization. |
| Satisfaction | — | 8+ NPS | Across 30+ scientists. |

Audit-ready model governance. GDPR-aligned models by default.

**Skills demonstrated:** ML platform strategy, Model governance, Privacy by default, Influence at VP level, Adoption as a product problem

_Figures are rounded. Internal details are withheld._

---

## 05. Business Fraud Score: catching fraud at registration, not checkout
**Amazon Business, Payments** · Fraud, risk, trust and safety
**Role:** Led the strategy and product calls. Data science built and validated the models.  
**Scope:** Buyer risk, credit systems, data science, engineering, legal

**Headline results**
- ~$18M: in fraud losses avoided
- ~10 days: earlier detection than buyer-risk systems (version 2)
- +15%: upfront fraud detection (version 2)
- 6: teams adopted the score

### The problem
Amazon Business relied on fraud controls that ran after checkout and were built for consumers. Business customers behave differently: one account can have thousands of users placing large orders, which looked suspicious to consumer-built controls. Fraud rings used bots to register many accounts that couldn’t be stopped before checkout. Steps like sign-up and credit applications had no fraud assessment at all, so good customers absorbed the friction through manual reviews and holds.

> Checkout is too late and too blunt. By then, the good customers are the ones who absorb the friction.

### The strategy
I wrote a PRFAQ instead of a requirements document, because the hard part was getting engineering, buyer risk and leadership to agree on a different strategy. It proposed one Business Fraud Score that assesses a business’s fraud risk at registration, before any order, and keeps reassessing as behavior arrives, so any team can apply risk-based controls anywhere in the customer journey. It paired detection with a challenge, identity verification, so that good customers pass and bad actors face friction.

Credit Systems engineering used the PRFAQ to start storyboarding and technical design, and its four phases became the roadmap through version 2.

### Four phases
1. **Core score.** Built on internal data.
2. **External intelligence.** Added outside risk signals.
3. **Real-time service.** Scores available when a team needs them.
4. **Continuous assessment.** Reassessed as behavior arrives.

### Decisions
- **Score the business, not the user or the transaction.** Business credit lines are set at the business level, so the score is too.
- **Optimize for precision over recall, on purpose.** A false positive suspends a legitimate business’s credit line, which can be large. I set the launch threshold for about 99% precision, accepting that the score would catch only part of the fraud on its own, because post-checkout controls would catch the rest. Before launch I required a three-week shadow run on live traffic and a back-test, because a model can look excellent offline and drift on real data. _Outcome: Lower recall on its own. On live shadow data it produced essentially no false suspensions. The principle: decide which mistake is expensive, and design layers so no single control has to be perfect._
- **One shared score. Each team chooses its response.** I designed the score as a service. Buyer risk used it as an input to its fraud models, because it could flag every account on a risky domain before any order. Credit used it to remove credit lines from fraudulent customers. Sign-up verification, Business Prime, payment verification and the small-business credit card team each used it to block, verify or filter. Each integration had its own dependency to manage: data engineering, the ML platform, the clickstream team and Legal. _Outcome: Six teams adopted it. I counted adoption only when the score changed a decision._
- **Ask what the score missed.** I led a deep dive into worldwide Amazon Business data and found fraudsters who passed the registration score but behaved unlike real businesses before their first order. The gap wasn’t the model’s accuracy, it was the signals, because a registration snapshot can’t see behavior. Version 2 added a behavioral model that keeps assessing each new customer from registration until their first order, plus IP-based detection and a blocklist. I partnered with the buyer-risk team’s science to reuse their insights. It was the first fraud model in our organization to use customer behavior.
- **Take the one-week path around a 22-week dependency.** The IP blocklist was planned for the ML platform’s feature store, about 22 weeks of work that would have pushed the launch back a quarter. Engineering proposed a refreshable in-memory cache instead, about a week. I made the call on one condition: the design had to guarantee the cache always loaded the latest list, with no corrupted or stale data. That was the real risk, not the storage choice. _Outcome: We shipped on schedule. The blocklist and IP rules contributed about 10% of the gain in upfront detection._

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Version 1 | — | ~$18M in fraud losses avoided | The score covered all of Pay by Invoice. |
| Version 2, time to detection | Buyer-risk systems | ~10 days earlier | On average. |
| Version 2, upfront detection | Baseline | +15% | The IP blocklist and rules contributed about 10% of that. |
| Version 2, fraudulent credit lines | — | ~$2.7M identified |  |
| Adoption | — | 6 teams | Buyer risk, credit assessment, sign-up verification, Business Prime, payment verification, small-business credit card. |

A follow-up program targeted a false-positive rate below 0.5%, so good customers don’t pay for the detection gains.

### What I took from it
Fraud prevention isn’t one gate. It is the right check at each step, with the cost of each kind of mistake made explicit.

**Skills demonstrated:** Trust and safety, Precision vs. recall, Strategy docs (PRFAQ), Cross-team platform adoption, Investigation to product

_Detection signals, thresholds and volumes are deliberately left out. Figures are rounded._

---

## 06. Extending credit to small businesses the bureaus couldn’t see
**Amazon Business Financing and Credit** · Fintech, credit, responsible AI
**Role:** Product owner for the ML credit product. Owned a goal tracked by Amazon’s senior leadership team.  
**Scope:** Credit Science, engineering, risk, legal. Monthly VP-level reviews.

**Headline results**
- 4% → 15%: SMB credit approval
- 50K+: customers reached
- $71M: incremental spend, with positive economic profit
- 6–8%: lower potential losses in simulation from a blended portfolio

### The problem
Small businesses drove a large share of sales on Amazon Business, but only 4% were approved for credit. Underwriting relied on credit bureau data that was missing for many small businesses, and credit lines had a high minimum. Manual reviews showed many declined businesses were creditworthy. Approved enterprise customers, meanwhile, rarely used their credit, because of a long onboarding process and generic marketing.

> Credit history wasn’t the only evidence of creditworthiness. Purchasing and payment behavior on Amazon was another.

### Decisions
- **Rebuild underwriting on Amazon behavioral data.** I partnered with Credit Science to assess businesses on their purchasing and payment behavior rather than primarily on bureau records. I built it in-house because it was a differentiating capability, and bounded the downside with a small launch and progressive exposure.
- **Test the concept before building.** Concept testing with 20 to 30 potential customers showed that a checkout-only credit offer got a lukewarm response. Small businesses needed to know their monthly eligibility to plan purchases. The original design hid the limit in advance as a risk control. I redesigned the product to share eligibility at the start of each month, with lower limits, transaction-level controls and a pause on delinquency.
- **Let simulation change the portfolio, not just the threshold.** Pre-launch simulations with Data Science showed potential losses on the target small businesses. I didn’t lower approvals. I proposed adding lower-risk enterprise customers who had not been approved, and the updated simulation showed 6–8% lower potential losses. Engineering built the extra integrations. I also capped exposure by risk tier, restricted financing in high-loss categories, and optimized for economic profit, not approval counts. _Outcome: A longer path to launch, and one that avoided scaling a loss-making segment._
- **Batch scoring with a live eligibility check.** I separated customer-level creditworthiness, assessed periodically in batch from purchase and repayment history, from transaction-level eligibility, checked live through an API at checkout. There was no real-time model inference in checkout, which avoided latency and availability dependencies. Real-time underwriting stayed on the roadmap. _Outcome: Impact arrived about three months sooner. The lesson: decide which information must be fresh at transaction time._
- **Phase the launch.** A controlled 5% launch came first, with smaller limits and purchase-level controls. I monitored approvals, acceptance, spend and repayment before expanding. The work ran on annual objectives, quarterly milestones and biweekly sprints, with monthly VP-level business reviews.

### Responsible AI choices
Credit models carry obligations that most products don’t. These were the controls I put in place.

- **Inputs.** The model used business-level data only. Owner personal attributes and ZIP code were excluded as restricted.
- **Transparency.** Declined applicants received adverse-action reason codes.
- **Testing.** I tested the model’s impact on small businesses versus enterprise customers, and monitored segment approvals after launch.
- **Review.** The financial risk models were reviewed in parallel with Amazon’s financial risk teams. PII was handled throughout model building.

### A second credit product
I also scaled a global consumer credit product with three levers: ML-personalized marketing ($15M in incremental revenue), credit bureau integrations (17% more data coverage and a 7% lift in approvals) and an onboarding redesign (50% fewer abandonments).

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| SMB credit approval | 4% | 15% |  |
| Incremental spend | — | $71M | 50K+ customers, with positive economic profit. |
| Credit losses | — | None after full launch | The simulated blended portfolio had 6–8% lower potential losses. |

### What I took from it
Validate the customer opportunity and the portfolio economics separately. In a risk product, a good customer outcome can hide a bad portfolio.

**Skills demonstrated:** ML product in a regulated domain, Risk and economics trade-offs, Concept testing, Responsible AI, Phased launches

_Figures are rounded. Internal details are withheld._

---

## 07. TRACE: explaining shipping costs to sellers, and what to do about them
**Amazon, supply chain and cost optimization** · Marketplace ML, supply chain
**Role:** Product owner. My goal was to drive $60M in seller cost savings.  
**Scope:** Finance, operations, data science, data engineering and engineering

**Headline results**
- ~$40M: in shipping-cost savings from TRACE
- 50+: cost drivers explained
- ~14: tables owned by different teams
- 60M: products covered

### The problem
Shipping accounted for roughly half of an item’s operating cost, but sellers couldn’t understand why their costs changed or what to do about it. The complexity was layered: about 50 controllable and uncontrollable drivers, such as fuel prices. Costs were charged per package, but sellers could only act per item. The data sat in about 14 tables owned by different teams.

> Why did my shipping cost change? What can I do about it?

### Three decisions that removed complexity
I worked backward from those two seller questions.

- **Make costs understandable at the item level.** Amazon incurred costs per package, but sellers could only act per item. With Science I developed a cost-allocation approach based on occupied and unused package space.
- **Explain the change, not the total.** Shipping cost depended on more than 50 interrelated factors. Sellers could influence changes, not the whole bill, so I chose to explain changes. Science separated primary and secondary drivers and quantified each factor’s contribution to the increase.
- **Turn model output into actions with rules.** Some drivers, like fuel prices, were outside sellers’ control. Rather than expose complex model output, I designed rules that translated it into actions: reduce packaging, or improve inventory placement.

### Trade-offs on the way
- **Fifteen months of training data, not two years.** Finance wanted two years. I argued for fifteen months, which covered about 95% of what Finance needed to compare, avoided a large compute bill, and kept fuel-price swings from dominating the signal.
- **Serverless processing and explicit data contracts.** A multi-terabyte monthly pipeline ran on EMR Serverless. I set data contracts and service-level agreements with the upstream data owners, because the product depended on tables I didn’t control.
- **Email first, then Seller Central.** Launching through email got us to market faster and let us learn how sellers responded before building the Seller Central experience on APIs.

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Shipping-cost savings | — | ~$40M | TRACE’s contribution. SPORT, TRACE and MOQ together delivered $100M+. |
| Reach | — | 60M products | Foundation for expanding to other marketplaces. |

### What I took from it
Simplifying a complex product means deciding what customers need to understand, what the system should handle for them, and what complexity doesn’t help them make better decisions.

**Skills demonstrated:** Simplifying complexity, Cross-team data dependencies, Explainable ML for end users, Launch sequencing

_Figures are rounded. Internal details are withheld._

---

## 08. SPORT: a recommendation product that sellers weren’t acting on
**Amazon, supply chain and cost optimization** · Marketplace ML, adoption
**Role:** Product owner. Strategy, adoption roadmap and the API specification.  
**Scope:** A team of 7+ engineers and scientists, and 20+ senior stakeholders

**Headline results**
- 1% → ~10%: seller adoption
- 27%: the goal I did not reach
- 300 → 1,700: recommendations per two weeks
- 3: partner teams integrated the APIs

### What it does
SPORT is an ML inventory-optimization product. It recommends that sellers move inventory from higher-cost to lower-cost fulfillment channels, with projected savings. It reached sellers through bi-weekly emails linking to a Seller Central page. Adoption sat at 1%, against a goal of 27%.

To get SPORT to recommend placement decisions at all, I had to win the approval of the VP of Amazon FBA. I worked across 20+ senior stakeholders to do it.

> The model was fine. The journey from recommendation to action wasn’t.

### What I got wrong
After launch, adoption and the business goal were missed. I researched with sellers who followed the recommendations and sellers who didn’t. It showed that I had neglected the experience of acting on a recommendation, and that sellers often couldn’t find it in the first place. I had optimized the model and under-invested in everything around it.

### What I changed
- **Widen the surface.** I expanded the number of recommendations from 300 to 1,700 per two weeks.
- **Add a better entry point.** A Seller Central ingress point added about 15% more page traffic and 2% more adherence.
- **Market it through account managers.** Account-manager outreach moved adoption from 1% to 3%.
- **Try auto-adherence.** In an opt-in pilot, half of 20 sellers consented. That was too few to move the goal, so I stopped treating it as the answer.
- **Make recommendations available wherever sellers already work.** I wrote the spec for SPORT APIs on Amazon’s Selling Partner APIs, returning per-item channel recommendations, projected 90-day savings, and earned or missed savings from past recommendations. The partner teams integrated them so inventory moves could happen at scale without depending on each seller. _Outcome: Three partner teams integrated the APIs: Seller Central, the RIM team and the inventory placement team._

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Seller adoption | 1% | ~10% | The combined result of the APIs, wider recommendations, the Seller Central entry point and account-manager marketing. The goal was 27%. |
| Recommendations | 300 per two weeks | 1,700 per two weeks |  |

I missed the goal that year. The roadmap that followed took adoption to about 10%, and SPORT became part of $100M+ in savings together with TRACE and MOQ.

### What I took from it
The end-to-end customer experience matters as much as your own product.

**Skills demonstrated:** Adoption diagnosis, API product design, Influence on senior leaders, Owning a miss

_Figures are rounded. Internal details are withheld._

---

## 09. MOQ: recommending order thresholds that cut shipping cost without hurting conversion
**Amazon, supply chain and cost optimization** · Marketplace ML, experimentation
**Role:** Product owner. Strategy, experiment design, APIs.  
**Scope:** Science, engineering, Seller Central and country teams

**Headline results**
- ~60%: higher seller adherence than control
- 20K: merchants, 120K offers
- $20M: in seller shipping-cost savings
- 5×: seller visits from a home-page card

### The problem
A minimum order quantity is the number of units a customer must buy in one order. Set it too low and shipping cost per order rises. Set it too high and conversion falls. MOQ recommends an item-level threshold that balances both.

### How it works
Two models feed one decision.

1. **Predict conversion.** A classifier estimates how conversion changes with the threshold.
2. **Predict shipping cost.** A regression estimates shipping cost at each threshold.
3. **Apply the economics.** A profitability equation picks the best threshold per item and caches it.
4. **Serve.** APIs return a seller’s items with recommended thresholds, or an item’s accepted threshold for the website.

Both models run as SageMaker batch jobs. A Lambda applies the profitability equation and writes to a DynamoDB cache, and API Gateway with Lambda serves it. I also exposed each model as its own endpoint, which let me show sellers their potential sales impact and reuse the models in a shipping-cost optimization model.

### Decisions
- **Optimize two competing objectives in one equation.** Lower shipping cost and higher conversion pull against each other. A profitability equation over both models, rather than a rule on one, let the product recommend the thresholds that were best for the business and the seller.
- **Prove it with a controlled experiment.** I ran a 13-week experiment with treatment and control groups before the full rollout. _Outcome: About 60% higher seller adherence, lower shipping cost, and no measurable decline in conversion._
- **Design the APIs for reuse.** The recommendation APIs were consumed by Seller Central and by country teams in two Asian countries. A home-page card drove five times as many seller visits.

### Results
| Measure | Before | After | Note |
| --- | --- | --- | --- |
| Seller adherence | Control | ~60% higher | Treatment versus control. |
| Reach | — | 20K merchants, 120K offers |  |
| Seller shipping-cost savings | — | $20M | Part of the $100M+ delivered across SPORT, TRACE and MOQ. |
| Conversion | — | No measurable decline | Before full rollout. |

**Skills demonstrated:** Experiment design, Two-sided trade-offs, API reuse, ML recommendation products

_Figures are rounded. Internal details are withheld._
