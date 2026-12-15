# CD&R: Senior AI Product Leader, scorecard round prep

Round: recruiter scorecard evaluation, Tue 2026-12-15 (the recruiter's firm partners with CD&R; the recruiter called this "the first formal round").
Focus (per recruiter): agentic ownership, agents you owned, multi-agent platforms, your role in technical buildouts, broad customer engagement. A technical and commercial background check.
Sources: Otter call 2026-12-09, `experience-library.md`, `qa-master.md`, `interview-history.md`, `interview-answer-style-guide.md`, web (cited in section 1). No CD&R file in `insider-data/company-intel/`.

---

## 0. Numbers card (canonical only, say these and nothing else)

| Topic | Say |
|---|---|
| Experience | 11+ years in ML/AI products; ~8 years Amazon (2016–2024); Keystone.ai 2024–2026 |
| Forecast agent | planner effort **4 hrs/day → 4 hrs/week**; **70%** of recommendations accepted at launch; overstock **$5M → $2M** |
| Agent cost | **~30%** lower through model routing (cheap models for simple cases, strong models for ambiguous ones) |
| Tiered autonomy | action acceptance **30% → 80%** after the redesign (a different metric from the 70%) |
| Override rate | **50% → 20%**, cumulative across all improvements, "contributed to" |
| Keystone business | **$7.5M ARR**; **$25M** annual client savings; **5** enterprise clients, all renewed; **2** upgraded to agents (+$500K ACV each) |
| Deployment | Deep Enterprise **6 → 4 months**; data platform **3 months → 3 weeks** |
| Team | product direction across **30+ engineers and scientists**; data platform **7–8 engineers** |
| Amazon | credit product **$71M** incremental revenue, **50K+** customers; SMB approvals **4% → 15%**; fraud score prevented **~$18M** in losses, false positives **−35%**, used by **6** payment teams; ML Ops platform **30+** scientists, **100+** models |
| Amazon supply chain | **$100M+** savings across SPORT, TRACE, MOQ (**this is Amazon, not Keystone**) |

**Do not say:** "$100M savings at Keystone," client names (say "a Fortune 500 CPG client," "a global manufacturer"), "currently at Keystone," ">80% accepted."

---

## 1. Who is Clayton, Dubilier & Rice (CD&R)?

**In one line:** one of the oldest US private equity firms (founded 1978, New York and London), known for putting former CEOs and operators to work inside the companies it buys.

**How private equity works, in 30 seconds:**
- A PE firm raises a fund from pensions, endowments and similar investors, buys controlling stakes in companies (the "portfolio companies" or "portcos"), holds them for roughly 3–7 years, improves them, then sells or takes them public.
- Returns come from three places: growing earnings (EBITDA), paying down debt, and selling at a higher multiple. **Operational improvement is CD&R's signature lever.**
- Every portco has a **value creation plan**: the specific levers (revenue growth, margin, cost, working capital) the firm expects to pull during the hold. Many start with a **100-day plan**.

**What makes CD&R different:**
- It pioneered the **operating partner model**: full-time former CEOs and senior executives who work alongside the deal team, often sit on portco boards, and drive the value creation plan. Sources describe a tailored 100-day plan co-led by operating partners and management.
- Scale: about **$82B–$87B** in assets under management in 2025 filings; the recruiter said ~$86B and "11th in the PEI 300." [VERIFY: figures differ by source and date]
- Sectors: industrials, healthcare, consumer, business services, financial services, technology.
- Examples of holdings the recruiter named in healthcare: R1 RCM (revenue cycle management for hospitals). Other well-known CD&R deals I believe are correct but you should check before naming: Focus Financial Partners (wealth management), Veritiv (distribution), Opella (Sanofi's consumer health business). [VERIFY before mentioning any of these]
- The recruiter said "about 70 businesses"; one tracker lists 45 current portfolio companies. Don't quote a count; say "dozens of portfolio companies."

**Why this matters for you:** the role is an operating-partner-style seat for AI. Your job would be to find where AI moves a portco's P&L, build the roadmap, get it shipped with the portco's team, and prove the result. That is the Keystone job (enter an enterprise, learn the workflow, ship AI, tie it to dollars) across many companies.

**What you still don't know (ask Alan, not the recruiter):** how engagements are scoped and how long they last, whether the team builds itself or directs portco engineering, how success is measured (EBITDA impact? adoption?), and how the recruiter's firm and CD&R split the work.

Sources: [Wikipedia](https://www.wikipedia.com/wiki/Clayton_Dubilier_%26_Rice), [CD&R approach](https://cdr.com/firm/approach), [Umbrex operating partner guide](https://umbrex.com/resources/private-equity-operating-partner-groups/private-equity-operating-partner-clayton-dubilier-rice/), [Altss adviser profile](https://altss.com/profile/clayton-dubilier-and-rice), [CD&R news: Operating Principal hire](https://www.cdr.com/news/mittu-sridhara-joins-clayton-dubilier-rice-as-operating-principal), [Briefglance on industrial/AI hire](https://briefglance.com/articles/cdr-taps-former-fortive-ceo-to-sharpen-its-industrial-edge) (aggregator, verify).

---

## 2. What engineering builds for a production AI agent (forecast agent example)

Use this to answer "what was your role vs. engineering's?" crisply. The general pattern is below. **Before naming a specific tool in the interview, confirm it was used for the agent;** the library lists your Keystone stack familiarity (LangGraph, MCP, Bedrock, SageMaker, Lambda, SQS, EventBridge, Step Functions, Qdrant, FastAPI, Next.js, Pulumi, Argo), and confirms LangGraph + memory + MCP for the agents.

| # | Component | What engineering sets up | Forecast agent example |
|---|---|---|---|
| 1 | **Data pipelines** | Ingest, clean and version the data the agent reads; freshness and completeness checks | Shipments, orders, promotions from the client's SAP-fed data; late-shipment checks |
| 2 | **Trigger / event layer** | When the agent runs: schedule or event, queueing, retries | Run after each weekly forecast cycle; exceptions queued for triage |
| 3 | **Orchestration** | The agent graph: steps, routing, state, memory, timeouts, error handling | LangGraph: router → exception triage → root-cause diagnosis → retrain/override recommendation |
| 4 | **Tools** | APIs the agent can call, with permissions and input/output checks | Query data, pull model metrics and drivers, look up past incidents, propose an override; guardrails written into the tool definitions, exposed through MCP |
| 5 | **Retrieval / knowledge** | Embeddings, vector store, ingestion of documents and past cases | Prior incidents, past overrides, trade calendar; domain-tuned embeddings |
| 6 | **Model access** | LLM gateway, model routing, rate limits, caching, cost tracking | Cheap model for simple cases, strong model for ambiguous ones (~30% cost cut) |
| 7 | **Evaluation harness** | Golden test set, regression runs on every change, LLM-as-judge, dashboards | Historical exceptions with expected diagnoses; judge runs async, off the critical path |
| 8 | **Observability** | Traces of every step and tool call, logs, latency/cost metrics, alerts | Traces used to find the warehouse-move failure (K5) |
| 9 | **Human-in-the-loop UI** | Review screen, accept/reject, audit log | Agent dashboard where planners accept or reject recommendations |
| 10 | **Write-back integration** | Pushing approved actions into downstream systems safely | Approved overrides flow into supply planning |
| 11 | **Deployment and security** | Infrastructure as code, CI/CD, identity and access, PII handling, tenant isolation | Deployed inside each client's cloud (AWS and Azure) with Pulumi |

**What you (PM) owned:** the problem and workflow analysis, where to use rules vs. an agent, the autonomy tiers and approval rules, success metrics and launch gates (>70% exception recall, >70% acceptance in shadow mode), the evaluation set and rubric with domain experts, rollout and adoption, and cost targets. **What you built yourself:** the Codex prototype that proved >70% acceptance in shadow mode and won the engineering investment.

**Spoken (~70 words):** "I owned what the agent should do and how we'd know it worked: the workflow, where to use rules versus an agent, the autonomy rules, the launch gates and the evaluation set. I built the first prototype myself to prove the value. Engineering built the production system: the data pipelines, the LangGraph orchestration, the tools the agent calls through MCP, the evaluation harness, tracing, and deployment into the client's cloud."

---

## 3. How to prioritize AI initiatives across portfolio companies

A PE-backed AI leader is judged on **P&L impact within the hold period**, so the framework starts from money and time, not from technology.

**Framework (say it as five steps):**
1. **Start from the portco's value creation plan.** Which P&L lines matter most: revenue growth, gross margin, operating cost, working capital (inventory, receivables)?
2. **Map the workflows behind those lines.** Find high-volume, rules-heavy or judgment-heavy work: how many people, hours, errors, delays, dollars.
3. **Score each candidate on four things:**
   - **Value:** estimated EBITDA or cash impact, and how fast it shows up (inside the hold period).
   - **Feasibility:** data readiness, integration with existing systems, technical risk.
   - **Adoption risk:** who has to change how they work, and the cost of a wrong answer (reversible or not, regulated or not).
   - **Reuse:** can the pattern repeat across other portcos (e.g., invoice processing, customer service, demand planning)?
4. **Build a portfolio, not a single bet:** 1–2 quick wins that show results in ~90 days and earn trust, plus 1–2 larger bets with a bigger payoff.
5. **Gate every bet:** prototype → shadow mode → measured pilot → scale or kill, with a metric agreed upfront.

**Your proof that you've done this:** you used RICE at Keystone to sequence explainability → agent → accuracy work (K10); you prototyped the agent to get data before asking for the investment (K11); you killed the cost problem with model routing before scaling (K14).

**Spoken (~120 words):** "I'd start from each company's value creation plan: which P&L lines matter most, revenue, margin, cost or working capital. Then I'd map the workflows behind those lines and score each AI idea on four things: dollar impact and how fast it shows up, data and integration readiness, how much people have to change how they work and the cost of a wrong answer, and whether the pattern repeats across other portfolio companies. I'd pick one or two quick wins that show results in about 90 days, plus one larger bet, and gate each one: prototype, shadow mode, pilot, then scale or stop. At Keystone I used RICE the same way, and I prototyped the agent first so the investment decision was based on data."

---

## 4. Initiatives that competed with the forecast agent

**Real ones at Keystone (you can claim these):**
| Competing initiative | What happened | Story |
|---|---|---|
| More model accuracy work | You swapped ~2 months of planned accuracy work for the agent after the prototype showed >70% acceptance | K11 |
| Explainability features | Sequenced *before* the agent (full reach, low effort, high confidence) | K9, K10 |
| Data platform / faster onboarding | Ran as its own lane; foundation the agent needed | K15 |
| Client-specific requests vs. platform work | Intake rule: delegate, defer, adjust or escalate | K20 |
| CEO's event-stream demo for a prospect | Shipped a 2–3 week slice instead of a 3-month build | K16 |

**Typical competitors at a CPG or industrial portco (hypothetical, for the "how would you prioritize" question):**
- Trade promotion optimization (where to spend promotional dollars)
- Pricing and revenue management
- Procurement and spend analytics (renegotiating with suppliers)
- Invoice and accounts-payable automation
- Customer service / order-management agents
- Inventory optimization (working capital)
- Sales rep copilots

**How to compare them out loud:** "Demand planning wins when inventory or stockouts are a big P&L line and the forecast data is already clean. Invoice automation often wins as the quick win because the value is easy to measure and mistakes are reversible. Trade promotion is usually the biggest dollar pool in CPG but needs the cleanest data and the most change from the commercial team."

---

## 5. Modernizing a monolithic or legacy system with AI

**The concept:** many portcos run on old systems: a single large application (a "monolith"), heavily customized ERP, mainframe code, or data nobody has documented. These slow every change and make AI hard to add. "Modernizing with AI" usually means one or more of:
1. **Understanding the old system:** AI reads code and schemas to produce documentation, dependency maps and field descriptions.
2. **Rewriting pieces:** coding agents translate or refactor code and generate tests, one module at a time.
3. **Carving out services gradually (the "strangler fig" pattern):** put new services around the monolith and move functions out piece by piece, instead of a risky big-bang rewrite.
4. **Wrapping, not replacing:** expose legacy functions through APIs or MCP tools so agents can work on top of the old system while it keeps running.
5. **Data migration and mapping:** AI-assisted schema mapping and data-quality checks.

**Your honest position:** you have not led a code modernization of a legacy monolith with AI. You do have three true, adjacent stories. Use them as analogs and say so.

| Story | Why it fits | Line to use |
|---|---|---|
| **K6 + K7: AI-generated metadata for undocumented client data** | Closest real match. Client data had fields with no descriptions, which caused >60% of the agent's diagnosis failures. You built a metadata generation service with confidence gates, a data catalog and a semantic layer. | "The legacy problem was undocumented data, and we used AI to document it safely" |
| **K2: agent on top of the existing planning process** | The agent worked on top of the client's SAP-fed planning workflow; approved overrides flowed into supply planning. Wrap, don't replace. | "We didn't replace the planning system; we put an agent on top of it" [CONFIRM you're comfortable with this framing] |
| **K13: modular services instead of a monolith** | You chose modular services up front and defended it as business risk (6 weeks upfront vs. a 10× rewrite later); second client onboarded with no refactor | "I've made the monolith-vs-modular call and paid for it upfront" |
| K1 / K17 (backup) | Bespoke per-client builds → reusable platform; standardized model-facing contracts instead of forcing one schema | Process modernization, not code |

**Spoken (~140 words):** "I haven't led a code rewrite of a legacy monolith, but I've solved the problem that usually blocks AI on legacy systems. At Keystone, many client data fields had no descriptions, and over 60% of our agent's diagnosis failures traced back to them. Instead of a manual documentation project, I built a metadata service that generated field descriptions with AI, auto-published only above a confidence threshold, and sent the rest to human review. Diagnosis failures from undescribed fields fell from 60% to 40%, and planner approval of the generated descriptions went from 50% to 80%. The agent itself worked on top of the client's existing planning process rather than replacing it. For a portco with a monolith, I'd follow the same approach: use AI to understand the system first, wrap it with APIs the agents can call, and move pieces out one at a time."

---

## 6. Scorecard answers (spoken, short versions)

Rules for today: **90–120 seconds per answer, then stop and offer to go deeper.** Kill "basically," "so so so," "like," "right?". Numbers only from the card.

### Q1. Tell me about yourself (~130 words)
"I'm a principal technical product manager with 11 years building AI and ML products. Most recently at Keystone.ai, I led a 0-to-1 agentic AI platform for Fortune 500 supply-chain clients. I designed and shipped a multi-agent forecasting system that cut planners' review work from four hours a day to four hours a week, and I led the company's move from consulting to product, reaching $7.5M in ARR with every client renewing. Before that I spent eight years at Amazon, building fraud, credit and supply-chain AI products and the ML platform underneath them. My agentic work is recent, since agents are, but I've shipped one to production with real users and real dollars behind it. What draws me here is doing that across many companies, tied to their P&L."

### Q2. Walk me through an agent you owned end to end (~170 words)
"At Keystone, our forecasting platform beat the client's old tool by about 20%, but planners still spent four hours a day reviewing thousands of forecasts and overriding them. I made three decisions. First, where to use AI: spotting exceptions followed clear rules, so we kept that rules-based; diagnosing them needed hypotheses and several datasets, so that became the agent. Second, how much autonomy: wrong forecast changes hit inventory, so planners approved every consequential action. Third, how to trust it: a golden set of past cases, LLM-as-judge for grounding, expert review, and a shadow-mode launch gate of 70% acceptance. We hit it and went live. Planner effort fell to four hours a week, overstock dropped from $5M to $2M, and I tracked acceptance, latency, cost and traces after launch. I owned it from the user interviews through the prototype to production with engineering."

### Q3. How many agents or AI systems have you owned? Production or prototype? (~110 words)
"In production at Keystone: the forecasting agent, which is a multi-agent system with a router, a triage step, a diagnosis agent and a recommendation agent; the data catalog and semantic layer that grounds it; and model routing that cut its run cost about 30%. Before that, at Amazon, production ML systems: a fraud score used by six payment teams, credit decisioning, and the ML Ops platform behind 100-plus models. On my own, I've built a job-search agent; it taught me when not to use an agent, because splitting it into deterministic search plus agentic evaluation took recall to 100% on my test sets."
- ⚠️ Only mention HAT-AI or REI-Agent if you can talk about each for two minutes. The library has no detail on either.

### Q4. Describe the multi-agent architecture (~130 words)
"A router kicks off after each weekly forecast run. A triage step flags exceptions with rules. A diagnosis agent investigates in a fixed order: data, then features, then the model, then outside signals like promotions. A recommendation agent proposes a retrain or an override. It's built on LangGraph with memory, tools called through MCP, and a retrieval layer of past incidents and overrides. Guardrails sit in the tool definitions, not just the prompts. Autonomy is tiered: low-risk, reversible actions can run on their own; anything touching inventory needs planner approval; uncertain cases are only surfaced. An independent judge model checks grounding asynchronously. When the tiers went in, the share of actions planners kept went from 30% to 80%."
- Be ready for: "Why ReAct?" (auditability; you considered plan-and-execute, ReWOO, Reflexion). "Why not full autonomy?" (accuracy of an action isn't the same as acceptability).

### Q5. How hands-on are you in the technical build? (~110 words)
"Hands-on up to the prototype, then I lead the build. For the agent, I prototyped it myself in Codex and ran it in shadow mode. It got over 70% acceptance, which is what won the engineering investment. I write SQL to understand client data, and I use Claude Code daily; my prototypes are on GitHub. In production, I own the design decisions, launch gates and evaluation; engineering builds the pipelines, orchestration, tools and deployment. I learned where the line is: on the data platform I was writing queries myself, my engineering lead told me it was slowing the team, and I stepped back to own data contracts and quality rules. The first version shipped in six weeks."

### Q6. How do you engage with customers? (~120 words)
"At every level. With executives, I led monthly sessions with the client's chief supply chain officer and CTO, alongside our CEO and president, on results, issues and next initiatives. With users, I ran bi-weekly results reviews, interviewed planners and watched them work, which is how I found the four-hours-a-day problem the agent solved. I ran demos and scoped proofs of concept with sales. When we launched, I trained about 15 people across planning, data science and engineering, and handed the model over to the client's own scientist. I also gave early clients free hands-on support on purpose, to learn what to productize, and support per client fell to about 30% of where it started."

### Q7. What commercial or business outcomes have you driven? (~130 words)
"At Keystone, I led the move from consulting to product. One flagship engagement brought in $2M a year but needed about seven people on site, so it lost money. With the CEO, sales and finance, I packaged the platform into modules: forecasting at about $1.5M a year, with agents about $500K on top. We reached $7.5M in ARR, every client renewed, and two upgraded to agents. Deployment time went from six months to four. For clients, the platform delivered about $25M in annual savings. At Amazon, a credit product I launched reached 50,000 businesses and $71M in incremental revenue, and the fraud strategy I designed prevented about $18M in losses."

### Q8. Have you modernized a legacy or monolithic system with AI?
Use the section 5 spoken answer.

### Q9. Why this role? (~90 words)
"Two reasons. First, it's the work I did at Keystone, which was entering an enterprise, learning the workflow, shipping AI and tying it to dollars, but across many companies and industries instead of one. Second, CD&R's model of putting operators next to management fits how I like to work: close to the executives who own the P&L and the people on the ground who do the work. And it's measured on business results, which is how I've always measured my products."

### Q10. If asked: "Are you still at Keystone?" / "Why are you looking?"
"My role was part of a restructuring at Keystone.ai earlier this year. I've used the time to build hands-on with agents and evaluation, and to be selective about my next role." Then move back to what you built.

### Logistics (have ready)
Seattle; green card, no sponsorship; two weeks' notice; comfortable with 20–25% travel; comp: the $550K–$600K all-cash range works (already agreed on the Dec 9 call, don't reopen it); other processes in early stages; resume and portfolio link sent.

---

## 7. Questions to ask (pick two)
1. "How is the scorecard weighted between technical depth and commercial impact?"
2. "For the first portfolio companies, is the work mostly finding and prioritizing initiatives, or building and shipping them with the portco's team?"
3. "How does Alan's team measure success in the first 90 days of an engagement?"
4. "Which portfolio companies are likely first, and what AI work is already under way there?"

Avoid "What's the ideal candidate?" (used in three past interviews).

---

## 8. Last-hour checklist
- [ ] Recruiter's name: "Sarah" or "Emma"? Check the email thread.
- [ ] Read the numbers card out loud once.
- [ ] Say the Q1 answer out loud with a timer: under 75 seconds.
- [ ] Confirm the K2 "agent on top of the existing planning process" framing is accurate before using it.
- [ ] Decide whether HAT-AI / REI-Agent come up at all.
- [ ] Don't name clients. Don't say "currently."
