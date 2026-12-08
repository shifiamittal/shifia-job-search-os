# LinkedIn Experience Descriptions (v7, 2026-12-07)

Same structure as v6: one story per role, short headed paragraphs in order, results, then a Focus keyword line. Up to 2,000 characters each. Updated with the facts added to `context-library/experience-library.md` and `base-resume.md` since 2026-10-22. What changed and why: `linkedin/profile-update-2026-12.md`. Avoid typing ">" or "&" in LinkedIn descriptions; they break on paste.

---

## Keystone.ai · Principal Product Manager – Technical, Agentic AI Platform (1,997 chars)
Jun 2024 – Present · Seattle, WA

Keystone.ai sold demand forecasting as consulting: every client needed its own team and 6+ months. I own product strategy, roadmap, pricing and go-to-market for Deep Enterprise, the enterprise AI platform that replaced that model, and set direction for 30+ engineers and data scientists with the CEO and CTO.

From consulting to a platform
I made the case for one product instead of custom builds, chose forecasting as the first AI use case, and productized the pipelines and AI capabilities clients reuse. Deployment fell from 6 months to 4 and forecast accuracy (WAPE) improved 21%. I set modular subscription pricing: two clients upgraded to the agent module at +$500K a year each, and delivery fell from ~7 people per client to ~1. The business reached $7.5M ARR and $25M in annual client savings across 5 Fortune 500 clients.

From forecasts to agentic workflows
Planners still spent 4 hours a day reviewing forecasts. A Claude Code prototype hit 70%+ acceptance in shadow mode, and I moved the roadmap to agents.
• Multi-agent system on LangGraph: orchestration, MCP tool calling, memory, RAG and human-in-the-loop approval.
• Agent evaluation and observability: reference cases, LLM-as-judge, launch gates, regression tests, production traces.
• Guardrails through risk-tiered autonomy and audit logs.
• Change management: trained ~15 planners, scientists and engineers; ran monthly reviews with the client's CSCO and CTO.
Planner work fell to 4 hours a week, overrides from 50% to 20%, and overstock from $5M to $2M.

Grounding agents and serving developers
A semantic layer and data catalog grounded agents in client data, a rebuilt retrieval pipeline lifted precision from 58% to 81%, and model routing cut agent cost ~30%. A multi-tenant data platform cut deployment from 3 months to 3 weeks; an API catalog let developers onboard 5 client dashboards while platform-team support fell from 50% to 10%.

Focus: AI platforms · agentic AI · agent evaluation · context engineering · data platforms

Skills (top 3 first): Agentic AI · AI Platforms · AI Evaluation · AI Agents · Generative AI · Large Language Models (LLM) · Retrieval-Augmented Generation (RAG) · Workflow Automation · Pricing Strategy · Go-to-Market Strategy

---

## Amazon · Sr. Product Manager – Technical, ML Credit & Risk Products (1,945 chars)
Aug 2022 – Jun 2024 · Seattle, WA

Small businesses drove ~60% of Amazon Business sales, but only 4% qualified for credit, and ~100K left each year, partly for lack of it. I owned the ML-powered credit, financing and fraud products for Amazon Business customers, from strategy and underwriting through launch and growth, and reported monthly to VP-level leadership on a program tied to an Amazon S-team lending goal.

Building the underwriting
I rebuilt SMB underwriting on Amazon behavioral data with data science, for small businesses with thin credit files. Approvals rose from 4% to 15%, with exposure capped by risk tier and high-loss categories restricted.
• Partnered on the credit risk model: model selection, profit-based thresholds, SHAP explainability and model documentation.
• Defined versioned REST APIs for credit eligibility at checkout and fraud checks at onboarding.

Leading the fraud strategy
Amazon Business relied on consumer fraud controls that ran after checkout, which missed fraud rings registering accounts in bulk. I led the strategy for the Business Fraud Score, which assesses every business at sign-up and before its first order; data science built the model. It avoided ~$18M in fraud losses, caught fraud ~10 days earlier, cut false positives 35%, and was adopted by 6 teams, from credit to sign-up verification.

Learning before scaling
A 5% A/B test showed checkout-only credit underperformed. Customer interviews revealed SMBs needed to see monthly eligibility to plan purchases, so I redesigned around monthly limits, transaction controls and delinquency pauses.

Scaling
• The financing product reached 50K+ business customers and $71M in incremental revenue.
• For a global consumer credit product, ML-personalized marketing added $15M in revenue, bureau integrations lifted approvals 7%, and an onboarding redesign cut abandonment 50%.

Focus: fintech · credit risk · fraud prevention · trust and safety · machine learning · experimentation

Skills (top 3 first): Fraud Prevention · Credit Risk · Machine Learning · Fintech · Trust and Safety · Experimentation (A/B Testing) · APIs

---

## Amazon · Sr. Product Manager – Technical, ML Ops Platform (1,970 chars)
Jul 2020 – Jul 2022 · Seattle, WA

