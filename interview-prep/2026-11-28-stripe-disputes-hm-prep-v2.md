# Stripe Dispute Management PM: HM prep v2 (written Sat 2026-11-28, interview Monday 11/30)

**What I read:** your Drive doc "Stripe interview preparation_Disputes" (headings, role/capability notes, C1–C6 stories, TMAY/Why Stripe/weakness, Colleen call notes; I did NOT read every line of the 170K-character doc, so story picks use the headings plus the full text of C2, C3 and the sales/GTM section), the Radar HM transcript from Otter (11/17, read in full), your interview history and four earlier debriefs (Count R1/R2, LawnStarter, Ascerta), the two Stripe mock sessions, the story-coverage grid, and the 11/20 Dispute Prevention prep.
**Not possible:** reading Stripe's own pages. `stripe.com` and `docs.stripe.com` are blocked from this session (fetch failed at DNS). Capability findings below come from search-result summaries of Stripe pages plus third-party blogs. Anything marked [VERIFY] needs a 5-minute check on your own browser before you say it aloud.

---
## 1. Lead stories (rank order)

| # | Lead story | Why it leads for THIS role | Use for |
|---|---|---|---|
| 1 | **Amazon Business fraud strategy (A22/A23, C1)** | Closest domain match: fraud + B2B + friction vs loss. 99% precision, false positives -35%, $18M, adopted by 6 payment teams (= platform/partner thinking). It is the only story where you can say "same trade-off as disputes." | Intro, "dive into details," risk-vs-friction, vision, "why you" |
| 2 | **Keystone consulting → product + pricing/GTM (K1/K12/K32/K34)** | The JD's P&L, pricing, sales-collab and 0-to-1 requirements. Modules priced by measurable value, worked with Sales/CEO/Finance, $7.5M ARR, all 5 clients renewed. | Pricing, GTM, business ownership, "pushed boundaries" |
| 3 | **Forecasting Agent (K2/K3/K4)** | "Hands-off" automation with human approval boundaries: 70% acceptance at launch, tiered autonomy 30% → 80% action acceptance, review 4 hrs/day → 4 hrs/week. Maps directly to "automate workflows and optimize for user-defined outcomes" and to the LLM expansion. You missed this opening with Kadry. | Automation vision, AI fluency, trust/guardrails |
| 4 | **PBI 2.0 credit decisioning (A1/A3/A4, C3)** | Economic-profit decision rule = the refund-vs-dispute-rate trade-off in your own doc. Layered controls, batch vs real time (launched ~3 months sooner), 4% → 15% approvals, $71M. Your best "business owner without a formal P&L" evidence. | Trade-offs, metrics, commercial judgment, technical fluency |

