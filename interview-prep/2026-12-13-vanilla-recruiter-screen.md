# Vanilla: Recruiter Screen Prep (Senior/Lead PM, VAI)

Prepared: 2026-12-13, **v2** (adds a document extraction primer and an abstraction question for Candice) · was **v1** (Claude draft). Every answer still needs your wording, per the interview-answer style guide.
Call: 20-min intro with **Candice** (recruiter). Date: [CONFIRM once booked]
JD: `interview-prep/2026-12-13-vanilla-senior-pm-jd.md` (posted 2026-12-11, $170–180K base + bonus + equity, remote, WA eligible)
Sources: experience-library.md, career-plan.md, qa-master.md, interview-history.md, interview-answer-style-guide.md, Vanilla's careers page, product page and Sep 10, 2026 announcement (fetched 2026-12-13). Vanilla has no file in `insider-data/company-intel/`, so everything about the company comes from its own marketing pages. [VERIFY on the call]

---

## Decisions for you before v2
The style guide asks for these before a final draft. v1 uses the default shown in brackets.
1. **Strategy for the call.** [Default: you're interested in the problem; find out whether a Lead level exists with a different band before spending more time.] Or do you want to pursue the Senior role as posted?
2. **Comp line if pressed.** [Default: "base in the mid-$200s plus meaningful equity, depending on level."] That's just above your $250K startup minimum. Do you want to say it, or only ask?
3. **Personal connection to estate planning or wealth.** Any real one (family, your own planning, an advisor you know)? The "Why Vanilla" answer is stronger with one. Leave it out if there isn't one.
4. **End-to-end project.** [Default: the forecasting agent, K2.] The alternative is the data catalog and confidence-tiered metadata (K6/K7), which is closer to Vanilla's document abstraction but less complete as a story.

---

## TONIGHT'S PAGE

### Numbers card (canonical only)
| Claim | Number | Say it as |
|---|---|---|
| Keystone ARR | $7.5M | "reached $7.5 million in ARR" |
| Keystone clients | 5 Fortune 500 enterprises | |
| Forecasting agent: planner time | 4 hrs/day → 4 hrs/week | |
| Agent: recommendation acceptance at launch | 70% | never ">80%" |
| Agent: action acceptance after tiered autonomy | 30% → 80% | name the metric if you use it |
| Early pilot reversals | 60% of mid-confidence actions reversed | |
| Overstock | $5M → $2M | |
| Platform vs. incumbent | ~20% more accurate | "about 20% more accurate than the client's old tool" |
| Quality slip | adoption 70% → 50% → 70% | |
| Metadata trust tiers (K7) | >0.85 auto-publish, 0.70–0.84 human review, <0.70 blocked; approval 50% → 80% | "AI-generated field descriptions," not recommendations |
| Amazon financing | 50K+ customers, $71M incremental revenue | |
| SMB credit | approval rates 4% → 15% | |
| HAT-AI | 30 PMs, 120 hrs/week saved | |
| Job-search build | 100% recall on 3 benchmark sets (41/41, 35/35, 10/10) | |

### Vanilla in 30 seconds
- **What:** "the first AI-powered estate advisory platform." Advisors use it to read clients' estate documents, model strategies (GRATs, SLATs, ILITs, CRUTs), and show clients a visual plan. Also Estate Health Check, Document Builder, a 100+ attorney network, and an in-house trust and estate team (Concierge, Abstraction Services).
- **Customers:** advisors at RIAs, wealth firms, family offices, trust companies and banks. Mariner, Vanguard, Avantax and Balentine appear on its site. It claims 4,000+ advisors.
- **Money and people:** Series B $30M (2022, Insight Partners, Vanguard participating); Series B-1 $35M (Oct 2024). CEO Gene Farrell; co-founder Steve Lockshin. Bellevue, WA dateline; team distributed across the US.
- **The bet (Sep 10, 2026):** VAI moves from a copilot (launched Jan 2025) to **specialized agents across the platform.** Agents read documents to onboard clients, build the client profile with the advisor, catch discrepancies and flag planning opportunities "for advisor approval." Core planning calculations stay deterministic; VAI runs on top of an extraction engine that has read 60,000+ estate documents. Client identifying data is de-identified before it reaches an LLM. GA was promised "later this year," and a Hazel (Altruist) module is planned for early 2027.
- **Their words to reuse:** "how the system handles uncertainty," "an industry where accuracy truly matters," and an AI "that waits for a question is of little use."
- **Vision:** "help everyone create a meaningful legacy." [VERIFY: this is a page title on justvanilla.com]

### The six answers

#### 1. Tell me about yourself (~165 words, ~75 seconds)
Addressing-weaknesses order: present → selective past → the gap handled → future. The domain gap is handled by naming the shared problem (experts trusting AI where mistakes cost money), not by apologizing for it.

"I'm a product manager with 11+ years building AI and ML products for professional users, where a wrong answer costs real money.

Most recently at Keystone.ai, I led an agentic AI platform and the company's move from consulting to product. It reached $7.5 million in ARR with five Fortune 500 clients. I also built a multi-agent system that investigates forecast exceptions and recommends actions for planners to approve. It cut their manual review from four hours a day to four hours a week.

Before that, I spent eight years at Amazon. The most relevant work was in B2B payments: I launched an ML-based financing product and scaled it to 50,000 customers and $71 million in incremental revenue, in a lending business where risk models had to meet regulatory requirements.

In both, the hard part was the same: getting experts to trust AI. That meant evals before launch, confidence thresholds, and keeping consequential decisions with the human.

That's what VAI is doing for advisors, which is why your message caught my attention."

#### 2. Why are you interested in this role? (~120 words, ~50 seconds)
Two points: the problem and mission, then the design match. Keep "what I want in a role" for Q3 so the answers don't repeat.

"Two reasons. First, the problem. Estate planning is high-stakes and document-heavy, and most advisors only have time to do it well for their largest clients. Agents that cover the whole client book fit your vision of helping everyone create a meaningful legacy. [Optional personal line, only if real: see Decision 3.]

Second, the way you're building it. Your September announcement said the planning calculations stay deterministic, the agents run on top, and the advisor approves. That's how I built the forecasting agent at Keystone: rules where the logic is repeatable, an agent for the investigation, and human approval for anything consequential. I'd be starting with a design I believe in, not arguing for one."

#### 3. What are you looking for? (~110 words, ~45 seconds)
Lead with where you're going, and tie it to the JD's responsibilities.

"Three things. First, an AI product where trust is the core problem, not a feature on the side. That's where my experience counts most: evals, confidence thresholds and human-in-the-loop design.

Second, real ownership: doing discovery with users myself, writing the specs, defining the launch bar, and watching the metrics after we ship. I'm hands-on. I prototyped our forecasting agent myself before asking for engineering time.

Third, scope to grow. I've set product direction with a CEO before, and I'd like a role that can grow into leading the AI product area as the agent roadmap expands.

Logistically, I'm in Seattle, so remote or Bellevue-hybrid both work."

The third point sets up the level question honestly. Don't open with comp here.

#### 4. What do you understand about this role? (~130 words, ~55 seconds, then ask)
Play it back in their words, then check.

"Here's how I read it. VAI is the intelligence layer across the platform: document abstraction, the client profile, health checks and the AI inputs into planning. In September you moved from a copilot that answers questions to agents that work across the advisor's whole book. This role owns VAI end to end, with product leadership setting direction.

I see three hard problems. First, accuracy on messy legal documents, where one wrong trustee or beneficiary matters. Second, how the system handles uncertainty: when it fills a field, when it asks the advisor, and when it routes to your trust and estate team. Third, getting advisors to trust it, since they're accountable for the advice.

Is that right? And what matters most in the first six months?"

**Listen for:** who the role reports to, whether GA has shipped, how many PMs there are, and whether "Lead" means a different level.

#### 5. What would you do in this role? (~150 words, ~65 seconds)
First 30 / 60 / 90 days in the JD's words. Count scored a generic plan 4.5/10, so replace the brackets with whatever Candice says in Q4.

"First month, learn. Sit with eight to ten advisors and your in-house abstraction team, and watch how they review what VAI extracts. Look at where advisors correct it, and at the current eval set and metrics.

By 60 days, define how VAI handles uncertainty. Set confidence thresholds by field and by risk: a beneficiary designation needs a higher bar than a document date. For each, decide whether VAI fills it, flags it for review, or routes it to a person. Then build the eval set and a dashboard on correction rate and time to a finished plan.

By 90 days, ship one improvement to the abstraction workflow that measurably cuts corrections, plus a launch bar every new agent has to clear. [Tie to the priority Candice named.]

At Keystone I started the same way. Planner interviews showed explainability was the adoption blocker, and fixing it took adoption from 50% to 60%."

#### 6. An end-to-end AI project (~210 words, ~90 seconds)
Forecasting agent (K2, K3, K4). Order: situation → stakes → decisions → the hard part → results. The bracketed sentence is the first cut if you run long.

"At Keystone, our forecasting platform was about 20% more accurate than the client's old tool. But demand planners still spent four hours a day reviewing thousands of forecasts and investigating exceptions. If they didn't trust it, we'd lose our flagship reference client.

I made three decisions. First, where to use AI. Exception detection followed repeatable rules, so I kept it rules-based. Diagnosing why a forecast was off meant forming hypotheses across several datasets, so that's where I used an agent. Second, the human stays in control: the agent recommends, the planner approves, and it never changes a forecast on its own. Third, evals before launch: historical cases with expected diagnoses, automated checks, LLM-as-judge for grounding, and expert review. [We ran it in shadow mode and required about 70% acceptance before production.]

The hard part was trust. In an early pilot we let it act on mid-confidence actions, and planners reversed 60% because it couldn't show its evidence. I moved to three tiers: act alone only on low-risk, reversible cases; recommend with evidence; or just flag.

Planner time went from four hours a day to four hours a week, 70% of recommendations were accepted at launch, and overstock fell from $5 million to $2 million."

**Bridge to Vanilla, if they ask "how does that apply here?":** "An estate abstraction has the same structure: extraction where the data is clean, judgment where it isn't, and the advisor approving anything that changes the plan."

**Likely follow-ups:**
- *"How did you know it was good enough?"* → K4: reference cases with an expert baseline including unsafe actions; launch bar >70% acceptance, expert quality >8/10, no direct forecast changes.
- *"What went wrong after launch?"* → K5: adoption at one retailer fell 70% → 50% because it had moved a warehouse and the agent lacked location data; added the data and an "act only with sufficient information" guardrail; back to 70%. (Your best-scoring answer, 8/10.)
- *"How do you handle confidence?"* → K7: AI-generated field descriptions above 0.85 auto-published with a label, 0.70–0.84 went to human review with an SLA, below 0.70 were blocked; approval went 50% → 80%. This is the closest thing you've built to Vanilla's abstraction problem.

### Comp and level (expect it in a 20-min screen)
1. **Ask first:** "The posting lists $170–180K for Senior. Candice, you mentioned Senior or Lead. Is there a Lead level with a different range, and what does the full package look like, including equity?"
2. **If pressed for your number:** [Decision 2] "For a lead-level AI role I'd be looking for base in the mid-$200s plus meaningful equity. I'd evaluate the equity on ownership percentage and the last valuation."
3. **If the answer is $170–180K with no Lead band:** don't commit on the call. "Thanks, that's helpful. Let me think about it and come back to you." Then decide offline against your $250K startup minimum.
4. **Don't share current pay.** Use the Washington script in qa-master.md.

### Other questions you'll likely get (short scripts in qa-master.md)
- **"Why are you looking?"** Use the short version from the Stripe prep: two things you've done best, strategy that changes how organizations work and building at scale. Change the last line to "VAI is where I can do both."
- **"When did you leave Keystone?"** "I wrapped up at Keystone.ai in March." Then stop. If asked directly, use the restructuring script.
- **"Experience in a fast startup?"** K16, the event-stream demo shipped in 2–3 weeks. (Count scored the generic answer 4.5/10.)
- **"Do you know wealth management?"** See Weakness 2 below.

### Questions to ask Candice (pick 3)
1. "Who does this role report to, and how many PMs are on the team?"
2. "Did the agents from the September announcement reach general availability? How are advisors using them so far?"
3. "What has to be true in 12 months for this hire to have been the right call?"
4. "How much of abstraction is automatic today, and how much goes through your in-house team?" That ratio is likely the metric this role is measured on.
5. "What's the interview loop and timeline?"
6. Close with: "Is there anything about my background you'd like me to clarify?"

---

## Document extraction primer
Background for W3 and for answers 4 and 5. A recruiter won't go deep on this; the hiring manager might.

### What it is
A document extraction product reads unstructured documents (PDFs, scans, contracts) and turns them into structured data a system can use. Vanilla calls this **"abstraction."** An advisor uploads a client's 60-page trust, and VAI fills in who the trustees and beneficiaries are, what goes to whom, under what conditions, and which tax provisions apply. That structured record feeds the family tree, the estate flowchart, the tax projections and the Health Check.

### How it works (typical pipeline)
This is the standard design for this kind of product. Vanilla hasn't published its own architecture beyond "deterministic calculations on top of an extraction engine."
1. **Ingest:** upload the PDF or scan and run OCR. Old wills are often bad scans with handwritten amendments.
2. **Classify:** identify the document type (revocable trust, will, pour-over will, power of attorney, ILIT, amendment). Each type has different fields.
3. **Split into sections:** find the articles and clauses (e.g., Article IV: Distribution on Death).
4. **Extract:** fill a schema of fields (grantor, trustees, successor trustees, beneficiaries and shares, conditions such as "at age 30," governing state, date signed). Usually an LLM with a schema, sometimes alongside rules or a fine-tuned model.
5. **Normalize and link:** resolve that "my daughter," "Jane," and "Jane M. Smith" are one person, and connect people across documents.
6. **Reconcile:** catch conflicts, such as a 2019 amendment overriding a 2015 trust, or a will naming a different executor than the trust. Vanilla's agents "catch discrepancies," which is this step.
7. **Score confidence:** attach a confidence score to each field and the source text it came from (page and clause).
8. **Human review:** low-confidence or high-risk fields go to a person: the advisor, or Vanilla's in-house Abstraction Services team.
9. **Use downstream:** approved data drives the deterministic calculations and the visuals.

### The product problems a PM owns
- **Which errors matter.** A wrong document date is minor. A wrong beneficiary or a missed "per stirpes" clause means a wrong plan, possibly shown to a client. Confidence thresholds have to vary by field.
- **Handling uncertainty.** For each field, decide: fill automatically, fill and flag, ask the advisor, or send to a human expert. The JD names this: "how the system handles uncertainty."
- **Showing evidence.** Advisors need to click a field and see the exact clause it came from. Without that, they re-read the whole document and the time saving disappears.
- **The long tail.** Thousands of attorney templates, 50 states with different laws, unusual old documents. Results that look good on common documents fail on unusual ones.
- **Throughput against cost.** Human abstraction is accurate but slow and expensive. The goal is usually to move more documents from human review to automatic without accuracy falling.
- **Privacy.** Estate documents are full of personal and financial data. Vanilla de-identifies data before it reaches the LLM, so that's a hard design constraint.

### Metrics
- **Field-level precision and recall**, weighted by how critical the field is, not one overall accuracy number
- **Straight-through rate:** share of documents or fields needing no human edit
- **Correction rate:** how often advisors change a field, and which fields
- **Time to a finished plan:** upload to an approved estate summary, which is what the advisor actually feels
- **Calibration:** does 90% confidence mean right about 90% of the time?
- **Cost per document:** model cost plus human review time
- **Evals:** an expert-labeled document set, re-run every time the prompt or model changes

### How your experience maps
| Extraction problem | What you've done |
|---|---|
| Confidence tiers and routing | **K7:** AI-generated field descriptions above 0.85 auto-published, 0.70–0.84 went to human review, below 0.70 were blocked; thresholds recalibrated from edit rates (approval 50% → 80%). Almost the same design. |
| Labeled eval sets and a launch bar | **K4:** reference cases with an expert baseline, LLM-as-judge for grounding, expert rubric scoring |
| Evidence and grounding | **K6/K8:** grounding, citations, retrieval precision 0.58 → 0.81 |
| Catching failures after launch | **K5:** confident answers on a case the agent lacked data for; added an "act only with sufficient information" guardrail |
| Sensitive data | **K6:** PII and sensitivity tiers in the data catalog |
| Expert users who must trust the output | Demand planners at Keystone, credit decisions at Amazon |

**What you haven't done:** extraction from long, unstructured legal documents (OCR, document classification, clause-level extraction, reconciling multiple documents).
**How to say it:** "I haven't built extraction on legal documents, but I've built the parts around it that decide whether it's trusted: confidence tiers, evals, evidence and human review."

### Terms to know before the hiring-manager round
- **Per stirpes:** if a beneficiary dies first, their share passes down to their children.
- **Successor trustee:** the person who takes over managing the trust when the first trustee dies or can't serve.
- **Pour-over will:** a will that moves any assets left outside the trust into the trust at death.
- **GRAT annuity term:** the number of years the grantor receives annuity payments back from the trust. The grantor must outlive the term for the strategy to work.
- **Crummey powers:** a beneficiary's temporary right to withdraw gifts made to a trust. This lets the gifts qualify for the annual gift-tax exclusion, which is common in ILITs.
[VERIFY these with a reliable source before using them in an interview.]

---

## Focus points of this role (from the JD)
What the hiring team is screening for, ranked by how often the JD returns to it.

1. **Trust and accuracy under uncertainty.** The summary names "how the system handles uncertainty" and "an industry where accuracy truly matters," and the preferred list adds "trust and accuracy problems — where getting it wrong matters." This is the center of the role. *Your proof:* K3 tiered autonomy, K7 confidence tiers, K5 quality slip, K4 launch bar.
2. **Hands-on AI fluency.** "Prompting, evals, testing models," "tradeoffs (latency, accuracy, model behavior, retrieval constraints)," and using AI in your own workflow, then teaching teammates. *Your proof:* K4 evals, K8 retrieval precision 0.58 → 0.81, K14 model routing (~30% lower cost), the Codex prototype (K11), HAT-AI (30 PMs, 120 hrs/week), the job-search build.
3. **Execution owner, not strategist.** "Partner with product leadership on priorities, then own the execution," "crisp, detailed requirements … edge cases, failure states," "break work down, remove blockers." Expect questions about specs and shipping speed more than vision. *Your proof:* K16 (2–3 week demo), K11 (prototype before asking for engineers).
4. **Discovery with professional users.** "Lead discovery yourself — interviews, workflow mapping." Advisors are expert, accountable users, like your demand planners. *Your proof:* K10 (interviews and observation found three blockers; adoption 50% → 70%).
5. **Data comfort.** SQL and lightweight dashboards. *Your proof:* Amazon dashboards, Keystone adoption metrics, cost per accepted recommendation.
6. **Simplification.** "Identify opportunities for simplification across VAI workflows and contribute to architectural cleanup." *Your proof:* K9 (chained a five-stage pipeline to run automatically), K13 (modular services).
7. **Regulated domain and legal constraints.** "Balancing user needs, model behavior, legal constraints." *Your proof:* Amazon lending (risk models reviewed with Amazon's financial risk teams), the privacy policy for ML across Payments (A10), Keystone PII tiers in the data catalog (K6).

## Your weaknesses for this role, and how to address them
Uses the career plan's addressing-weaknesses approach: name the concern the interviewer will have, then show the proof. In the pitch, handle a gap neutrally and never end on it.

### W1: Overqualified for "Senior" (level and comp mismatch). Biggest risk for this call.
**Their worry:** "She's Principal, wants Head of Product, and the band is $180K. Will she accept, stay, and be happy executing someone else's priorities?"
**How to address:**
- Don't open with your title. The TMAY above says "product manager," not "Principal."
- Show you like hands-on execution (K11 prototype, K16 fast demo), so the worry isn't that you only want strategy.
- Ask about the Lead level early and plainly (Comp and level step 1). That's the point of this call.
- **Be honest with yourself:** if there's no Lead band, the posted package sits below your startup minimum. Vanilla is a Series B, not the Series C–E your plan targets. A good outcome for this call is a clear answer either way.

### W2: No wealth management or estate-planning experience
**Their worry:** "Can she ramp on trusts, GRATs and advisor workflows fast enough?"
**How to address:**
- Use the shared problem: experts accountable for decisions, reviewing AI output where an error costs money. Demand planners at Keystone and credit decisions at Amazon fit that.
- Name your regulated-finance background: Amazon B2B lending and financing, and fraud strategy for Pay by Invoice (A21).
- Show you've ramped on a new domain before: supply chain (2018) and payments and lending (2022), each a new domain where you shipped.
- **Before the call:** learn the basics so you can name them: revocable vs. irrevocable trust, GRAT, SLAT, ILIT, and what "abstraction" means at Vanilla (extracting key terms from estate documents into a structured summary).
- Don't claim domain knowledge you don't have. "I'd ramp on the domain fast" is fine; "I understand estate planning" is not.

### W3: No document-extraction or legal-document product
**Their worry:** VAI's core is reading wills and trusts. Your RAG and grounding work was on operational data and incident history.
**How to address:** say plainly that the documents differ, then point to the same pattern. K7 is the bridge: confidence tiers that auto-publish, send to review, or block; thresholds recalibrated from edit rates; approval 50% → 80%. K6 adds PII and sensitivity tiers, which echoes Vanilla's de-identification. Don't say you've built document extraction. Full mapping and the line to use: see "Document extraction primer" above.

### W4: GenAI depth is ~2 years (career plan Weakness 3)
**For Vanilla this is mostly a strength.** The JD's AI bar (prompting, evals, testing, RAG at a working level) is below what you've shipped. Lead with production evals and monitoring, where many GenAI PMs are weakest.

### W5: Gap since March 2026
Use the qa-master scripts: "I wrapped up at Keystone.ai in March," then what you've built since (job-search system, project-status agent, patent retrieval). The JD's "champion AI internally by using it in your workflow" makes those builds directly relevant. Never say "currently at Keystone."

### W6: Delivery (from interview-history.md)
- Your TMAY averages 5.5–7. Keep it under 170 words and stop. Don't open with "let me make sure I got the question right."
- Leadership and process answers average 4.8 when you describe mechanics. Tell a story instead (K16, K13).
- A 20-minute call has room for about six answers. Use the short versions.