Amazon Lending's risk models, behind $8B in credit, were growing 30% a year. Each one took 3–4 months of engineering to ship, with no central model governance. I owned vision, roadmap and adoption for MDLC, the model development lifecycle platform that fixed this: self-service MLOps on SageMaker for 30+ data scientists.

Designing the platform
I interviewed scientists, engineers and risk and compliance partners, then set three pillars: self-service ML pipelines, model governance and privacy, and onboarding run as a product.
• Standardized pipelines, CI/CD, versioning, lineage and model inventory on SageMaker, Step Functions, Lambda, Glue and ECR.
• Auto-containerization from a git link saved ~2 engineering headcount over 2 years.

Making governance automatic
• Made monitoring and alerting a platform default to meet the Federal Reserve's model-risk guidance: coverage grew from 30 to 100 models and avoided ~400 science-weeks of setup.
• The model portfolio became audit-ready.
• When a senior technical manager doubted scientists would use governance features, we tested it with customers together; the features launched.

Taking privacy beyond my org
With Legal and privacy bar raisers, I wrote the ML privacy specification, presented it to the VP of Data Privacy and the Payments VP, and made privacy a default for ML across ~20 Amazon Payments teams: on-demand deletion, customer data-access requests and retention-based deletion. Shipping semi-automated in ~2 months instead of 1.5 years for full automation saved 5 science FTE a year.

Results
• Production models grew from 50+ to 100+, with no added headcount.
• Deployment time fell 40%; platform features saved 6 science headcount a year.
• Onboarding run as a product cut maintenance from 5 to 3 weeks per team; NPS 8+ with scientists; 5 teams outside Lending adopted the platform.

Focus: MLOps · model development lifecycle · model governance · ML platforms · data privacy · developer productivity

Skills (top 3 first): MLOps · Model Governance · Machine Learning Platforms · Amazon SageMaker · Data Privacy · Platform Strategy · Developer Experience

---

## Amazon · Product Manager, ML Recommendations (Supply Chain) (1,849 chars)
Nov 2018 – Jun 2020

Shipping was ~50% of item cost on Amazon (~$50B a year), and its drivers were spread across 50+ factors in 14 systems. I built three ML products that moved from explaining shipping cost to acting on it, delivering $100M+ in cost savings. I led a 7+ person engineering and science team and worked across 20+ senior stakeholders.

Explaining the cost: TRACE
A causal attribution product that explains shipping-cost changes and prescribes the top action for each seller.
• Unified data across 50+ cost drivers from 14 systems owned by 14 teams, with data contracts and SLAs.
• Built a multi-TB pipeline on EMR Serverless; negotiated 15 months of training data instead of 2 years, meeting 95% of needs at far lower compute cost.
• Delivered recommendations through Seller Central APIs: $40M in savings against a $60M org goal.

Moving inventory: SPORT
ML recommendations to move inventory from high- to lower-cost fulfillment channels. I won the VP of FBA's approval to recommend inventory placement to sellers and exposed SPORT through Selling Partner APIs, which 3 partner teams integrated. When adoption missed its goal, seller research showed the gap was in acting on recommendations, so I redesigned discoverability and execution; adoption rose from 1% to 10%.

Setting purchase thresholds: MOQ
ML recommendations for item-level purchase thresholds, with APIs used by Seller Central and 2 Asian marketplaces. Scaled to 20K merchants and 120K offers; a controlled experiment showed ~60% higher adherence, $20M in seller shipping savings and no conversion loss.

Getting alignment
Finance, Operations, data science, data engineering and engineering agreed on one design, and TRACE became the base for expanding to other marketplaces.

Focus: machine learning · recommender systems · causal inference · supply chain optimization · marketplace products

Skills (top 3 first): Machine Learning · Recommender Systems · Causal Inference · Supply Chain Optimization · APIs · Marketplace Products

---

## Amazon · Product Manager, Amazon Pricing (925 chars)
Oct 2016 – Oct 2018

Amazon's pricing leaders needed to know how customers saw Amazon's prices against other retailers, country by country. I owned the global price-perception program that answered that question and the tools they used to act on it.

Measuring price perception
I benchmarked Amazon's price perception against 800+ retailers in 17 countries. The signals fed Amazon's pricing models that set product prices and drove pricing changes.

Putting it in leaders' hands
I launched self-service pricing insight tools adopted by 40+ global pricing leaders, and designed automated price-perception dashboards that replaced manual reporting and saved analyst time.

Growing the team
I managed a Program Manager and supported their promotion from L4 to L5: coached them to run an external survey vendor and 30+ stakeholders across 15+ countries on their own, reviewed analysis before it reached stakeholders, and wrote the promotion document.

Skills (top 3 first): Pricing Strategy · Competitive Intelligence · People Management · Analytics

---

## Cognizant Technology Solutions · Business Analyst (199 chars)
May 2015 – Sep 2016 · Chennai, India

I owned the pre-sales lifecycle for infrastructure setup deals across Asia Pacific, working with technical solution architects to design solutions and pricing. Across 30+ deals worth $25M, I won 45%.

Skills: Pre-Sales · Solution Architecture · Pricing · Enterprise Technology

---

## Engineers India Limited · Intern
Leave blank or remove.