**Supporting (use only if asked):** K29 API catalog (developer empathy, API/dashboard craft), TRACE (translate data into actions; but see mistake #4 below, and verify "30,000 sellers" / "1.5 years" which are not in your fact sheet), MDLC/SR 11-7 (unfamiliar domain, regulation), Moody's vendor evaluation (nearest thing to a partner/vendor negotiation).
**Do not lead with:** TRACE or MDLC. Both were used with Kadry and both had delivery problems.

**Wording risk to fix before Monday:** your library describes K32 as "value-based annual subscriptions" but your Drive doc says "I rejected value-based pricing." Pick one sentence you can defend: "Priced by module on annual subscriptions, anchored on measurable value; I rejected percentage-of-savings because savings depend on the client's execution." Rehearse it.

**Role-to-story map (say the connection out loud):**
| JD item | Story |
|---|---|
| Vision/strategy/roadmap, "automated and effortless" | Forecast Agent autonomy tiers + BFS layered system |
| Data/intelligence into actionable products | BFS single reusable score; Forecast Agent explanations |
| 0 to 1 / scale | Keystone product pivot / BFS adopted by 6 teams |
| Dashboard + API products | K29 API catalog; PBI checkout API |
| Integration + ecosystem challenges | BFS six teams; SPORT APIs; Moody's |
| Pricing, P&L, commercial | K32 + PBI economic profit (be honest: not a formal P&L) |
| Sales/GTM | K34 (demo, POC, packaging with Sales) |

---
## 2. Your recurring mistakes (evidence from transcripts)

1. **Didn't know the product or role (Radar, 0:04–0:05).** Kadry corrected you immediately ("abuse prevention, not fraud prevention"). *Fix:* the Monday opening must contain two or three correct product terms and one hypothesis about the team.
2. **Never answered "which role speaks to you" (0:05).** You said "leave questions to the end"; it never came back. *Fix:* pick a focus in your first answer. Ask a clarifying question only if it gets you information; otherwise answer, then ask.
3. **Six-minute monologues, no checkpoints.** Q1 ran about 6 minutes; Q2 about 6 minutes (0:27:34 → 0:33:45). Your own target is 200 words. *Fix:* 90-second headline version first, then "want me to go deeper on the decision or the result?" Hard stop at 2 minutes for any story.
4. **Opening with complexity instead of the problem.** "50+ drivers, 14 data sources" came before a one-sentence problem, so Kadry interrupted at 0:11 to ask what item vs package cost meant. You also described the complexity more than the simplification. *Fix:* sentence 1 = problem in plain words; sentence 2 = stakes with number; then decisions.
5. **Follow-ups answered with the wrong thing.** He asked what alternatives you considered and what made you believe attribution was the root cause. You restated the question, then described the siloed teams. He asked again at 0:19. *Fix:* for each lead story write two named alternatives ("I considered X; I rejected it because Y") and one data point proving root cause. Answer the literal question in sentence one.
6. **Thin results and drifting numbers.** Q2 never said what monitoring setup dropped to (4 weeks → ?). Across interviews: 6 → 2 months vs 6 → 4, ">80%" vs 70%, $15M/$8M before $18M, "200%" vs 600%. *Fix:* one numbers card (canonical values only), read it Monday morning.
7. **No closing pitch.** "Anything else on my experience?" → "No." *Fix:* a 20-second close (see section 5).
8. **Present-tense Keystone.** You said "I have been leading" for a role that ended March 2026 and claimed "currently at Keystone" in four earlier interviews. *Fix:* "Most recently at Keystone, where I led…"
9. **Generic plans/vision answers (avg 4.7/10 across Count).** The JD asks for vision, strategy and roadmap. This is your known weak category AND the center of this role, so it gets the most prep time (section 6).
10. **Stripe feedback from 2024 and from Colleen (both):** "novel solutions could have helped." Prepare one non-obvious idea per product question (examples in section 6).

Note: you do some things well. Questions to interviewers are strong, structure scores 8–9, and scripted answers scored 8 against 5 improvised, which is why the fix below is "modular scripts that flex," not "wing it."

---
## 3. "What do you understand about the role?"

**The perspective to show:** you see this as a *business owner* role (P&L, pricing, network and partner relationships) built on an ML/automation product, not a feature-PM role. Show it by (a) using the lifecycle vocabulary correctly, (b) stating three jobs in your own words, (c) naming the central trade-off, (d) saying what you'd need to learn, and (e) asking one question that lets him correct you.

**Draft (about 190 words, edit to your voice):**
"Here's my understanding, and please correct me. Dispute Prevention works on the part of the dispute lifecycle before a chargeback costs the merchant money: deflection through Verifi and Ethoca alerts, Compelling Evidence 3.0 and Smart Refunds, and early resolution, sitting next to Smart Disputes on the evidence side. I see three jobs. First, outcomes: a merchant sets a target like dispute rate or cost per dispute and the product chooses the action within limits, so disputes become hands-off. Second, reach: platforms and merchants using more than one processor, where data, liability and integration are harder. Third, the business: pricing, network and vendor relationships, and the P&L.
The central tension is refunding too much and losing revenue versus refunding too little and drifting toward network monitoring thresholds. I managed the same tension on fraud at Amazon Business: blocking at 99% precision cut false positives 35% and saved $18M.
Which of those three is most pressing for the team right now?"

Say nothing about network negotiation experience unless asked. Then use his answer (see adaptivity drill).

---
## 4. "What responsibilities are you hoping to take on?"

**Recommendation:** choose ONE primary (outcome-based automation) and one secondary (pricing/commercial model), and offer platforms as the expansion. A clear point of view fixes the Radar miss.

**Draft (about 180 words):**
"I'd want to start with the automation roadmap: letting a merchant set an outcome, such as a dispute-rate target, and having the product refund, deflect or contest within guardrails. I'd lead it the way I led the Forecasting Agent at Keystone: start with recommendations, add human approval for consequential actions, then widen autonomy as acceptance proves out. That took action acceptance from 30% to 80%.
Second, the commercial model. At Keystone I priced by module with Sales, the CEO and Finance and rejected percentage-of-savings pricing because savings depend on the customer's execution. Here I'd test whether per-resolution fees, success fees or tiers match how merchants measure value.
Third, as the team gets there, platforms and multi-processor merchants.
I haven't negotiated with card networks, so I'd pair with partnerships early. In my first 90 days I'd learn the data, the customers and the network programs before changing the roadmap. Where would you want me to start?"

Ask if his priority differs, then re-rank on the spot.

---
## 5. Adaptivity: do I agree? Yes, with a nuance

**Evidence it's real:**
- Kadry laid out three roles and asked which fits. You didn't use any of it for the next 35 minutes.
- He described agentic root-cause investigation "on behalf of the user." Your Forecast Agent does exactly that; you answered "whichever workflows have the opportunity must be considered."
- He said the ideal PM is users-first, curious, analytical and scrappy because the roadmap changes every three months. You said "very helpful" and never tied a story to those four traits.
- The Q1 follow-up re-asked the same question twice before you answered it.
- Count R2: plans answers stayed generic "even when you had specific context from the same call" (4.5/10). Mock sessions: scripted 8, improvised 5; rewritten answers reverted under live flow.
- Nuance: you adapt well when *asking* (Count R2 PMF question and play-back scored 8). The gap is in *answering*.

**Fix: a 3-move loop on every answer.**
1. **Capture.** Keep a notepad with a column titled "his words." Write 3–5 words whenever he states a priority, constraint or problem.
2. **Bridge.** In the first 15 seconds of any answer, quote one of those words: "You said the roadmap changes every quarter; the closest I've had is…". Target: at least two callbacks per 10 minutes.
3. **Checkpoint.** At about 90 seconds: "Want the numbers or the decision trade-off next?"

**Make stories modular so you can flex:** each lead story = 30-second headline + three interchangeable modules (decision/alternatives, result, "what I'd do differently") + one flex line ("for Disputes this is the same as…"). Build the cards once; reorder live.

**Drill (Day 2):** I can run `/mock-interview` where the interviewer drops a new fact mid-answer ("we're prioritizing platforms") and grades whether your next answer uses it.

---
## 6. New content to prepare

**A. Capabilities you may have missed** (from search summaries of Stripe pages; verify)
| Item | Why it matters for this role |
|---|---|
| **Smart Disputes for platforms:** compile/submit evidence for connected accounts; `smart_disputes_management` flag in Account Session embedded components (changelog 2026-07-29) | Platforms are a named customer type. Raises Connect questions: who is liable, who pays, who sees evidence, and white-label dashboard components. |
| **Dispute-rate threshold auto-resolve** (Sessions 2026, private preview Q4 per search summary) | This is "automated and effortless" with a user-defined outcome. Ask Ishan how it relates to his roadmap. |
| **Radar free-trial abuse prevention; bot-abuse prevention preview that distinguishes legitimate AI agents from fraudulent ones** | Links prevention to agentic commerce and to subscription disputes. |
| **Visa VAMP** counts early fraud warnings (TC40) toward the ratio; minimum 1,000 monthly combined disputes before a ratio applies; effective-date and threshold figures conflict across sources | Know the mechanism; don't quote numbers you can't place. |
| **Early Fraud Warnings API; TC40/SAFE data feeding Radar** | Shows how prevention and Radar connect. |
| **Pricing:** Smart Disputes 30% of recovered amount, charged on wins only; the standard dispute fee still applies per most sources, but one Stripe page claims otherwise | Be ready to do pricing math and flag the inconsistency. |
| **Disputes analytics** (filter by brand, country, type) | You listed it; have one insight example. |

Your list already covers Smart Refunds, deflection (Verifi/Ethoca, CE 3.0), Radar Assistant, analytics, Smart Disputes. What it lacks is the platform/Connect, threshold-auto-resolve and agentic-commerce angle above, plus the commercial lens (competitors and unit economics).

**B. Vision answer (your weakest category, and the JD's first bullet).** Draft skeleton to personalize:
- *Vision:* merchants set an outcome (dispute rate, max cost per recovered dollar); Stripe runs prevention, resolution and representment within guardrails.
- *Autonomy ladder (your K3 pattern):* recommend → act with approval → act automatically on eligible cases → merchant-set targets.
- *Roadmap hypotheses (state them as hypotheses):* Now: coverage and data quality across card brands and dispute types. Next: outcome-based auto-resolve; platform/embedded components. Later: multi-processor merchants and agent-initiated purchases.
- *Metrics:* dispute rate, prevented disputes, win rate, recovered revenue, false positives (good orders blocked or refunded), cost per case.
- *Novel idea to offer (answers the "novel solutions" feedback):* e.g., price against merchant-chosen outcomes, or show a merchant the cost of each dispute type next to the fee, so refund-versus-fight becomes a visible dollar choice. Offer one, with the trade-off.

**C. Pricing drill:** per-resolution fee vs % of recovered revenue vs tiers vs free-prevention/paid-automation; for each, who bears risk, whether it tracks independently measurable value, and incentive problems (a success fee on wins can bias toward fighting disputes instead of preventing them).

**D. Competitor scan (15 min, verify):** Chargeflow, Justt, Chargebacks911, Riskified, Adyen, PayPal. One line each on pricing and positioning.

**E. Key trade-offs already in your doc** (rehearse a 30-second answer for each): refund vs dispute rate; full automation vs human control; opinionated defaults vs customization; deep integration vs multi-processor coverage.

**F. Gap lines** (from the 11/20 prep, keep): no disputes domain depth; no card-network negotiation; no formal P&L. Say each once, neutrally, only if raised or in "what are you hoping to take on."

---
## 7. Three-day plan

**Day 1 (Sat, about 4 hrs): product and vision.**
1. (60 min) On your own browser read: Stripe disputes docs, Smart Disputes, dispute prevention, monitoring programs, Sessions 2026 disputes items. Mark the [VERIFY] items.
2. (30 min) Draw the lifecycle and place each tool. Do the $100 walk-through: complaint → fees → outcome.
3. (60 min) Write and speak the vision answer (section 6B) and the pricing answer (6C). Record yourself.
4. (30 min) Rewrite the role-understanding and responsibilities answers in your voice; time them under 90 seconds each.
5. (30 min) Build the numbers card from `experience-library.md` (ARR $7.5M; fraud $18M; 99% precision; -35% false positives; PBI 4% → 15%, $71M; 70% acceptance; 30% → 80% action acceptance; 4 hrs/day → 4 hrs/week).

**Day 2 (Sun, about 3–4 hrs): stories and adaptivity.**
1. Build the 4 story cards: headline, 3 modules, 2 alternatives, 1 root-cause data point, one flex line.
2. Run `/mock-interview` with mid-answer pivots; target answers under 2 minutes with a checkpoint.
3. Run 3 follow-up drills per lead story ("what alternatives?", "how did you know?", "what would you change?").
4. Practice the 20-second close and the start of the call ("here's what I'd like to cover").

**Day 3 (Mon, light):** read the numbers card, the gap lines and your three questions to ask; re-say the role answer aloud once; stop. Do not learn new facts.

**Closing line (20 seconds):** "Based on what we've covered, the part I'd be strongest on is [outcome-based automation], because [BFS precision/Forecast Agent autonomy result]. I'd start by [one concrete first step]. What would make you most confident I'm the right person?"

**Questions to ask Ishan (pick 3–4):** what hands-off means for the first customer segment; where platform and multi-processor needs differ from direct merchants; how the P&L and pricing are set; how the threshold auto-resolve preview fits the roadmap; where the biggest dependency on networks sits; what the first six months should deliver.

---
## 8. Sources
- Stripe changelog, Smart Disputes Account Session component: https://docs.stripe.com/changelog/dahlia/2026-07-29/account-session-embedded-components-smart-disputes-management
- Stripe Sessions 2026 recap: https://stripe.com/blog/everything-we-announced-at-sessions-2026
- Stripe Sessions 2026, "Turning disputes into recovered revenue": https://stripe.com/en-at/sessions/2026/turning-disputes-into-recovered
- Stripe monitoring programs: https://docs.stripe.com/disputes/monitoring-programs
- Stripe dispute prevention: https://docs.stripe.com/disputes/get-started/prevention
- Third-party (lower confidence): chargebackcost.com Smart Disputes pricing; kascadian.com Sessions summary
All were seen only as search-result summaries; the pages could not be opened from this session.
