# Vanilla: Recruiter Screen Prep (Senior/Lead PM, VAI)

Prepared: 2026-12-14, **v4**: your new TMAY, tightened to ~220 words; the planning agent and $100M brought in (both are recorded on side branches, not `main`); FinOps hours saved settled; new sections on uncertainty (AI in general, VAI filling a field, your FinOps Agent), OCR and clause-level reading, and a spoken data catalog and semantic layer story. · was **v3**: adds estate-planning basics, what VAI does, the abstraction workflow, the accuracy/uncertainty/trust problems, extraction vs. your retrieval work, positioning, "Why Vanilla," a 60-day plan built on customer-outcome hypotheses, and your edits to TMAY and "What are you looking for," corrected against the experience library. Also switches the end-to-end project to the FinOps Agent (K35). · was **v2** (document extraction primer) · was **v1** (Claude draft).
Call: 20-min intro with **Candice** (recruiter). Date: [CONFIRM once booked]
JD: `interview-prep/2026-12-13-vanilla-senior-pm-jd.md` (posted 2026-12-11, $170–180K base + bonus + equity, remote, WA eligible)
Sources: experience-library.md (including K35, added 2026-12-13), career-plan.md, qa-master.md, interview-history.md, interview-answer-style-guide.md; Vanilla's careers, product and VAI pages and its Sep 10, 2026 announcement (fetched 2026-12-13/14); WealthManagement.com on the Hazel partnership (Nov 19, 2026). Vanilla has no file in `insider-data/company-intel/`. Everything about Vanilla is from its own marketing pages or press. [VERIFY on the call]

---

## Confirm before the call

### Facts checked against the library (updated v4)
**Where the facts live:** the planning agent and the $100M figure are recorded in `context-library/experience-library.md`, but only on side branches (`claude/adoring-ritchie-6dljbc`, 2026-12-11; `claude/sleepy-hopper-w9motj` and `claude/funny-hopper-2lf9rl`, 2026-12-09). They were never merged into `main`, so `main`'s library doesn't have them. [DECIDE: bring those entries into `main`]
1. **Planning agent: confirmed, but the number is 70%, not 80%.** The library records "turns PRDs into Jira tickets and recommends handoffs to engineers or coding agents; 20-person engineering team; **ticket prep time cut 70%**; **over 80% of handed-off tickets merged without follow-up**" (stated 2026-12-09). Your TMAY says "planning time by 80%," which mixes the two metrics. Use "cut ticket prep time by 70%."
2. **$100M cost savings: confirmed** (settled 2026-12-11): "$100M in cost savings delivered for Keystone's Fortune 500 clients." Don't put it in the same sentence as K1's $25M; they're different measures.
3. **Client names (Hershey's, Corning, Michelin):** you approved naming them **for the CD&R resume and recruiter reply only**. Standing decision 12 (never name clients) still applies everywhere else, including Vanilla. [DECIDE: approve naming them for Vanilla too?] The TMAY below keeps them in brackets.
4. **FinOps Agent hours saved: use ~4,800, not 20K.** See "FinOps hours saved" in Part 2.
5. **"Eight years at Amazon … highly regulated financial domain":** only 2020–2024 was lending. Fixed in the TMAY.
6. **"Amazon's millions of users":** the library says drop "millions." Use 50,000+ businesses.
7. **"GitLab"** appeared in the v3 drafts. Fixed.

### Open decisions (defaults in brackets)
1. **Strategy for the call:** [find out whether a Lead level with a different band exists before spending more time]
2. **Comp line if pressed:** ["base in the mid-$200s plus meaningful equity, depending on level"]
3. **Personal connection to estate planning or wealth:** add one line to "Why Vanilla" only if it's real.
4. **End-to-end project:** [now the **FinOps Agent (K35)**: financial professionals, governed calculations under AI reasoning, consistency evals. The closest match to VAI.] Backup: the forecasting agent (K2).

---

# PART 1: TONIGHT'S PAGE

### Your positioning in one line
**"I build AI that professionals trust with high-stakes numbers: governed calculations underneath, AI reasoning on top, evals for accuracy and consistency, and a human approving anything consequential."**
That's also Vanilla's design: deterministic planning calculations, VAI on top, every recommendation sourced back to the document, and "the advisor is always the decision-maker."

### Numbers card (canonical only)
| Claim | Number | Say it as |
|---|---|---|
| Keystone ARR | $7.5M | "reached $7.5 million in ARR" |
| Keystone client savings (headline) | $100M in cost savings for Fortune 500 clients | settled 2026-12-11; don't pair with K1's $25M |
| Keystone clients | 5 Fortune 500 enterprises | names only if you approve for Vanilla |
| Planning agent (Keystone engineering) | 20-person team; ticket prep time −70%; >80% of handed-off tickets merged without follow-up | not "planning time −80%" |
| FinOps Agent: hours saved | ~4,800 analyst hours in the first 3 months (estimate) | "estimated from the 50% cut in recurring reports"; never 20K |
| **FinOps Agent (K35):** scope | 80 financial analysts, 10 teams, ~3,200 analyst hours/month | "a global manufacturer" |
| FinOps Agent: adoption | 70 of 80 analysts active weekly | |
| FinOps Agent: North Star | 70% of investigations completed without material analyst correction | |
| FinOps Agent: reports | recurring reports cut by 50% | count of reports |
| FinOps Agent: consistency bar | each question run 5×, at least 3 must pass | "pass@k" if they're technical |
| Forecasting agent: planner time | 4 hrs/day → 4 hrs/week | |
| Agent recommendation acceptance at launch | 70% | never ">80%" |
| Action acceptance after tiered autonomy | 30% → 80% | name the metric |
| Metadata confidence tiers (K7) | >0.85 auto-publish, 0.70–0.84 review, <0.70 blocked; approval 50% → 80% | "AI-generated field descriptions" |
| Amazon financing | 50K+ businesses, $71M incremental revenue | not "millions" |
| Pay by Invoice fraud score | adopted by 6 teams | |
| Amazon lending ML platform | 100+ models, deployment −40%, privacy by default | "risk models" is fine |
| HAT-AI | 30 PMs, 120 hrs/week saved | your AI-in-workflow proof |

### Vanilla and VAI in 60 seconds
- **What:** "the first AI-powered estate advisory platform." It helps financial advisors understand a client's existing estate plan, model improvements, and get documents drafted. Customers are RIAs, wealth firms, family offices, trust companies and banks; its site shows Mariner, Vanguard, Avantax and Balentine.
- **Money and people:** Series B $30M (2022, Insight Partners, Vanguard participating); Series B-1 $35M (Oct 2024). CEO Gene Farrell; co-founder Steve Lockshin. Bellevue, WA dateline; team distributed across the US.
- **Vision:** "help everyone create a meaningful legacy."
- **VAI today** (justvanilla.com/vai): "extract data from uploaded documents, generate plan summaries, and answer estate planning questions on demand."
- **VAI coming soon:** "reads every uploaded document and builds the client profile with you": fiduciary roles, succession positions, jurisdiction, execution details. Proactive monitoring is "coming later this year." It flags trust funding gaps, beneficiary designations that don't match current data, state tax law changes, document inconsistencies and life-insurance gaps.
- **How they describe trust:** every recommendation is "quality-checked before it reaches the advisor and sourced back to the original document"; complex cases escalate to the in-house planning team; "the advisor is always the decision-maker"; it "doesn't replace an attorney." Client identifying data is de-identified before reaching an LLM, and client data isn't used for training. **No accuracy numbers are published.** Their accuracy method is "prompt refinement, safeguard tuning, and internal feedback loops."
- **Next:** "Hazel Estate Planning, powered by Vanilla," inside Altruist's Hazel, expected early 2027: VAI Estate Summaries, Estate Health Check, Document Builder, and "VAI Coach" (answers drawn from that client's documents).

