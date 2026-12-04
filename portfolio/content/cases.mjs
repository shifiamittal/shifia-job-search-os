// Case studies. Section types: prose, pull, flow, layers, decisions, compare, table.
// Source of every figure: context-library/experience-library.md (canonical metrics win).
// Client names are never used. Amazon and Keystone internals are rounded or left out.

export const cases = [
  /* ------------------------------------------------------------------ 01 */
  {
    slug: "deep-enterprise",
    n: "01",
    title: "Deep Enterprise: from consulting projects to an AI supply chain platform",
    short: "Deep Enterprise",
    blurb: "Moving Keystone from consulting to a product-led AI platform for Fortune 500 supply chains.",
    org: "Keystone.ai",
    domain: "Enterprise AI, supply chain",
    role: "Principal PM, Technical. Strategy, roadmap, pricing and go-to-market.",
    scope: "30+ engineers and scientists, with the CEO and CTO",
    tags: ["Enterprise AI", "0→1", "Go-to-market"],
    headline: { v: "$7.5M ARR", l: "from a consulting-to-product pivot" },
    metrics: [
      { v: "$7.5M", l: "ARR across 5 enterprise clients" },
      { v: "21–26%", l: "better forecast accuracy (WAPE) than the client’s incumbent tool, by level" },
      { v: "6 → 4 mo", l: "platform deployment time" },
      { v: "$25M", l: "annualized client savings" },
    ],
    sections: [
      {
        type: "prose",
        h: "The starting point",
        paras: [
          "Keystone delivered demand forecasting as consulting. Each client needed about seven people on site for six months or more, and revenue grew one-for-one with headcount.",
          "The client’s problem was familiar to any planner: inaccurate forecasts leading to overstock in some places and lost sales in others. Keystone’s problem was subtler. The same science, data engineering and interface work was being rebuilt from scratch for every client.",
        ],
      },
      { type: "pull", text: "The same pipelines, models and screens were being rebuilt for every client. That was a product waiting to be defined." },
      {
        type: "prose",
        h: "My role",
        paras: [
          "I wrote the strategy document that aligned the CEO and the President on becoming a product company, chose forecasting as the first product, and ran the roadmap with 30+ engineers and scientists in parallel lanes. With the CPO I organized the work into three lanes (customer data and deployment, forecasting models, the planner application) and ran weekly cross-team reviews. Customer feedback came in through lightweight interfaces from the first milestone. The platform MVP launched in three months.",
        ],
      },
      {
        type: "layers",
        h: "What the platform does",
        intro: "Four layers, built once and reused for every client.",
        rows: [
          ["Data foundation", "ERP, point-of-sale, EDI and external demand signals, unified into model-ready inputs."],
          ["AI forecasting", "Statistical, machine-learning, deep-learning and transformer models, with hierarchical reconciliation so forecasts agree from item level to total."],
          ["Monitoring and trust", "Accuracy, bias and drift detection, plus explanations of what drove each forecast."],
          ["Planner experience", "Forecast review, overrides and explanations in the planner’s workflow."],
        ],
        after:
          "Forecasting was the entry point. Recommendations and agents followed on the same platform (see the Forecast Agent case study).",
      },
      {
        type: "decisions",
        h: "Decisions that shaped it",
        items: [
          {
            t: "Productize what repeats. Keep client-specific work adaptable.",
            d: "I productized data pipelines, ML pipelines, monitoring and the application, and left data and deployment client-specific at first. Moving from consulting to product needs a deliberate boundary between what you standardize and what stays adaptable.",
          },
          {
            t: "Deploy inside the client’s cloud, not as multi-tenant SaaS.",
            d: "Leadership and investors wanted SaaS for the margins. Our enterprise clients had hard data-residency and environment-control requirements. I recommended a managed service in each client’s own environment, and answered the objection that it would slide us back into consulting by productizing deployment: infrastructure as code on AWS and Azure, reusable components and an upgrade process.",
            cost: "About one month longer per deployment. It won two more clients with strict data-residency requirements that pure SaaS could not have served.",
          },
          {
            t: "Modular services instead of a monolith.",
            d: "Fortune 500 procurement wanted selective deployment, reliability isolation and low cost of change. Engineering pushed back on the timeline, so I framed it as business risk rather than tech debt: about six extra weeks up front against a rewrite roughly ten times as costly later.",
            cost: "Six extra weeks. The platform passed the flagship client’s security review on time, and a second client onboarded six months later with no refactor.",
          },
          {
            t: "Keep the sophisticated model. Build the layer that makes it trusted.",
            d: "Planners at the flagship client overrode about half of the forecasts even though the platform was more accurate. Interviews and workflow observation surfaced two blockers: planners couldn’t see why a forecast changed, and forecasts were volatile. I kept the ensemble, added driver explanations, and moved retraining from weekly to quarterly plus on demand. I sequenced the work with RICE. I also separated two user types, planners who needed to trust the forecast and the client’s data scientists who needed to debug it, and served planners first because adoption depended on them.",
            cost: "Forecast adoption rose from 50% to 60% on explainability alone. The agent took it to about 70%.",
          },
          {
            t: "Start with a deliberately manual phase.",
            d: "For the first clients I ran about three months of free, hands-on support, roughly one person per client across science, engineering and product. I aligned executives on the cost because it showed which pain points deserved a product fix. After the platform enhancements, support effort per client fell to about 30% of where it started.",
          },
          {
            t: "Price by scope and capability.",
            d: "I set tier-based subscription pricing. Tiers differed by scope (products and locations covered), by capability (forecasting, then recommendations, then agents) and by implementation. Managed services were included in the subscription at no extra charge.",
          },
        ],
      },
      {
        type: "table",
        h: "Forecast accuracy against the incumbent",
        intro: "Weighted absolute percentage error (WAPE) at the flagship Fortune 500 CPG client. Lower is better.",
        cols: ["Forecast level", "Incumbent tool", "Deep Enterprise", "Improvement"],
        rows: [
          ["Item, customer, location", "77%", "61%", "21%"],
          ["Item, customer", "68%", "53%", "22%"],
          ["Item, location", "67%", "52%", "23%"],
          ["Item", "57%", "42%", "26%"],
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Platform deployment time", before: "6 months", after: "4 months", note: "" },
          { label: "Forecast adoption", before: "50%", after: "70%", note: "Explainability took it to 60%, the agent to about 70%." },
          { label: "Planner override rate", before: "50%", after: "20%", note: "Cumulative across all interventions: explanations, retraining cadence, the agent, tiered autonomy and the retrieval pipeline." },
          { label: "Revenue and impact", before: "Consulting", after: "$7.5M ARR", note: "5 enterprise clients and $25M in annualized client savings." },
        ],
      },
      {
        type: "prose",
        h: "What I would do differently",
        paras: [
          "I put too much early effort into model sophistication. The ensemble was accurate but volatile and hard to explain, and planners overrode it half the time. Explainability is a product problem, not only an ML problem. I now test whether users can explain and trust a model’s output before I invest in squeezing out more accuracy.",
        ],
      },
    ],
    demonstrates: ["0→1 strategy", "Enterprise go-to-market", "Pricing and packaging", "Architecture trade-offs", "Executive alignment"],
    note: "Client names are withheld. The flagship client is a Fortune 500 consumer packaged goods company.",
  },

  /* ------------------------------------------------------------------ 02 */
  {
    slug: "forecast-agent",
    n: "02",
    title: "Forecast Agent: from a prediction system to a decision system",
    short: "Forecast Agent",
    blurb: "A multi-agent system that reviews each weekly forecast cycle, finds the root cause and recommends the next action.",
    org: "Keystone.ai",
    domain: "AI agents, evaluation, supply chain",
    role: "Product owner. Workflow, agent design, guardrails, evals and the working prototype.",
    scope: "Product, science and engineering, with planners at the flagship client",
    tags: ["AI agents", "Evals", "Guardrails"],
    headline: { v: "4 hrs/day → 4 hrs/week", l: "planner review effort" },
    metrics: [
      { v: "4 hrs/day → 4 hrs/week", l: "planner review effort", small: true },
      { v: "70%", l: "of recommendations accepted at launch" },
      { v: "$5M → $2M", l: "client overstock cost", small: true },
      { v: "30% → 80%", l: "autonomous action acceptance after redesigning autonomy", small: true },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Our forecasting platform was about 20% more accurate than the client’s incumbent tool. Yet planners at the flagship client still spent around four hours a day reviewing thousands of SKUs, and often overrode forecasts without clear logic. The client was carrying about $5M in overstock cost, and losing the flagship would have meant losing the reference case for enterprise sales.",
        ],
      },
      { type: "pull", text: "Accuracy wasn’t the problem. Actionability was." },
      {
        type: "prose",
        h: "Where AI belongs, and where it doesn’t",
        paras: [
          "After studying planners’ workflows I found that exception detection followed repeatable criteria, so I kept it rules-based. Diagnosis was different. It meant forming hypotheses, querying several datasets and reading business context. That is where I used an agent, rather than writing ever more rules. Because a wrong forecast change would flow into inventory decisions, consequential actions stayed under planner approval.",
        ],
      },
      {
        type: "flow",
        h: "How one weekly cycle runs",
        intro: "The agent reviews each weekly cycle, picks the SKUs that need attention, and recommends one of five responses: monitor, correct the data, override the forecast, retrain the model, or escalate to a person.",
        steps: [
          ["Trigger", "Starts the weekly review and routes the work."],
          ["Triage", "Criteria-based detection flags SKUs that need attention."],
          ["Diagnose", "Checks in a fixed order: data, features, model, then external signals."],
          ["Recommend", "Picks the response and cites the evidence, using memory of prior incidents and overrides."],
          ["Approve", "Autonomy depends on the risk tier. Planners see pre-filled evidence."],
        ],
        after:
          "Built on LangGraph with memory, with tools called through MCP. I chose ReAct for auditability. An independent LLM-as-judge evaluator runs asynchronously, off the critical path. Guardrails live in the tool definitions, not in the prompts.",
      },
      {
        type: "layers",
        h: "Three tiers of autonomy",
        intro: "The principle: the accuracy of an action is not the same as the acceptability of an action.",
        rows: [
          ["Tier 1. Act", "Low-risk, reversible actions above a confidence threshold. The agent acts and logs."],
          ["Tier 2. Recommend", "The agent recommends with pre-filled evidence. A planner approves."],
          ["Tier 3. Surface", "The agent surfaces the issue and its findings. A person decides."],
        ],
        after: "At launch the agent made no autonomous forecast changes.",
      },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Reset autonomy after the pilot.",
            d: "Commercial pressure pushed toward maximum automation. In an early pilot the agent acted on mid-confidence reversible actions, and 60% were reversed because it couldn’t show convincing evidence. I reset to the three tiers and added independent faithfulness and tier-accuracy evals, audit logs and a canary rollout.",
            cost: "Less automation than leadership first wanted. Autonomous action acceptance rose from 30% to 80%.",
          },
          {
            t: "Prototype before asking for investment.",
            d: "Resources were already stretched. I built a working prototype in Codex and showed that more than 70% of its recommendations were adopted in shadow mode. That data won leadership’s agreement to move two months of planned accuracy work onto agent capabilities, and it sped up engineering by about two months.",
          },
          {
            t: "Replace static retrieval with a pipeline that keeps learning.",
            d: "A static retrieval prototype reached 58% precision and recommended actions that had already been resolved. I built an incremental pipeline instead: multi-source ingestion, per-source chunking, quality gates, domain-adapted embeddings and a feedback loop, with weekly acceptance tests with the client.",
            cost: "More engineering than static retrieval, under heavy pressure to ship fast. Retrieval precision rose from 0.58 to 0.81.",
          },
          {
            t: "Fix grounding with metadata, not prompts.",
            d: "Evals showed more than 60% of diagnostic failures involved a field with no description. I built a runtime data catalog, a metadata generation service with confidence gates, and a semantic layer, and I made the build fail on undescribed fields. I rejected embedding fine-tuning, more chunks and prompt-only fixes. A three-tier trust policy governed generated descriptions: auto-publish with an AI label above a high-confidence bar, human review in the middle, blocked below.",
            cost: "Users re-asking dropped from 50% to 30%. Failures from undescribed fields fell from 60% to 40%.",
          },
          {
            t: "Route by difficulty to fix unit economics.",
            d: "In the pilot, model cost exceeded the cost of doing the work by hand. I tested models on cost, latency, quality and adoption, then routed simple cases to cheaper models and ambiguous ones to stronger models.",
            cost: "About 30% lower run cost, with lower latency and unchanged quality and adoption.",
          },
        ],
      },
      {
        type: "table",
        h: "How I evaluated it",
        intro: "A plausible recommendation can still be wrong in production. Agent releases had to clear these gates before they reached production.",
        cols: ["Layer", "What it checks", "How"],
        rows: [
          ["Reference cases", "Historical cases with expert-baselined diagnoses, including unsafe actions", "A harness replays agent versions, tools, prompts and retrieval against them"],
          ["Automated checks", "Exception recall and precision, tool success, data freshness, citations, routing, policy compliance", "Part of the evaluation harness"],
          ["LLM-as-judge", "Whether the evidence supports the recommendation", "Independent judge, asynchronous"],
          ["Expert review", "Whether the recommendation is appropriate", "Rubric scoring by domain experts"],
          ["Shadow mode", "Whether planners accept it", "Launch gate: above 70% acceptance, expert quality above 8 of 10, no direct forecast changes"],
        ],
        after:
          "After launch I tracked adoption, edits, rejection reasons, tool failures, cost per accepted recommendation and sampled traces.",
      },
      {
        type: "table",
        h: "One exception, step by step",
        intro: "Illustrative walkthrough. Not client data.",
        cols: ["Step", "What happens"],
        rows: [
          ["Detect", "A SKU’s forecast moves sharply against recent history and crosses the exception criteria."],
          ["Diagnose", "The agent checks data first and finds a two-day gap in one retailer’s point-of-sale feed. It rules out features, the model and external signals in order."],
          ["Recall", "It retrieves a prior incident with the same signature and the fix that worked."],
          ["Recommend", "“Correct the data and re-run. No retrain needed.” This is a Tier 2 action, so the evidence is pre-filled for the planner."],
          ["Approve", "The planner approves. The decision and its outcome are written back to memory."],
        ],
      },
      {
        type: "prose",
        h: "When it went wrong",
        paras: [
          "At one retailer, adoption fell from 70% to 50% over four weekly cycles. Traces showed the retailer had moved a warehouse. The agent didn’t have the new location data and gave a confident recommendation instead of escalating. I added the location dataset and a guardrail: act only with sufficient information. Adoption recovered to 70%.",
          "Agents degrade in production on cases they haven’t seen. Continuous monitoring and regression tests are launch requirements, not follow-ups.",
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Planner review effort", before: "4 hrs/day", after: "4 hrs/week", note: "" },
          { label: "Client overstock cost", before: "$5M", after: "$2M", note: "" },
          { label: "Recommendations accepted", before: "Shadow gate: 70%+", after: "70% at launch", note: "" },
          { label: "Autonomous action acceptance", before: "30%", after: "80%", note: "After the tiered-autonomy redesign." },
          { label: "Agent run cost", before: "Baseline", after: "About 30% lower", note: "From routing by difficulty." },
        ],
        after: "The agent also contributed to the cumulative fall in planner override rate from 50% to 20%, described in the Deep Enterprise case study.",
      },
    ],
    demonstrates: ["Agent architecture", "Evaluation design", "Autonomy and guardrails", "Unit economics", "Hands-on prototyping"],
    note: "Client names are withheld.",
  },

  /* ------------------------------------------------------------------ 03 */
  {
    slug: "data-platform",
    n: "03",
    title: "Enterprise AI data platform: one governed foundation instead of a data project per client",
    short: "Data platform",
    blurb: "A multi-tenant data platform that turned fragmented client data into a reusable foundation for AI products.",
    org: "Keystone.ai",
    domain: "Data platforms, supply chain",
    role: "Product owner. Data model, customer requirements, guardrails and adoption.",
    scope: "Team of 7–8 engineers",
    tags: ["Data platform", "Governance", "APIs"],
    headline: { v: "3 months → 3 weeks", l: "client deployment" },
    metrics: [
      { v: "3 mo → 3 wks", l: "client deployment time", small: true },
      { v: "2 mo → 2 wks", l: "client data discovery", small: true },
      { v: "~2 weeks", l: "of data wrangling saved per model" },
      { v: "6 weeks", l: "to the first version" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Client data lived in SAP, Snowflake, S3, spreadsheets, point-of-sale systems, shared drives and laptops. For every client we rebuilt data models, spent weeks on discovery and wrote custom pipelines. Quality, access and governance varied from client to client. Scattered data was a security and trust risk as much as a speed problem.",
        ],
      },
      {
        type: "flow",
        h: "How it works",
        intro: "A layered architecture, from Bronze through Platinum, running on AWS and Azure with infrastructure as code. It is multi-tenant, and it anonymizes data and blocks PII.",
        steps: [
          ["Sources", "SAP, Snowflake, S3, point-of-sale systems, files and APIs."],
          ["Ingest", "Reusable connectors and centralized storage."],
          ["Transform", "Standardized transformations in dbt, with reusable pipelines."],
          ["Govern", "Centralized validation, metadata and catalog, lineage, and schema contracts."],
          ["Access", "APIs for applications, data contracts for models, a Python library for scientists."],
        ],
      },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Standardize the model-facing contract, not the client’s data.",
            d: "The CEO wanted every client normalized into one canonical schema. I started from his goals, faster onboarding and consistent model inputs, and quantified the weeks of mapping that approach would cost on existing clients. I proposed keeping client data in its native shape and standardizing what models consume: keys, timestamps, and time-variant versus time-invariant features.",
            cost: "Onboarding shortened by about two weeks, and about two weeks of data wrangling saved per model.",
          },
          {
            t: "Ship a thin slice in two to three weeks.",
            d: "The CEO needed event-stream capability for a high-stakes prospect demo, and the full build would take three months. I met him one-on-one to find the real need, split the work into event-based features from existing data now and live ingestion later, and ring-fenced the team with the VP of Engineering.",
            cost: "The demo shipped on time, the prospect became a paying customer, forecast accuracy rose about 5%, and the work became the platform’s foundation.",
          },
          {
            t: "Three front doors for three audiences.",
            d: "Data contracts for production science models, an API layer for application developers, and a Python library for data scientists. I owned the API catalog and release communication, which let application developers onboard five client dashboards.",
            cost: "Platform-team support fell from 50% to 10% of the sprint.",
          },
          {
            t: "Step back from the implementation.",
            d: "Early on I wrote some SQL myself. The engineering lead pointed out that it was slowing the team down. I moved to owning the data model, the customer requirements and the guardrails (data quality, data contracts, adoption) and left implementation to engineering. A PRFAQ I wrote secured funding for four more engineers.",
            cost: "The first version launched in six weeks.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Client deployment", before: "3 months", after: "3 weeks", note: "" },
          { label: "Client data discovery", before: "2 months", after: "2 weeks", note: "" },
          { label: "Scientist time on data discovery", before: "2 hrs/day", after: "2 hrs/week", note: "" },
          { label: "Data wrangling per model", before: "Baseline", after: "~2 weeks saved", note: "" },
          { label: "Platform-team support", before: "50% of sprint", after: "10% of sprint", note: "" },
        ],
      },
      {
        type: "prose",
        h: "Why it matters for AI",
        paras: [
          "This is the unglamorous reason the agents in the Forecast Agent case study could be grounded at all. A reusable, governed data layer is what lets each new AI product start from trusted inputs instead of another round of data discovery.",
        ],
      },
    ],
    demonstrates: ["Data platform strategy", "Governance and contracts", "API product ownership", "Build vs. step back", "Influence on senior leaders"],
    note: "Client names are withheld.",
  },

  /* ------------------------------------------------------------------ 04 */
  {
    slug: "mdlc",
    n: "04",
    title: "MDLC: a self-service MLOps platform that cut model deployment from months to half a day",
    short: "MDLC",
    blurb: "A self-service ML platform that let 30+ scientists ship and govern 100+ production models without adding headcount.",
    org: "Amazon, ML platform for lending",
    domain: "ML platforms, model governance, privacy",
    role: "Product owner. Vision, strategy, roadmap and adoption.",
    scope: "30+ scientists, engineers, risk, compliance and legal",
    tags: ["ML platform", "Governance", "Privacy"],
    headline: { v: "100+ models", l: "in production" },
    metrics: [
      { v: "½ day", l: "of science effort per deployment, down from 3–4 months of engineering" },
      { v: "100+", l: "production models, up from 50+, with no added headcount" },
      { v: "6", l: "science headcount saved per year across all platform features" },
      { v: "8+ NPS", l: "across 30+ scientists" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Amazon’s lending business ran 50+ risk models built by 30+ scientists, and the number was growing about 30% a year. Each model took three to four months of engineering to ship. Governance and privacy controls were inconsistent, which was a regulatory risk that grew with every model.",
        ],
      },
      { type: "pull", text: "The bottleneck wasn’t building models. It was the path from experiment to safe production." },
      {
        type: "layers",
        h: "Platform design",
        intro: "Four capabilities on one path: experiment, pipeline, deploy, monitor, govern. Built on SageMaker, Step Functions, Lambda, Glue and ECR.",
        rows: [
          ["Self-service ML pipelines", "Data processing, training, inference and back-testing automation."],
          ["Automated deployment", "Containerization from a git link, deployment workflows and production handoff."],
          ["Monitoring and governance", "Performance tracking, drift detection, thresholds, versioning, lineage and a model inventory."],
          ["Privacy and compliance", "Data-sourcing automation and tooling for deletion and data-return requests, aligned to GDPR."],
        ],
      },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Talk to all three audiences before designing.",
            d: "I interviewed scientists, engineers, and risk and compliance. My first governance proposal didn’t land with engineering: I hadn’t involved them at the problem stage, and the scientists’ pain points weren’t yet clear. I reworked it with scientists first, then engineering.",
          },
          {
            t: "Standardize the common 80%. Start with a script, then a UI.",
            d: "The first release was a Python-script flow that halved deployment time. A UI came next. I accepted some model-to-model variation, because custom setup would have cost each scientist one to two extra weeks. My strategy document secured two engineers for the MVP, then eight or more year over year.",
          },
          {
            t: "Put monitoring before the model inventory.",
            d: "Risk wanted an inventory and audit automation. Scientists were spending about four weeks per model on monitoring. I read the Federal Reserve’s SR 11-7 guidance end to end and found it covers the whole model lifecycle, not only an approval gate. I put automated monitoring first, with standard metrics and default thresholds. Scientists stayed accountable for model quality and Risk kept independent oversight. A senior technical manager doubted adoption, because past governance features had gone unused. I met him one-on-one, explained that these were fully automated, and validated the assumption with customers together.",
            cost: "Monitoring went from 30 of 100 models to all 100 by default. Doing it model by model would have cost about 400 science-weeks of one-time effort.",
          },
          {
            t: "Make privacy a platform default.",
            d: "Amazon had central teams for EU and US privacy, but nobody had defined how the rules applied to ML models. I worked out the requirements with Amazon-wide privacy leads and Legal: on-demand deletion, returning customer data, and deletion when a legal retention period expires. Full automation would take about a year and a half, so I shipped a semi-automated version in about two months and put full automation on the roadmap. Because it was org-wide, I presented the policy to the VP of Data Privacy, the Amazon Payments VP and directors across Payments.",
            cost: "It became standard policy across about 20 Payments teams and saved about 5 science FTE per year in my org.",
          },
          {
            t: "Treat onboarding as a product.",
            d: "A competing internal platform was easier to adopt because of its documentation and community. I put documentation, templates and community support on the roadmap, and wrote a feature comparison with SageMaker that the team shared with prospective customers and partners.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Deployment", before: "3–4 months of engineering", after: "~½ day of science effort", note: "" },
          { label: "Production models", before: "50+", after: "100+", note: "With no added headcount." },
          { label: "Monitoring coverage", before: "30 models", after: "All 100", note: "By default, no extra setup." },
          { label: "Science capacity", before: "Baseline", after: "6 headcount saved per year", note: "Total across all platform features." },
          { label: "Engineering capacity", before: "Baseline", after: "~2 headcount saved", note: "Over two years, from auto-containerization." },
          { label: "Satisfaction", before: "—", after: "8+ NPS", note: "Across 30+ scientists." },
        ],
        after: "Audit-ready model governance. GDPR-aligned models by default.",
      },
    ],
    demonstrates: ["ML platform strategy", "Model governance", "Privacy by default", "Influence at VP level", "Adoption as a product problem"],
    note: "Figures are rounded. Internal details are withheld.",
  },

  /* ------------------------------------------------------------------ 05 */
  {
    slug: "fraud-score",
    n: "05",
    title: "Business Fraud Score: catching fraud at registration, not checkout",
    short: "Business Fraud Score",
    blurb: "One fraud score, assessed at sign-up, that six teams used to decide who to block, verify or let through.",
    org: "Amazon Business, Payments",
    domain: "Fraud, risk, trust and safety",
    role: "Led the strategy and product calls. Data science built and validated the models.",
    scope: "Buyer risk, credit systems, data science, engineering, legal",
    tags: ["Fraud", "Precision vs. recall", "Platform adoption"],
    headline: { v: "~$18M", l: "in fraud losses avoided" },
    metrics: [
      { v: "~$18M", l: "in fraud losses avoided" },
      { v: "~10 days", l: "earlier detection than buyer-risk systems (version 2)" },
      { v: "+15%", l: "upfront fraud detection (version 2)" },
      { v: "6", l: "teams adopted the score" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Amazon Business relied on fraud controls that ran after checkout and were built for consumers. Business customers behave differently: one account can have thousands of users placing large orders, which looked suspicious to consumer-built controls. Fraud rings used bots to register many accounts that couldn’t be stopped before checkout. Steps like sign-up and credit applications had no fraud assessment at all, so good customers absorbed the friction through manual reviews and holds.",
        ],
      },
      { type: "pull", text: "Checkout is too late and too blunt. By then, the good customers are the ones who absorb the friction." },
      {
        type: "prose",
        h: "The strategy",
        paras: [
          "I wrote a PRFAQ instead of a requirements document, because the hard part was getting engineering, buyer risk and leadership to agree on a different strategy. It proposed one Business Fraud Score that assesses a business’s fraud risk at registration, before any order, and keeps reassessing as behavior arrives, so any team can apply risk-based controls anywhere in the customer journey. It paired detection with a challenge, identity verification, so that good customers pass and bad actors face friction.",
          "Credit Systems engineering used the PRFAQ to start storyboarding and technical design, and its four phases became the roadmap through version 2.",
        ],
      },
      {
        type: "flow",
        h: "Four phases",
        steps: [
          ["Core score", "Built on internal data."],
          ["External intelligence", "Added outside risk signals."],
          ["Real-time service", "Scores available when a team needs them."],
          ["Continuous assessment", "Reassessed as behavior arrives."],
        ],
      },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Score the business, not the user or the transaction.",
            d: "Business credit lines are set at the business level, so the score is too.",
          },
          {
            t: "Optimize for precision over recall, on purpose.",
            d: "A false positive suspends a legitimate business’s credit line, which can be large. I set the launch threshold for about 99% precision, accepting that the score would catch only part of the fraud on its own, because post-checkout controls would catch the rest. Before launch I required a three-week shadow run on live traffic and a back-test, because a model can look excellent offline and drift on real data.",
            cost: "Lower recall on its own. On live shadow data it produced essentially no false suspensions. The principle: decide which mistake is expensive, and design layers so no single control has to be perfect.",
          },
          {
            t: "One shared score. Each team chooses its response.",
            d: "I designed the score as a service. Buyer risk used it as an input to its fraud models, because it could flag every account on a risky domain before any order. Credit used it to remove credit lines from fraudulent customers. Sign-up verification, Business Prime, payment verification and the small-business credit card team each used it to block, verify or filter. Each integration had its own dependency to manage: data engineering, the ML platform, the clickstream team and Legal.",
            cost: "Six teams adopted it. I counted adoption only when the score changed a decision.",
          },
          {
            t: "Ask what the score missed.",
            d: "I led a deep dive into worldwide Amazon Business data and found fraudsters who passed the registration score but behaved unlike real businesses before their first order. The gap wasn’t the model’s accuracy, it was the signals, because a registration snapshot can’t see behavior. Version 2 added a behavioral model that keeps assessing each new customer from registration until their first order, plus IP-based detection and a blocklist. I partnered with the buyer-risk team’s science to reuse their insights. It was the first fraud model in our organization to use customer behavior.",
          },
          {
            t: "Take the one-week path around a 22-week dependency.",
            d: "The IP blocklist was planned for the ML platform’s feature store, about 22 weeks of work that would have pushed the launch back a quarter. Engineering proposed a refreshable in-memory cache instead, about a week. I made the call on one condition: the design had to guarantee the cache always loaded the latest list, with no corrupted or stale data. That was the real risk, not the storage choice.",
            cost: "We shipped on schedule. The blocklist and IP rules contributed about 10% of the gain in upfront detection.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Version 1", before: "—", after: "~$18M in fraud losses avoided", note: "The score covered all of Pay by Invoice." },
          { label: "Version 2, time to detection", before: "Buyer-risk systems", after: "~10 days earlier", note: "On average." },
          { label: "Version 2, upfront detection", before: "Baseline", after: "+15%", note: "The IP blocklist and rules contributed about 10% of that." },
          { label: "Version 2, fraudulent credit lines", before: "—", after: "~$2.7M identified", note: "" },
          { label: "Adoption", before: "—", after: "6 teams", note: "Buyer risk, credit assessment, sign-up verification, Business Prime, payment verification, small-business credit card." },
        ],
        after: "A follow-up program targeted a false-positive rate below 0.5%, so good customers don’t pay for the detection gains.",
      },
      {
        type: "prose",
        h: "What I took from it",
        paras: ["Fraud prevention isn’t one gate. It is the right check at each step, with the cost of each kind of mistake made explicit."],
      },
    ],
    demonstrates: ["Trust and safety", "Precision vs. recall", "Strategy docs (PRFAQ)", "Cross-team platform adoption", "Investigation to product"],
    note: "Detection signals, thresholds and volumes are deliberately left out. Figures are rounded.",
  },

  /* ------------------------------------------------------------------ 06 */
  {
    slug: "credit-products",
    n: "06",
    title: "Extending credit to small businesses the bureaus couldn’t see",
    short: "Credit products",
    blurb: "An ML underwriting product that moved SMB credit approval from 4% to 15% with positive economic profit.",
    org: "Amazon Business Financing and Credit",
    domain: "Fintech, credit, responsible AI",
    role: "Product owner for the ML credit product. Owned a goal tracked by Amazon’s senior leadership team.",
    scope: "Credit Science, engineering, risk, legal. Monthly VP-level reviews.",
    tags: ["Credit", "ML underwriting", "Responsible AI"],
    headline: { v: "4% → 15%", l: "SMB credit approval" },
    metrics: [
      { v: "4% → 15%", l: "SMB credit approval", small: true },
      { v: "50K+", l: "customers reached" },
      { v: "$71M", l: "incremental spend, with positive economic profit" },
      { v: "6–8%", l: "lower potential losses in simulation from a blended portfolio" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Small businesses drove a large share of sales on Amazon Business, but only 4% were approved for credit. Underwriting relied on credit bureau data that was missing for many small businesses, and credit lines had a high minimum. Manual reviews showed many declined businesses were creditworthy. Approved enterprise customers, meanwhile, rarely used their credit, because of a long onboarding process and generic marketing.",
        ],
      },
      { type: "pull", text: "Credit history wasn’t the only evidence of creditworthiness. Purchasing and payment behavior on Amazon was another." },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Rebuild underwriting on Amazon behavioral data.",
            d: "I partnered with Credit Science to assess businesses on their purchasing and payment behavior rather than primarily on bureau records. I built it in-house because it was a differentiating capability, and bounded the downside with a small launch and progressive exposure.",
          },
          {
            t: "Test the concept before building.",
            d: "Concept testing with 20 to 30 potential customers showed that a checkout-only credit offer got a lukewarm response. Small businesses needed to know their monthly eligibility to plan purchases. The original design hid the limit in advance as a risk control. I redesigned the product to share eligibility at the start of each month, with lower limits, transaction-level controls and a pause on delinquency.",
          },
          {
            t: "Let simulation change the portfolio, not just the threshold.",
            d: "Pre-launch simulations with Data Science showed potential losses on the target small businesses. I didn’t lower approvals. I proposed adding lower-risk enterprise customers who had not been approved, and the updated simulation showed 6–8% lower potential losses. Engineering built the extra integrations. I also capped exposure by risk tier, restricted financing in high-loss categories, and optimized for economic profit, not approval counts.",
            cost: "A longer path to launch, and one that avoided scaling a loss-making segment.",
          },
          {
            t: "Batch scoring with a live eligibility check.",
            d: "I separated customer-level creditworthiness, assessed periodically in batch from purchase and repayment history, from transaction-level eligibility, checked live through an API at checkout. There was no real-time model inference in checkout, which avoided latency and availability dependencies. Real-time underwriting stayed on the roadmap.",
            cost: "Impact arrived about three months sooner. The lesson: decide which information must be fresh at transaction time.",
          },
          {
            t: "Phase the launch.",
            d: "A controlled 5% launch came first, with smaller limits and purchase-level controls. I monitored approvals, acceptance, spend and repayment before expanding. The work ran on annual objectives, quarterly milestones and biweekly sprints, with monthly VP-level business reviews.",
          },
        ],
      },
      {
        type: "layers",
        h: "Responsible AI choices",
        intro: "Credit models carry obligations that most products don’t. These were the controls I put in place.",
        rows: [
          ["Inputs", "The model used business-level data only. Owner personal attributes and ZIP code were excluded as restricted."],
          ["Transparency", "Declined applicants received adverse-action reason codes."],
          ["Testing", "I tested the model’s impact on small businesses versus enterprise customers, and monitored segment approvals after launch."],
          ["Review", "The financial risk models were reviewed in parallel with Amazon’s financial risk teams. PII was handled throughout model building."],
        ],
      },
      {
        type: "prose",
        h: "A second credit product",
        paras: [
          "I also scaled a global consumer credit product with three levers: ML-personalized marketing ($15M in incremental revenue), credit bureau integrations (17% more data coverage and a 7% lift in approvals) and an onboarding redesign (50% fewer abandonments).",
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "SMB credit approval", before: "4%", after: "15%", note: "" },
          { label: "Incremental spend", before: "—", after: "$71M", note: "50K+ customers, with positive economic profit." },
          { label: "Credit losses", before: "—", after: "None after full launch", note: "The simulated blended portfolio had 6–8% lower potential losses." },
        ],
      },
      {
        type: "prose",
        h: "What I took from it",
        paras: ["Validate the customer opportunity and the portfolio economics separately. In a risk product, a good customer outcome can hide a bad portfolio."],
      },
    ],
    demonstrates: ["ML product in a regulated domain", "Risk and economics trade-offs", "Concept testing", "Responsible AI", "Phased launches"],
    note: "Figures are rounded. Internal details are withheld.",
  },

  /* ------------------------------------------------------------------ 07 */
  {
    slug: "trace",
    n: "07",
    title: "TRACE: explaining shipping costs to sellers, and what to do about them",
    short: "TRACE",
    blurb: "A cost-driver attribution product that told sellers why shipping costs changed and what they could do.",
    org: "Amazon, supply chain and cost optimization",
    domain: "Marketplace ML, supply chain",
    role: "Product owner. My goal was to drive $60M in seller cost savings.",
    scope: "Finance, operations, data science, data engineering and engineering",
    tags: ["Attribution", "Marketplace", "Simplification"],
    headline: { v: "~$40M", l: "in shipping-cost savings" },
    metrics: [
      { v: "~$40M", l: "in shipping-cost savings from TRACE" },
      { v: "50+", l: "cost drivers explained" },
      { v: "~14", l: "tables owned by different teams" },
      { v: "60M", l: "products covered" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "Shipping accounted for roughly half of an item’s operating cost, but sellers couldn’t understand why their costs changed or what to do about it. The complexity was layered: about 50 controllable and uncontrollable drivers, such as fuel prices. Costs were charged per package, but sellers could only act per item. The data sat in about 14 tables owned by different teams.",
        ],
      },
      { type: "pull", text: "Why did my shipping cost change? What can I do about it?" },
      {
        type: "decisions",
        h: "Three decisions that removed complexity",
        intro: "I worked backward from those two seller questions.",
        items: [
          {
            t: "Make costs understandable at the item level.",
            d: "Amazon incurred costs per package, but sellers could only act per item. With Science I developed a cost-allocation approach based on occupied and unused package space.",
          },
          {
            t: "Explain the change, not the total.",
            d: "Shipping cost depended on more than 50 interrelated factors. Sellers could influence changes, not the whole bill, so I chose to explain changes. Science separated primary and secondary drivers and quantified each factor’s contribution to the increase.",
          },
          {
            t: "Turn model output into actions with rules.",
            d: "Some drivers, like fuel prices, were outside sellers’ control. Rather than expose complex model output, I designed rules that translated it into actions: reduce packaging, or improve inventory placement.",
          },
        ],
      },
      {
        type: "decisions",
        h: "Trade-offs on the way",
        items: [
          {
            t: "Fifteen months of training data, not two years.",
            d: "Finance wanted two years. I argued for fifteen months, which covered about 95% of what Finance needed to compare, avoided a large compute bill, and kept fuel-price swings from dominating the signal.",
          },
          {
            t: "Serverless processing and explicit data contracts.",
            d: "A multi-terabyte monthly pipeline ran on EMR Serverless. I set data contracts and service-level agreements with the upstream data owners, because the product depended on tables I didn’t control.",
          },
          {
            t: "Email first, then Seller Central.",
            d: "Launching through email got us to market faster and let us learn how sellers responded before building the Seller Central experience on APIs.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Shipping-cost savings", before: "—", after: "~$40M", note: "TRACE’s contribution. SPORT, TRACE and MOQ together delivered $100M+." },
          { label: "Reach", before: "—", after: "60M products", note: "Foundation for expanding to other marketplaces." },
        ],
      },
      {
        type: "prose",
        h: "What I took from it",
        paras: [
          "Simplifying a complex product means deciding what customers need to understand, what the system should handle for them, and what complexity doesn’t help them make better decisions.",
        ],
      },
    ],
    demonstrates: ["Simplifying complexity", "Cross-team data dependencies", "Explainable ML for end users", "Launch sequencing"],
    note: "Figures are rounded. Internal details are withheld.",
  },

  /* ------------------------------------------------------------------ 08 */
  {
    slug: "sport",
    n: "08",
    title: "SPORT: a recommendation product that sellers weren’t acting on",
    short: "SPORT",
    blurb: "An inventory-placement product whose adoption lagged its goal, and what I changed once I understood why.",
    org: "Amazon, supply chain and cost optimization",
    domain: "Marketplace ML, adoption",
    role: "Product owner. Strategy, adoption roadmap and the API specification.",
    scope: "A team of 7+ engineers and scientists, and 20+ senior stakeholders",
    tags: ["Adoption", "APIs", "Learning from a miss"],
    headline: { v: "1% → ~10%", l: "seller adoption" },
    metrics: [
      { v: "1% → ~10%", l: "seller adoption", small: true },
      { v: "27%", l: "the goal I did not reach" },
      { v: "300 → 1,700", l: "recommendations per two weeks", small: true },
      { v: "3", l: "partner teams integrated the APIs" },
    ],
    sections: [
      {
        type: "prose",
        h: "What it does",
        paras: [
          "SPORT is an ML inventory-optimization product. It recommends that sellers move inventory from higher-cost to lower-cost fulfillment channels, with projected savings. It reached sellers through bi-weekly emails linking to a Seller Central page. Adoption sat at 1%, against a goal of 27%.",
          "To get SPORT to recommend placement decisions at all, I had to win the approval of the VP of Amazon FBA. I worked across 20+ senior stakeholders to do it.",
        ],
      },
      { type: "pull", text: "The model was fine. The journey from recommendation to action wasn’t." },
      {
        type: "prose",
        h: "What I got wrong",
        paras: [
          "After launch, adoption and the business goal were missed. I researched with sellers who followed the recommendations and sellers who didn’t. It showed that I had neglected the experience of acting on a recommendation, and that sellers often couldn’t find it in the first place. I had optimized the model and under-invested in everything around it.",
        ],
      },
      {
        type: "decisions",
        h: "What I changed",
        items: [
          { t: "Widen the surface.", d: "I expanded the number of recommendations from 300 to 1,700 per two weeks." },
          { t: "Add a better entry point.", d: "A Seller Central ingress point added about 15% more page traffic and 2% more adherence." },
          { t: "Market it through account managers.", d: "Account-manager outreach moved adoption from 1% to 3%." },
          { t: "Try auto-adherence.", d: "In an opt-in pilot, half of 20 sellers consented. That was too few to move the goal, so I stopped treating it as the answer." },
          {
            t: "Make recommendations available wherever sellers already work.",
            d: "I wrote the spec for SPORT APIs on Amazon’s Selling Partner APIs, returning per-item channel recommendations, projected 90-day savings, and earned or missed savings from past recommendations. The partner teams integrated them so inventory moves could happen at scale without depending on each seller.",
            cost: "Three partner teams integrated the APIs: Seller Central, the RIM team and the inventory placement team.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Seller adoption", before: "1%", after: "~10%", note: "The combined result of the APIs, wider recommendations, the Seller Central entry point and account-manager marketing. The goal was 27%." },
          { label: "Recommendations", before: "300 per two weeks", after: "1,700 per two weeks", note: "" },
        ],
        after: "I missed the goal that year. The roadmap that followed took adoption to about 10%, and SPORT became part of $100M+ in savings together with TRACE and MOQ.",
      },
      {
        type: "prose",
        h: "What I took from it",
        paras: ["The end-to-end customer experience matters as much as your own product."],
      },
    ],
    demonstrates: ["Adoption diagnosis", "API product design", "Influence on senior leaders", "Owning a miss"],
    note: "Figures are rounded. Internal details are withheld.",
  },

  /* ------------------------------------------------------------------ 09 */
  {
    slug: "moq",
    n: "09",
    title: "MOQ: recommending order thresholds that cut shipping cost without hurting conversion",
    short: "MOQ",
    blurb: "An ML recommendation product with a measured experiment and APIs that other teams reused.",
    org: "Amazon, supply chain and cost optimization",
    domain: "Marketplace ML, experimentation",
    role: "Product owner. Strategy, experiment design, APIs.",
    scope: "Science, engineering, Seller Central and country teams",
    tags: ["Experimentation", "APIs", "ML recommendation"],
    headline: { v: "~60%", l: "higher seller adherence" },
    metrics: [
      { v: "~60%", l: "higher seller adherence than control" },
      { v: "20K", l: "merchants, 120K offers" },
      { v: "$20M", l: "in seller shipping-cost savings" },
      { v: "5×", l: "seller visits from a home-page card" },
    ],
    sections: [
      {
        type: "prose",
        h: "The problem",
        paras: [
          "A minimum order quantity is the number of units a customer must buy in one order. Set it too low and shipping cost per order rises. Set it too high and conversion falls. MOQ recommends an item-level threshold that balances both.",
        ],
      },
      {
        type: "flow",
        h: "How it works",
        intro: "Two models feed one decision.",
        steps: [
          ["Predict conversion", "A classifier estimates how conversion changes with the threshold."],
          ["Predict shipping cost", "A regression estimates shipping cost at each threshold."],
          ["Apply the economics", "A profitability equation picks the best threshold per item and caches it."],
          ["Serve", "APIs return a seller’s items with recommended thresholds, or an item’s accepted threshold for the website."],
        ],
        after:
          "Both models run as SageMaker batch jobs. A Lambda applies the profitability equation and writes to a DynamoDB cache, and API Gateway with Lambda serves it. I also exposed each model as its own endpoint, which let me show sellers their potential sales impact and reuse the models in a shipping-cost optimization model.",
      },
      {
        type: "decisions",
        h: "Decisions",
        items: [
          {
            t: "Optimize two competing objectives in one equation.",
            d: "Lower shipping cost and higher conversion pull against each other. A profitability equation over both models, rather than a rule on one, let the product recommend the thresholds that were best for the business and the seller.",
          },
          {
            t: "Prove it with a controlled experiment.",
            d: "I ran a 13-week experiment with treatment and control groups before the full rollout.",
            cost: "About 60% higher seller adherence, lower shipping cost, and no measurable decline in conversion.",
          },
          {
            t: "Design the APIs for reuse.",
            d: "The recommendation APIs were consumed by Seller Central and by country teams in two Asian countries. A home-page card drove five times as many seller visits.",
          },
        ],
      },
      {
        type: "compare",
        h: "Results",
        rows: [
          { label: "Seller adherence", before: "Control", after: "~60% higher", note: "Treatment versus control." },
          { label: "Reach", before: "—", after: "20K merchants, 120K offers", note: "" },
          { label: "Seller shipping-cost savings", before: "—", after: "$20M", note: "Part of the $100M+ delivered across SPORT, TRACE and MOQ." },
          { label: "Conversion", before: "—", after: "No measurable decline", note: "Before full rollout." },
        ],
      },
    ],
    demonstrates: ["Experiment design", "Two-sided trade-offs", "API reuse", "ML recommendation products"],
    note: "Figures are rounded. Internal details are withheld.",
  },
];