---

## The answers

### 1. Tell me about yourself (~220 words spoken, ~95 seconds; ~185 without the planning agent). Your v4 draft, tightened
Your draft was 245 words; the target is ~200. The structure is right and follows the addressing-weaknesses order exactly: present → past → the gap named head-on → future.

"I'm a product manager with 11+ years building ML and AI products for professional users, where outputs have to be accurate and trusted even when the data is uncertain.

Most recently at Keystone.ai, a fast-paced AI startup, I built agentic products for supply chain and finance teams at Fortune 500 clients [like Hershey's, Corning and Michelin: only if you approve naming them], delivering $100 million in cost savings. I also used AI to change how we worked. I built a planning agent that turned PRDs into Jira tickets for our 20-person engineering team and handed work to engineers or coding agents. It cut ticket prep time by 70%.

Before that, I spent eight years at Amazon, the last four in its regulated lending business. I launched an ML-based financing product that grew to 50,000 businesses, led the fraud strategy for Amazon Business payments, and built an ML platform that made governance and privacy compliance the default for 100+ lending models.

Estate planning would be a new domain for me, but I've ramped quickly into several high-stakes ones: marketplaces, lending, forecasting and corporate finance. The constant is AI that professionals trust: governed calculations underneath, AI reasoning on top, evals for accuracy and consistency, and humans approving consequential decisions. That's how you're building VAI, with every recommendation sourced to the document and the advisor making the call. That's why I'm excited about this role."

**What changed from your draft, and why:**
- "FinOps planning" → "finance teams." The FinOps Agent does financial investigation, not planning.
- "planning time by 80%" → "ticket prep time by 70%." The 80% is a different metric: handed-off tickets merged without follow-up.
- "eight years … in highly regulated financial domain" → "the last four in its regulated lending business." 2016–2020 was Pricing and Supply Chain.
- "100+ financial models" → "100+ lending models." The platform was built for Amazon lending (A8).
- "ramped up to … highly regulated domains like marketplace … forecasting" → "high-stakes ones." Marketplaces and forecasting aren't regulated, and an interviewer could catch that.
- "I may not have direct estate planning experience. But…" → "Estate planning would be a new domain for me, but…" Same honesty, stated neutrally, per your style guide.
- "excited" appeared twice; it's now once. The four "I have built…" clauses are merged into your positioning line.
- **First cut if you run long:** the planning agent sentences. It's an internal-workflow example, and "What are you looking for" covers AI-in-your-workflow with HAT-AI.

### 2. Why Vanilla? (~120 words, ~50 seconds)
OS "Why here" framework: mission, then a specific fact about how they build.

"Two things. First, the mission: helping everyone create a meaningful legacy. Good estate planning mostly reaches the wealthiest clients today because it's slow and expert-heavy. AI is what can take it across an advisor's whole client book, and Vanilla already has the advisor base to do that, with firms like Mariner and Vanguard. [Personal line, only if real: Decision 3.]

Second, how you're building it. The planning calculations stay deterministic, VAI reads the documents and flags issues, every recommendation links back to the source, and the advisor decides. That's the design I used at Keystone for finance teams, and I believe it's the right way to build AI in a regulated domain. I'd be joining a team that already thinks about trust the way I do."

### 3. Why are you interested in this role? (~115 words, ~50 seconds)
About the work itself, not the company.

"Because the core problem in this role is the one I've spent the last few years on. Your JD puts it directly: define how advisors interact with AI and how the system handles uncertainty.

At Keystone I had to decide when an AI should act, when it should recommend and wait for approval, and when it should only flag something. And I measured trust through adoption and corrections, not just model accuracy.

The timing matters too. VAI is moving from answering questions to agents that build the client profile and monitor plans proactively. That's when those decisions get made, and I'd like to own them hands-on: discovery with advisors, specs, evals, and the metrics after launch."

### 4. What are you looking for? (~130 words, ~55 seconds)
Your structure, corrected: GitLab and the unverified Jira example are out, and scale uses the canonical numbers.

"Two things. First, to keep leading AI products where accuracy and trust are the product, at real scale. I've improved accuracy with semantic layers, data catalogs, retrieval and evals. I've built trust with confidence thresholds, human-in-the-loop design, and evals that check both whether an answer is right and whether it stays right when you ask again. And I've built at scale: enterprise deployments at Keystone, and a financing product used by 50,000 businesses at Amazon.

Second, to own workflows end to end and keep reshaping them with AI, including my own. At Keystone I launched an AI assistant that took over roadmap reporting and newsletters for 30 PMs and saved 120 hours a week.

VAI brings both together, for advisors. And I'm in Seattle, so remote or Bellevue both work."

If the Jira agent is confirmed and is the stronger example, swap it in for HAT-AI.

### 5. What do you understand about this role? (~130 words, then ask)
"Here's how I read it. VAI is the intelligence layer across the platform. Today it extracts data from documents, writes plan summaries and answers questions. Next it builds the client profile with the advisor and monitors plans proactively, flagging things like funding gaps or beneficiary designations that no longer match.

This role owns VAI end to end, with product leadership setting direction. I see three hard problems. First, accuracy on messy legal documents, where one wrong trustee or beneficiary changes the plan. Second, uncertainty: when VAI fills a field, when it asks the advisor, and when it goes to your in-house team. Third, trust, because advisors are accountable for the advice.

Is that right? And what matters most in the first six months?"

**Listen for:** who the role reports to, whether the agents reached GA, how many PMs there are, and whether "Lead" is a different level. Then use her answer in Q6.

### 6. What would you do in this role? (~175 words, ~75 seconds)
The 60 days are built around one customer outcome, tested with hypotheses. Count scored a generic plan 4.5/10, so tie it to what Candice says in Q5.

"In the first 30 days, I'd learn. I'd sit with advisors and your in-house trust and estate team, watch how they check VAI's work, and study where they correct it.

By 60 days, I'd own one customer outcome. For example: the share of uploaded documents that become an advisor-approved client profile without corrections, and how long that takes. I'd go in with hypotheses to test. One: corrections cluster on a few high-stakes fields, like fiduciary roles and beneficiary shares, so field-specific confidence thresholds would cut corrections without slowing everything down. Two: advisors re-read documents when they can't see exactly where an answer came from, so field-level source links would cut review time. Three: errors hide in amendments and conflicting documents, so a conflicts view may matter more than extracting more fields.

By 90 days, I'd ship the first of those, with a launch bar every new agent has to meet.

That's how I worked at Keystone: interviews and correction data first, then the fix. That approach took adoption from 50% to 60%."

**More hypotheses, if the conversation goes deeper** (outcome → hypothesis → quick test):
| Customer outcome | Hypothesis | How to test it quickly |
|---|---|---|
| Profile approved without correction | Corrections concentrate in 5–10 high-risk fields | Pull the advisor-edit log; rank fields by correction rate × consequence |
| Time to a first client meeting | Advisors need a usable draft fast more than a complete one | Offer a partial profile with "VAI is unsure about these 4 items" vs. waiting for a full one; compare time to meeting and edit rate |
| Advisor trust | A visible "what VAI is unsure about" list builds more trust than a polished summary | A/B the summary format with a few advisor firms; measure acceptance and re-reads of source documents |
| Abstraction cost | More documents can go straight through without human abstraction if routing is by field risk, not document type | Replay past documents through field-level routing; compare to the in-house team's final answers |
| Plan health across the whole book | Proactive flags only get acted on if each one names the action and the source | Track flag → action rate by flag type; cut low-action flags |
Vanilla says recommendations are already "sourced back to the original document." If links are already field-level, swap hypothesis two for the "unsure list" one.

### 7. An end-to-end AI project (~215 words, ~90 seconds). Now the FinOps Agent (K35)
Order: situation → stakes → decisions → the hard part → results. The bracketed sentence is the first cut.

"At Keystone, a global manufacturer had 80 financial analysts across 10 teams spending about 3,200 hours a month consolidating costs. Each team pulled its own data and computed metrics in Excel and SQL. The numbers didn't match, and leadership decisions slowed down. I owned the product end to end, from discovery and workflow redesign to the prototype.

I made three decisions. First, separate calculation from AI reasoning. Financial metrics lived in a governed semantic layer. The agent chose which metrics to use but never wrote its own SQL or defined a calculation, and the math ran in a sandbox. Second, separate planning from execution. A planner agent wrote the investigation plan, and an executor with restricted permissions carried it out. Third, evals as a release gate: a golden set of real finance questions with known answers, checked within a numeric tolerance. [Every question ran five times and at least three had to pass, because one right answer can be luck.]

The hard part was completeness. A cost question about 'North America distribution centers' is wrong if you miss even one cost center, so we resolved those terms through a graph of the cost hierarchy, not similarity search.

Result: 70 of the 80 analysts used it weekly, 70% of investigations finished without material correction, and recurring reports fell by half."

**Bridge to Vanilla, if asked:** "VAI has the same shape: deterministic planning calculations, AI deciding what to read and flag, and evals for accuracy and consistency. An estate profile is wrong if one beneficiary is missing, just as a cost report is wrong if one cost center is."

**Likely follow-ups (from K35):**
- *"Why multi-agent?"* Planning needed deep reasoning and execution was mostly mechanical. Splitting them put the expensive reasoning only where it mattered and limited write permissions to the executor. The trade-off was more orchestration.
- *"How do you know it's right?"* Tiered evaluators, cheap and certain first: literal match, numeric tolerance, an LLM normalizer for units, then LLM-as-judge. Consistency through pass@k. The golden set is versioned, so a regression can be told apart from a changed answer.
- *"What about hallucinations?"* Financial values must come from tools, definitions come from the semantic layer, math runs in a sandbox, permissions are by role, and traces catch the rest.
- *"How did you find failures?"* OpenTelemetry and Langfuse traces show whether a wrong answer came from planning, retrieval, a tool or the write-up.
- *"How much time did it save?"* "About 4,800 analyst hours in the first three months, estimated from the 50% cut in recurring reports." Say "estimated." Never 20K (see Part 2).
- **Don't use externally:** the client's name (unless you approve it for Vanilla) or model version numbers. "Claude Opus and Sonnet" is enough.
**Backup project:** the forecasting agent (K2, K3, K4). The v2 script is in the git history (`git show f135964:interview-prep/2026-12-13-vanilla-recruiter-screen.md`).

### Comp and level (expect it in a 20-min screen)
1. **Ask first:** "The posting lists $170–180K for Senior. Candice, you mentioned Senior or Lead. Is there a Lead level with a different range, and what does the full package look like, including equity?"
2. **If pressed for your number:** [Decision 2] "For a lead-level AI role I'd be looking for base in the mid-$200s plus meaningful equity. I'd evaluate the equity on ownership percentage and the last valuation."
3. **If it's $170–180K with no Lead band:** don't commit on the call. "Thanks, that's helpful. Let me think about it and come back to you." Then decide offline against your $250K startup minimum.
4. **Don't share current pay.** Use the Washington script in qa-master.md.

### Other likely questions (short scripts in qa-master.md)
- **"Why are you looking?"** Stripe-prep short version, ending "VAI is where I can do both."
- **"When did you leave Keystone?"** "I wrapped up at Keystone.ai in March." Then stop. If asked directly, use the restructuring script.
- **"Experience in a fast startup?"** K16 (event-stream demo shipped in 2–3 weeks).
- **"Do you know estate planning?"** "Not as a practitioner. I know how the core pieces fit (trusts, the estate tax exemption, the main strategies), and I've ramped on new domains before: supply chain in 2018, lending in 2020." Don't overclaim.

### Questions to ask Candice (pick 3)
1. "Who does this role report to, and how many PMs are on the team?"
2. "Did the agents from the September announcement reach general availability? How are advisors using them?"
3. "How much of abstraction is automatic today, and how much goes through your in-house team?"
4. "What has to be true in 12 months for this hire to have been the right call?"
5. "What's the interview loop and timeline?"
6. Close with: "Is there anything about my background you'd like me to clarify?"

---

# PART 2: UNDERSTAND THE ROLE

## Estate planning basics you should be comfortable with
Enough to follow a hiring manager's examples. Not enough to give advice, and you shouldn't try. Figures marked [VERIFY] change with law and inflation.

### The goal
Decide who gets what, when, and how, and who's in charge if you die or can't act. Then do it with the least tax, cost, delay and family conflict.

### The core documents (what VAI reads)
| Document | What it does | Fields that matter for extraction |
|---|---|---|
| **Will** | Says who gets assets that pass through probate; names an executor and guardians for minor children | executor and alternates, beneficiaries, specific gifts, guardians, residuary clause, governing state, signing date |
| **Pour-over will** | Sends anything left outside the trust into the trust at death | which trust receives assets |
| **Revocable living trust** | Holds assets during life, which avoids probate; the grantor can change it anytime | grantor, trustee, successor trustees, beneficiaries and shares, distribution conditions ("at age 30"), per stirpes or per capita |
| **Irrevocable trust** | Can't easily be changed; assets usually leave the taxable estate | trust type, trustee, beneficiaries, tax provisions, Crummey powers |
| **Amendments and restatements** | Change an existing trust or will | which provisions they override: the reconciliation problem |
| **Power of attorney** | Someone acts for you financially if you can't | agent and alternates, when it takes effect |
| **Healthcare directive** | Medical decisions and a healthcare proxy | agent |
| **Beneficiary designations** | Retirement accounts and life insurance pass by these forms, **not** by the will | often conflict with the will; VAI flags mismatches |

### Roles
**Grantor** (also called settlor or trustor) creates the trust. **Trustee** manages it; a **successor trustee** takes over when the trustee dies or can't serve. **Beneficiaries** receive. The **executor** carries out the will. **Fiduciary** is the general term for anyone legally bound to act in the beneficiaries' interest. VAI's "fiduciary roles, succession positions" are exactly these fields.

### Key concepts
- **Probate:** the court process for a will. It's public, slow and costly, which is why revocable trusts are popular.
- **Funding a trust:** a trust only controls assets retitled into it. An unfunded trust is a common failure, and VAI flags "trust funding gaps."
- **Federal estate tax:** 40% on estates above the exemption. The exemption is **$15M per person from 2026** under the 2025 tax law, indexed for inflation. [VERIFY] Most clients owe no federal estate tax, so planning is often about control, probate and state tax.
- **Portability (DSUE):** a surviving spouse can use the deceased spouse's unused exemption if an election is filed.
- **Annual gift exclusion:** about **$19,000** per recipient per year, tax-free. [VERIFY the 2026 figure]
- **GST tax:** a separate tax on gifts that skip a generation (e.g., to grandchildren), with its own exemption.
- **Step-up in basis:** inherited assets get a new cost basis at death, which wipes out capital gains. This is a reason not to give away highly appreciated assets during life.
- **State taxes:** Vanilla models estate tax in 12 states plus D.C. and inheritance tax in 5 states.
- **Per stirpes vs. per capita:** if a child dies first, per stirpes passes that child's share to their children. Per capita divides among the survivors. One word changes who inherits.

### The strategies Vanilla models ("Scenarios")
Advisors toggle between scenarios to show a client, for example, "SLAT + GRAT projects $4.9M in estate tax savings" (a sample graphic on Vanilla's product page).
| Strategy | In plain words | Why advisors use it |
|---|---|---|
| **GRAT** (Grantor Retained Annuity Trust) | Put assets in; get fixed annuity payments back for a set term; growth above an IRS interest rate passes to heirs with little or no gift tax | Pass on fast-growing assets (e.g., startup stock). The grantor must outlive the term |
| **SLAT** (Spousal Lifetime Access Trust) | An irrevocable gift to a trust for your spouse | Uses your exemption and moves growth out of the estate, while the household keeps indirect access through the spouse. Risk: divorce or the spouse's death |
| **ILIT** (Irrevocable Life Insurance Trust) | The trust owns your life insurance | The payout isn't taxed in your estate and provides cash to pay estate tax. Uses Crummey powers |
| **IDGT** (Intentionally Defective Grantor Trust) | Out of your estate for estate tax, but you still pay its income tax | Paying the trust's tax is effectively an extra tax-free gift. Often you sell assets to it |
| **CRUT** (Charitable Remainder Unitrust) | You (or family) get a % of the trust's value each year; the charity gets what's left | Income tax deduction; sell appreciated assets inside without immediate capital gains |
| **CLAT** (Charitable Lead Annuity Trust) | The charity gets payments first; family gets what's left | Pass assets to heirs at a reduced gift-tax value |
Vanilla also models gifting, business sales, liquidity events and relocation.

### Other Vanilla terms
- **Estate Health Check:** a branded, "mobile-first questionnaire clients can complete in minutes." Advisors use it to "start the conversation." It's a lead-in and discovery tool, not an AI audit. Vanilla doesn't publish what it outputs.
- **Abstraction Services:** an in-house trust and estate team (15 people, "190+ years" of combined experience) who "input key information from even the most complex estate planning documents directly into the platform." This is the human version of what VAI extraction automates.
- **Document Builder:** attorney-drafted templates for creating new documents. The 100+ attorney network handles the legal work.

## The advisor workflow, and where abstraction sits
1. **Start the conversation:** the client completes the Estate Health Check.
2. **Collect documents:** the client uploads wills, trusts, amendments, POAs and beneficiary forms.
3. **Abstraction:** turn the documents into a structured client profile (people, roles, assets, provisions). Done by VAI extraction, by Vanilla's in-house team, or by the advisor's own staff.
4. **Visualize the current plan:** flowcharts, plan summaries, the family tree, and "where does each dollar go at death," with estate tax projected.
5. **Model scenarios:** GRAT, SLAT, ILIT and others, with tax savings compared.
6. **Recommend and implement:** Document Builder, the attorney network, notary.
7. **Monitor:** proactive flags when life, data or law changes ("coming later this year").

**Abstraction is step 3, and everything after it depends on it.** Vanilla's calculations are deterministic, so if the profile is right the math is right, and if the profile is wrong the math is precisely wrong. A missed successor trustee or a trust marked revocable when it's irrevocable flows straight into the flowchart and the tax projection the advisor shows the client. That's why the JD stresses "abstraction workflows" and "how the system handles uncertainty."

## The accuracy, uncertainty and trust problems
| | What goes wrong | Examples |
|---|---|---|
| **Accuracy** | Wrong or missing values in the profile | Wrong successor trustee; per stirpes misread as per capita; a trust marked revocable when it's irrevocable, which changes whether assets are in the taxable estate; a missed amendment that superseded a clause; wrong governing state, which changes state tax; a beneficiary share that doesn't add to 100% |
| **Uncertainty** | The system can't be sure, and must say so | Bad scans and handwritten changes; missing pages; ambiguous language; documents that conflict; facts not in any document (asset values, account titling, whether someone has since died or divorced); law changed since signing |
| **Trust** | Even right answers aren't used if advisors can't check them | The advisor is a fiduciary and accountable for what the client sees; a polished summary that's wrong once hurts trust for months; the system must not give legal advice; consistency (same document, same answer every time); privacy of client identities; the in-house team as the safety net, but at a cost |
**The product job:** decide, field by field, when VAI fills in, when it flags, when it asks the advisor, and when a human expert checks it. Then prove with evals and correction data that those choices work.

## Uncertainty: in AI generally, in this role, and in your FinOps Agent

### Uncertainty in AI, in plain words
An AI system is uncertain when it can't be sure its output is right. The dangerous part is that **a language model sounds equally confident whether it's right or wrong.** So the product has to find the uncertainty, decide what to do about it, and show it to the user. The model won't do that on its own.

**Six kinds of uncertainty:**
| Kind | What it means | Estate example | Finance example (your FinOps Agent) |
|---|---|---|---|
| **Input** | The source itself is unclear | Bad scan, missing page, handwritten change | Late or incomplete data feeds |
| **Interpretation** | Words can mean more than one thing | "my children" (includes stepchildren? later-born?) | "fixed cost for North America DCs" (which costs? which DCs?) |
| **Missing knowledge** | The answer isn't in the data at all | Asset values, account titling, whether someone has died | A metric no one has defined yet |
| **Model error** | Inputs are clear, but the model still gets it wrong | Reads per capita as per stirpes | Wrong join, wrong aggregation, arithmetic slip |
| **Inconsistency** | Same input, different output on different runs | Same trust, two different successor trustees | Same question, two different numbers |
| **Staleness** | True when written, not true now | Law changed; a beneficiary divorced | A warehouse moved (your K5 story) |

**The product toolkit** (what a PM designs):
1. **Reduce it:** use governed data, fixed definitions and deterministic calculations wherever the answer doesn't need judgment. Only leave real judgment to the AI.
2. **Detect it:** look for signals of doubt. Runs disagree; retrieval is weak; validation rules fail (beneficiary shares don't add to 100%); documents conflict; the model abstains.
3. **Decide by confidence × consequence:** fill automatically, fill and flag, ask the user, escalate to an expert, or say "not found." The right choice depends on what an error costs, not just on confidence.
4. **Show it:** source links, "here's what I'm unsure about" lists, and a clear difference between "not in the documents" and "couldn't tell."
5. **Measure it:** calibration (is 90% confidence right 90% of the time?), correction rates, and consistency across runs.
6. **Learn from it:** every correction becomes a new eval case.

**The goal isn't zero uncertainty.** It's a system that knows when it's unsure, says so, and sends the case to the right person, at a cost the business can afford.

### What uncertainty means when VAI fills a field
Take one field: **successor trustee** of a client's revocable trust. Before VAI can fill it, five questions each carry their own uncertainty:
1. **Is it there?** The trust may not name one. A blank must mean "not in the documents," not "the model missed it."
2. **Which document controls?** The 2016 trust names the client's brother, and a 2021 amendment names the daughter. The amendment wins, if VAI found it and read it right.
3. **Can it be read?** The amendment is a faxed scan with a handwritten initial. OCR may misread the name.
4. **What does it mean?** "My eldest child" is the text. Turning it into a name requires the family data.
5. **Is it still true?** The daughter may have died or declined. That isn't in any document; only the advisor knows.
Then the model itself: if VAI reads the same documents three times, does it give the same name three times?

**What VAI should do with each case:**
| Situation | Action |
|---|---|
| High-stakes field, confident, consistent across runs, clear source | Fill it, with a link to the clause |
| High-stakes field, low confidence or documents conflict | Don't guess. Show both candidates with sources and ask the advisor, or route to the in-house team |
| Low-stakes field (e.g., document date), low confidence | Fill and flag |
| Not in any document | Mark "not found in documents," distinct from "unsure" |
| Needs facts outside the documents ("eldest child," still alive?) | Ask the advisor a specific question |

**The trade-off you'd own:** thresholds too strict and everything goes to the in-house team, which is slow and expensive and defeats the AI. Too loose and errors reach the client's plan, which destroys advisor trust. The PM sets thresholds **per field, by consequence,** using correction data, and revisits them as the model improves. That's the same call you made in K7 (auto-publish above 0.85, review 0.70–0.84, block below 0.70, recalibrated from edit rates).

### How you handled uncertainty in the FinOps Agent (K35)
Your FinOps Agent handled uncertainty mostly **by design**: it removed the uncertainty where it could and asked when it couldn't. It didn't show the user confidence scores. Your library doesn't record per-answer confidence shown to analysts, so don't claim it. (K7 is your confidence-threshold story.)
| Source of uncertainty | How it showed up in FinOps | What you built | VAI parallel |
|---|---|---|---|
| Ambiguous question | "What drove fixed cost variance for North America DCs?" | The planner interprets intent and loads the relevant finance procedure. **If it needs to ask the user a question, it stops and asks** | Ask the advisor when the documents don't settle it |
| Which data | Thousands of data assets | Hybrid keyword + semantic search to find the right assets | Find every relevant document and clause |
| What a term means | "Fixed cost," "utilization" | **Governed semantic layer:** the agent picks approved metrics and never defines a calculation; skills carry warnings like "this metric is a rate, not a total" | A governed extraction schema and estate-term definitions |
| Completeness | Missing one cost center invalidates the answer | **Graph traversal** of the cost hierarchy to resolve exact lists | Missing one beneficiary or amendment invalidates the plan |
| Arithmetic | LLMs make math mistakes | Numbers must come from tools; math runs in a **Python sandbox** | Vanilla's deterministic planning calculations |
| Run-to-run inconsistency | Same question, different answers | **pass@k:** each question run 5 times, at least 3 must pass | Same documents, same profile |
| Format ambiguity | "0.3 cents/unit" vs. "0.003" | An LLM normalizer before grading | Dates, percentages and names in many formats |
| Not knowing where it failed | A wrong answer could come from planning, retrieval, a tool or the write-up | OpenTelemetry + Langfuse traces | Per-field error source: OCR, extraction or reconciliation |
| Uncertainty in the measurement itself | First-try accuracy mixed with consistency; missing runs | Separated those metrics, tracked missing runs in a dead-letter queue, versioned the golden set | Trustworthy eval numbers |
| Data access | Wrong person seeing financial data | Authorization **fails closed** | Client privacy and de-identification |
**Your North Star measured what was left:** 70% of investigations completed *without material analyst correction*. That's uncertainty measured from the user's side.

**A line to use:** "In the FinOps Agent, I removed uncertainty wherever the answer didn't need judgment: governed metrics, exact hierarchies, math in a sandbox. I made the agent ask when the question was ambiguous, and I measured what remained with accuracy and consistency evals. For VAI, I'd add one layer: field-level confidence, routed by consequence, like the confidence tiers I built for AI-generated metadata."

### FinOps hours saved: the settled answer
- **Use: "about 4,800 analyst hours in the first three months, estimated from the 50% cut in recurring reports."** Recorded in K35 on `main`, approved 2026-12-13. The math: 50% × 3,200 hours/month × 3 months.
- **Don't use 20K.** The CD&R notes (side branch, 2026-12-09) say "saved 20K analyst hours in 3 months [CONFIRM]." That's impossible: analysts spent only ~9,600 hours on this work in three months (3,200 × 3). K35 replaced it on 2026-12-13.
- **If the CD&R resume went out with 20K,** be ready to explain the corrected figure if that company asks.
- **Lead with the North Star anyway** (70% of investigations without correction; 70 of 80 analysts weekly). It's measured, while the hours figure is an estimate.
- **Also unresolved:** the CD&R notes say the agent ran at **2 clients** (adding Corning); K35 describes one client plus reusable architecture. [CONFIRM before saying "two clients."]

## The core of this role (re-emphasized from the JD)
1. **Own VAI's accuracy and uncertainty handling.** This is the center: "how the system handles uncertainty," "an industry where accuracy truly matters," "trust and accuracy problems — where getting it wrong matters."
2. **Execute with precision under someone else's priorities.** "Partner with product leadership on priorities, then own the execution." Turn vague direction into buildable scopes, with specs that cover "edge cases, failure states, and dependencies." Expect spec and shipping questions more than vision.
3. **Hands-on AI quality.** "Prompting, evals, testing models"; trade-offs in "latency, accuracy, model behavior, retrieval constraints." You'll be close to the prompts and the eval sets.
4. **Discovery and adoption with professional users.** "Lead discovery yourself — interviews, workflow mapping." Advisors adopt what they can check.
5. **Measure it.** Define success metrics and "build lightweight dashboards or queries" yourself (SQL, Mixpanel, Looker).
6. **Simplify.** "Identify opportunities for simplification across VAI workflows and contribute to architectural cleanup." VAI grew from a copilot into agents, so expect some mess.
7. **Model AI-first work.** "Champion AI internally by using it in your workflow."

## How document extraction differs from your retrieval work
| | Your work: RAG, semantic search, keyword search (K6, K8, K35, patent search) | Document extraction (VAI abstraction) |
|---|---|---|
| **Goal** | Find the relevant passages or data to answer a question | Fill every field of a fixed schema, completely and exactly |
| **Unit of success** | A good answer; top results relevant (precision@k, recall) | Every field right; nothing missing; nothing invented |
| **Missing information** | Partial retrieval can still give a useful answer | A blank must be a true "not in the document," not a miss. Unknown and absent are different |
| **Scope** | Search across many documents or a large corpus | Deep reading of a few long documents per client, end to end |
| **Structure** | Mostly text chunks | Layout matters: articles, cross-references ("as defined in Article II"), tables, signatures, scans |
| **Cross-document logic** | Usually independent results | Must reconcile: the amendment overrides the trust; the beneficiary form overrides the will |
| **Entity work** | Light | Heavy: "my daughter" = "Jane" = "Jane M. Smith"; roles linked to people across documents |
| **Evaluation** | Relevance, groundedness, answer quality | Field-level precision and recall weighted by risk, calibration, straight-through rate, correction rate |

**What carries over directly:**
- **VAI's Q&A side is RAG.** "Answer estate planning questions on demand" and "VAI Coach … drawn from that client's documents" are retrieval over a client's documents, which is your K8 and K6 work.
- **Exact completeness:** K35's graph traversal for cost hierarchies (miss one cost center and the answer is wrong) is the same thinking as "miss one beneficiary and the plan is wrong."
- **Governed schema:** K35's semantic layer (the AI picks approved metrics, never defines them) maps to a governed extraction schema with fixed field definitions.
- **Confidence routing:** K7's three tiers map to field-level fill, review or block.
- **Consistency evals:** K35's pass@k (same question 5 times, at least 3 pass) applies directly. The same trust document should give the same profile every run.
- **Hybrid search:** K35's keyword + semantic search for finding data assets. Legal text needs exact terms ("per stirpes") as well as meaning.

### OCR and clause-level reading, explained
**OCR (optical character recognition)** turns a picture of text into text a computer can use. Many estate documents arrive as scans, faxes or phone photos: to software, these are images of letters, not letters. OCR reads them.
- **Why it matters:** OCR errors flow into everything after them. "$100,000" read as "$10,000," "l" as "1," a smudged name, a handwritten initial missed, two columns read as one line, a stamp over a signature.
- **No OCR needed:** PDFs that already contain text, such as a document exported from Word.
- **Today:** vision-capable LLMs often read page images directly. They still miss and misread, so confidence per page or word matters.
- **PM questions:** what share of documents are scans? Which errors does OCR cause most? Do we flag pages we couldn't read?

**Clause-level reading** means understanding a legal document by its structure (articles, sections, clauses), not as loose chunks of text.
- **Each clause has a job:** appoint a trustee, distribute assets, set a condition, allocate tax.
- **Clauses depend on each other:** "subject to Section 4.2," "as defined in Article I," "unless," "provided that."
- **Later documents edit earlier ones:** "Article V is deleted and replaced in its entirety."
- **Why it differs from your RAG work:** RAG splits text into fixed-size chunks and retrieves the most similar ones. That can cut a clause in half, separate a definition from where it's used, or retrieve the original clause without the amendment that replaced it. Extraction has to follow the structure and the cross-references.
- **One-line version:** "OCR gets the words right; clause-level reading gets the meaning right."

**What's new for you:** OCR and layout, clause-level reading of long legal documents, and reconciling multiple documents. Say it plainly: "I haven't built extraction on legal documents. I've built the parts around it that decide whether it's trusted."

## Document extraction primer (from v2)
**Typical pipeline** (standard design; Vanilla hasn't published its own): ingest and OCR → classify the document type → split into sections and clauses → extract fields into a schema (LLM with a schema, sometimes with rules) → normalize names and link people across documents → reconcile conflicts and amendments → score confidence per field with its source clause → route low-confidence or high-risk fields to human review → feed the approved profile into deterministic calculations.

**Metrics a PM tracks:** field-level precision and recall weighted by risk; straight-through rate; correction rate by field; time to a finished plan; calibration (does 90% confidence mean right about 90% of the time); cost per document, including human review; a versioned eval set re-run on every prompt or model change.

---

# PART 3: YOUR FIT

## How to position yourself
**Lead with:** AI for professionals in high-stakes, regulated finance work, built so experts can trust it.
**Your five proof points, in order of how close they are to VAI:**
1. **FinOps Agent (K35):** financial professionals, governed calculations under AI reasoning, accuracy and consistency evals, 70% of investigations done without correction. The closest match.
2. **Forecasting agent with tiered autonomy (K2/K3):** recommend-and-approve, evidence-first, from 60% of early actions reversed to an 80% action acceptance rate. Same pattern as "for advisor approval."
3. **Confidence tiers on AI-generated data (K7):** auto-publish, review or block. Same pattern as field-level routing in abstraction.
4. **Amazon lending (A8, A10, A21, financing):** regulated finance, risk models, privacy by default, and a fraud score adopted by six teams.
5. **Data catalog and semantic layer (K6, K7, K18):** grounding an agent in what the data means. See the story below.
**Avoid:** "Principal" as your opening word, vision-heavy answers (this role executes against someone else's priorities), and claiming estate-planning knowledge.

## Story: Data catalog and semantic layer for agent grounding (K6, with K7 and K18)
Use for: "a time the AI gave wrong answers," "how you improved accuracy," "a technical decision," or the hiring-manager round. It's a Claude draft from the library; put it in your words. ~230 words, ~100 seconds. The bracketed sentences are the first cuts.

"At Keystone, our forecasting platform had a chatbot that answered planners' questions about their data. At our flagship client, users kept re-asking questions, and it sometimes gave confident wrong answers. The same problem would repeat at every new client.

Evals showed it wasn't the model or the prompt. Over 60% of failed diagnoses involved a data field with no description. The agent was guessing what the data meant.

I made three decisions. First, treat metadata as part of the product: a runtime data catalog fed into the agent's context, with field descriptions, how to interpret each field, trust levels, and sensitivity tiers that blocked personal data. Second, fill the missing descriptions with AI, behind confidence gates. Above 0.85 they auto-published with an 'AI-generated' label, 0.70 to 0.84 went to human review, and below 0.70 they were blocked. Third, a semantic layer that maps how planners talk to the right fields. [Our head of data science pushed back on building it before we knew planners used natural language. We agreed on a decision rule; the data showed 70% of queries were natural language, so we started with a synonym index for the top 20 query patterns.]

Users re-asking fell from 50% to 30%, failures from undescribed fields fell from 60% to 40%, and planners approved 80% of AI-generated descriptions, up from 50%. [To make it stick, our CI pipeline failed any new field without a description.]"

**Learning:** "Catalog quality isn't a documentation problem; it's a product reliability problem."

**Bridge to Vanilla:**
- The extraction schema and what each estate term means are VAI's version of the catalog.
- The confidence gates are the same idea as field-level fill, review or block.
- The disambiguation layer ("North America DCs" → exact list; "my eldest child" → a named person) is the same problem.

**Follow-up detail (K6, K7, K18):**
- **Rejected alternatives:** fine-tuning embeddings, more chunks, and prompt-only fixes. They didn't address the missing meaning.
- **Metadata generation:** used 7+ signals with confidence gates. 95% of auto-published descriptions were approved; coverage went 60% → 80%. Thresholds were recalibrated from edit rates.
- **Semantic layer:** a synonym index → a concept layer → a disambiguation engine. The synonym index handled 90% of high-frequency queries.
- **Lineage and provenance:** severity-tiered impact analysis when upstream data changes.
- **Retrieval similarity:** 0.6 → 0.8.
- **Don't confuse:** K7's 50% → 80% is *description approval*, not recommendation acceptance (which is 70%).

## Your weaknesses for this role, and how to bridge them
Career-plan framework: name the interviewer's concern, then show the proof. In the pitch, handle a gap neutrally and never end on it.

### W1: Overqualified for "Senior" (level and comp mismatch). Biggest risk for this call.
**Their worry:** "She wants Principal or Head of Product, and the band is $180K. Will she accept, stay, and execute someone else's priorities?"
**Bridge:** open with "product manager," not your title. Show you like hands-on execution (K11: you prototyped the agent yourself; K16: shipped in 2–3 weeks). Ask about the Lead level early and plainly.
**Be honest with yourself:** without a Lead band, the package is below your startup minimum, and Vanilla is Series B, not the Series C–E your plan targets. A clear answer either way is a good outcome for this call.

### W2: No wealth management or estate-planning experience
**Their worry:** "Can she ramp on trusts and advisor workflows fast enough?"
**Bridge:** name the shared problem (accountable professionals checking AI output where errors cost money). Point to regulated finance at Amazon and the FinOps Agent for financial analysts, and to past ramps (supply chain in 2018, lending in 2020). Learn Part 2 basics before the call. "I'd ramp fast" is fine; "I understand estate planning" is not.

### W3: No document-extraction or legal-document product
**Their worry:** VAI's core is reading wills and trusts; your retrieval work was on operational and financial data.
**Bridge:** the table above. VAI's Q&A side is RAG, which you've built. The trust layer around extraction (confidence routing K7, completeness K35, consistency evals K35, source grounding K6/K8) is your strength. Say plainly that OCR and clause-level extraction are new to you.

### W4: Enterprise deployments vs. product-led SaaS at advisor scale
**Their worry:** Keystone sold to five enterprises with hands-on deployment, while Vanilla sells per-seat licenses to thousands of advisors.
**Bridge:** Amazon Business financing scaled like a consumer product (self-serve, personalized marketing, onboarding funnels; 50,000+ businesses). Keystone's move from consulting to a reusable product (K1) is the same muscle as making VAI work for every firm without custom work.

### W5: GenAI depth is ~2 years (career plan Weakness 3)
Mostly a strength here. The JD's AI bar (prompting, evals, testing, RAG at a working level) is below what you've shipped in K35 and K2.

### W6: Gap since March 2026
"I wrapped up at Keystone.ai in March," then what you've built since (job-search system, project-status agent, patent retrieval). The JD's "champion AI internally by using it in your workflow" makes those builds relevant. Never say "currently at Keystone."

### W7: Delivery (from interview-history.md)
Your TMAY averages 5.5–7. Keep it to ~185 words and stop. Process answers score 4.8 when you describe mechanics, so tell a story instead. A 20-minute call fits about six answers; use the short versions.
