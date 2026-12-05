# Interview History

Last updated: 2026-12-05
Total interviews: 12 graded calls (4 original + 8 since 2026-10-26), across Ascerta, LawnStarter, Count, Stripe (x4), Coinbase, ITpipes, Plaid, BrightHire. Not graded: WEX (no transcript), CEI America, Auger, Shortlisted Search.
Outcomes: 5 rejected (LawnStarter, Count, Plaid, Stripe Radar, Stripe Disputes), 2 closed by company or dropped (Coinbase, ITpipes), 2 stalled or pending (Ascerta, BrightHire).

Auto-maintained by `/interview-debrief`. After each real interview, run the debrief and this file updates automatically with questions, scores, signals, and patterns. Full debriefs with rewrites are in `interview-debriefs/`.

## Patterns (4 interviews, 2026-09-28 → 2026-10-12)

### Strengths
- **AI product / agents / evals:** avg **7.3/10** (7, 8, 7, 7). The forecasting agent (K2), the quality-slip story (K5) and eval design (K4) consistently land. The quality-slip story scored 8 and is your best behavioral answer.
- **Prioritization with data:** avg **7.5/10** when told as a story (Count R2 adoption sequencing 50 → 60 → 70 = 8; Count R1 customer-vs-roadmap = 7).
- **Questions to interviewers (when specific):** Count R2's PMF/revenue question plus playing back the answer = 8.

### Weaknesses
- **Leadership / people / process questions:** avg **4.8/10** (team alignment 4.5, underperformer 5, working with engineers 6, weakness 4). You answer with generic mechanics (SMART goals, standups, 1:1s) instead of a story. You have the stories: K20 (dotted-line PM turnaround), K13 (engineering pushback), K16 (CEO demo).
- **Plans and vision questions:** avg **4.7/10** (30–60 days 4.5, 5-year vision 4.5, AI-native org 5). Generic and not tailored to the company, even when you had specific context from the same call.
- **Length:** most answers run 350–650 words against a 200-word target. Filler words ("basically," "right?," "kind of," "like") show up throughout. **Confirmed habit (4 of 4 interviews).**
- **Metric drift:** numbers changed between interviews: deployment 6 → 2 months (canonical 6 → 4), ">80% adopted" (canonical 70%), "if I remember, ~30%" cost cut (unconfirmed), Keystone team size changed three times in one answer. **Confirmed habit (3 of 4).**
- **Current-employment claim:** "currently at Keystone" in **4 of 4** interviews. Role ended Mar 2026. Highest-risk issue in the pipeline.
- **Technical, non-AI (incident debugging):** 5/10 (one data point). Didn't segment the failing 5%, mitigate first, or use your payments background.

### Other patterns
- **Same closing question everywhere:** "What's the ideal candidate?" at Count R1, Pay-i, and LawnStarter. Replace it with a company-specific question.
- **Story reuse:** the K16 demo story was told in both Count rounds; K2 appeared in every interview. K2 is strong, but rotate K6, K13, K17, A1, A11 so later rounds hear new evidence.
- **Domain bridging missed:** at Count (accounting/payments) your Amazon B2B Payments & Lending work never came up.

### Recommended Practice
1. `/mock-interview behavioral`: "Tell me about your leadership style," "How do you handle an underperformer," "How do you work with engineers." Answer with K20 / K13 / K1 in **under 200 words**, timed.
2. `/mock-interview execution`: "First 90 days as Head of Product at [company]." Use the interviewer's own context and give a deliverable for each phase.
3. `/mock-interview technical`: "Payment API failing for 5% of users," "Agent quality dropped overnight." Practice: stabilize → segment → what changed → trace → fix → prevent.
4. Drill the canonical metrics card (experience library, bottom table) before every interview.
5. Practice the departure line until it's automatic: "most recently at Keystone.ai" / "my role ended in a restructuring this spring."

---

## Patterns update (2026-12-05, 12 graded calls)

Full debriefs are in `interview-debriefs/` (index: `2026-12-05-all-screens-summary.md`).

### Scores since 2026-10-26
| Date | Company, stage | Score | Result |
|---|---|---|---|
| 10/26 | Stripe, recruiter screen | 7 | Advanced |
| 10/27 | Coinbase, recruiter screen | 6.5 | Role filled by another candidate 11/13 |
| 10/28 | ITpipes, recruiter intake | 4.5 | Dropped |
| 10/29 | Plaid, recruiter screen | 6 | Rejected 11/4 after resume review by the Head of Data |
| 11/6 | Stripe Radar, Product Sense | 7.5 | Passed |
| 11/17 | Stripe Radar, hiring-manager screen | 5.5 | Stripe chose other candidates |
| 11/27 | BrightHire, recruiter screen | 7 | No response yet |
| 12/3 | Stripe Disputes, hiring-manager screen | 5.5 | Rejected 12/4 |

### New strengths
- **Structured case (Product Sense):** 7.5. User-first framing, prioritization with a named runner-up.
- **Fraud and credit stories (A21, credit 4% → 15%):** 8/10 when told with the decision and the number.
- **Researched company answer:** BrightHire 8.5/10.

### New weaknesses (all confirmed in 2+ calls)
- **Company-knowledge questions:** 3.5 (Stripe recruiter), 3 (Plaid), 3 (Stripe HM) vs 8.5 (BrightHire, prepared). Prepare a 3-fact brief for every call.
- **Hiring-manager and business-owner questions:** screens average 5.5. P&L, pricing and vendor negotiation (Disputes) scored 4.7-5.5.
- **Not choosing:** never answered "which of the three roles speaks to you" (Stripe HM); chose instantly at Coinbase and it went well.
- **Length:** main answers 139-371 s vs a 120 s target. Disputes interviewer: "I'm way over the time."
- **Metric drift:** $5M ARR (should be $7.5M); 6 → 3 months (6 → 4); ">80% adopted" (70%); 86/85 precision-recall (99/25); "30,000 sellers" (unverified).
- **Compensation:** accepted a $195K base (ITpipes, 2/10); let "reasonable" stand without a number (BrightHire, 4/10).
- **Employment status:** did not correct "Keystone right now" (ITpipes).
- **Personal disclosure:** told Stripe's interviewer you were in India (11/6).

### Outcome insight
Plaid and Rippling rejected after your resume reached the hiring manager, not at the screen. Stripe progressed through three rounds and ended in rejection after two hiring-manager screens.

### Recommended practice (next two weeks)
1. 3-fact company brief + decide-which-role line before every call.
2. `/mock-interview behavioral`: GM-style prompts (pricing, P&L, vendor), 120-second timer.
3. Numbers card drill (7.5M ARR, 6 → 4, 70%, 99/25).
4. Comp script at the first recruiter call (qa-master, $550-650K).

---

## Interview Log

### 2026-12-03 - Stripe - Product Manager, Radar Disputes - Hiring-manager screen
- **Interviewer:** Sean (Disputes product lead)
- **Format:** Behavioral, business-owner questions; role is GM-style (pricing, networks, AI automation)
- **Questions asked:**
  1. Intro - 7.5/10 - behavioral
  2. Next role, more/less of - 5.5/10 - behavioral
  3. Have you owned a P&L? - 5/10 - behavioral
  4. Pricing decisions and result - 4.7/10 - execution
  5. Fair price without outcomes / willingness to pay - 6, 6.5/10 - execution
  6. Vendor and partner negotiations - 5.5/10 - behavioral
  7. Model launch readiness - 5.5/10 - execution
  8. Customer value vs business goals - 5.7/10 - behavioral
  9. Candidate questions - 6.5/10
- **Overall assessment:** weak-to-adequate (5.5/10)
- **Outcome:** **Rejected 2026-12-04.**
- **Signals:** Probed pricing x3 and vendors x3; accepted the ML answer quickly; said "I'm way over the time."
- **Key improvement:** Lead GM-type roles with the Keystone pivot (pricing, add-on, ARR); under 120 s; use canonical 99/25 fraud numbers.
- **Next round prediction:** None (rejected).
- **Full debrief:** `interview-debriefs/2026-12-03-*.md`

### 2026-11-27 - BrightHire (Zoom) - Principal Product Manager - Recruiter screen
- **Interviewer:** Andres Cabezas
- **Format:** Recruiter screen: research, background, logistics, comp
- **Questions asked:**
  1. What do you know about BrightHire? - 8.5/10 - culture fit
  2. Tell me about yourself - 8/10 - behavioral
  3. Why this opportunity - 7.5/10 - behavioral
  4. Responsibilities you want - 5/10 - behavioral
  5. Amazon, first role and last role - 6.5, 7/10 - behavioral
  6. Keystone zero-to-one - 6.5/10 - behavioral
  7. Sales and GTM collaboration - 5.5/10 - behavioral
  8. Compensation expectation - 4/10 - comp
- **Overall assessment:** adequate-to-strong (7/10)
- **Outcome:** No response yet (promised 12/1).
- **Signals:** "You really did the homework"; concrete next steps with CEO or head of engineering.
- **Key improvement:** Give a number for comp; keep Keystone numbers canonical (6 → 4).
- **Next round prediction:** First call with Ben (CEO) or Will (head of engineering), then the new head of product.
- **Full debrief:** `interview-debriefs/2026-11-27-*.md`

### 2026-11-17 - Stripe - Product Manager, Radar - Hiring-manager screen
- **Interviewer:** Kadry (Radar product lead)
- **Format:** Behavioral, two stories plus role discussion
- **Questions asked:**
  1. Intro - 7/10 - behavioral
  2. How much do you know about Radar? - 3/10 - culture fit
  3. Which of the three roles speaks to you? - 2/10 (never answered)
  4. Simplified a complex system (TRACE) - 6/10 - behavioral
  5. Alternatives and root cause (follow-up) - 4.5/10
  6. Role vs data science (follow-up) - 6.5/10
  7. Problem nobody wanted (MLOps, SR 11-7) - 6/10 - behavioral
  8. Candidate questions - 6.5/10
- **Overall assessment:** adequate (5.5/10)
- **Outcome:** Stripe went with stronger candidates for Radar, then offered Radar Disputes.
- **Signals:** Three interruptions on Q4; positive on the problem, concerned about the missing point of view.
- **Key improvement:** Know the product; pick a role in the first 5 minutes; rebuild TRACE in decisions.
- **Next round prediction:** Virtual loop if advanced.
- **Full debrief:** `interview-debriefs/2026-11-17-*.md`

### 2026-11-06 - Stripe - Product Manager, Radar - Round 1 (Product Sense)
- **Interviewer:** Brendan (PM, Payments)
- **Format:** Favorite-product discussion plus a case (Maps for hikers)
- **Questions asked:**
  1. Who is Maps built for? - 7.5/10 - product sense
  2. What's different about Maps? - 6.5/10
  3. Like and dislike - 6.5/10
  4. How would you improve it? - 6.5-7/10
  5. Hiker case: goal, segments, pain points, prioritization - 7.5-8/10
  6. Hiker case: solutions - 6.5/10
  7. Hiker case: metrics - 6.5/10
- **Overall assessment:** strong (7.5/10)
- **Outcome:** Passed. Feedback: strong users-first, structured; needs more novel solutions.
- **Signals:** Few probes; praised structure.
- **Key improvement:** Include one non-obvious solution; time-box the steps.
- **Next round prediction:** Hiring-manager screen on three competencies: Stay Curious, Craft and Beauty, AI Fluency.
- **Full debrief:** `interview-debriefs/2026-11-06-*.md`

### 2026-10-29 - Plaid - Staff PM, AI & Data Foundations - Recruiter screen
- **Interviewer:** Fernando Parada
- **Format:** Recruiter screen: TMAY, platform story, logistics, comp
- **Questions asked:**
  1. Familiarity with Plaid - 3/10 - culture fit
  2. Tell me about yourself - 7.5/10 - behavioral
  3. Platform or product you built recently - 7.5/10 - execution
  4. Why consider a move now - 5/10 - behavioral
  5. What wouldn't have gone as well with another PM - 6.5/10 - behavioral
  6. Candidate questions - 6/10
- **Overall assessment:** adequate (6/10)
- **Outcome:** Rejected 2026-11-04 after the Head of Data reviewed your resume.
- **Signals:** Clear process; no concern stated.
- **Key improvement:** Learn the company before the call; platform-flavored resume.
- **Next round prediction:** Hiring-manager interview if the Head of Data approved.
- **Full debrief:** `interview-debriefs/2026-10-29-*.md`

### 2026-10-28 - ITpipes (via Prime Team Partners) - Senior Product Manager - Recruiter intake
- **Interviewer:** Michael Gruenwald
- **Format:** Staffing-firm intake: fit, commute, comp
- **Questions asked:**
  1. Apply if the other offer falls through? - 6.5/10
  2. Why exploring / is Keystone being bought? - 3.5/10 - behavioral
  3. Commute - 7/10
  4. Comp capped at $195K base - 2/10 - comp
  5. Candidate question: skills they want - 7/10
- **Overall assessment:** weak (4.5/10)
- **Outcome:** Dropped; the role was likely going to another candidate.
- **Signals:** He opened with "we might have missed the boat."
- **Key improvement:** Never accept a number below your floor; use the restructuring line.
- **Next round prediction:** Interview with the head of product if the other candidate declined.
- **Full debrief:** `interview-debriefs/2026-10-28-*.md`

### 2026-10-27 - Coinbase - Group PM, Infrastructure - Recruiter screen
- **Interviewer:** Aga Weston-Ball
- **Format:** Recruiter screen (transcript partial: first 3 minutes lost, ends mid-answer)
- **Questions asked:**
  1. Which role speaks to you (core vs developer infra)? - 7.5/10 - role fit
  2. Data scientists vs engineers as users - 7/10
  3. How did you measure the CI/CD automation? - 4/10 - execution
- **Overall assessment:** adequate-to-strong (6.5/10)
- **Outcome:** Role filled by another candidate (11/13). Not a performance rejection.
- **Signals:** Probed numbers twice; sent NDA and ID verification.
- **Key improvement:** Have the deployment-time number on tap (-40%, 100+ models).
- **Next round prediction:** Hiring-manager interview with the VP.
- **Full debrief:** `interview-debriefs/2026-10-27-*.md`

### 2026-10-26 - Stripe - Product Manager, Radar (2 roles) - Recruiter screen
- **Interviewer:** Colleen Barnes
- **Format:** Recruiter screen: background, technical complexity, process, level
- **Questions asked:**
  1. Last two years and fit - 7.5/10 - behavioral (TMAY)
  2. Technical complexity decisions - 6.5/10 - technical
  3. Looking for in next role - 5.5/10 - behavioral
  4. Familiar with Radar? - 3.5/10 - culture fit
  5. How did you save $18M? - 8/10 - execution
  6. Actively interviewing? - 6.5/10
  7. Work authorization - 8/10
  8. Candidate questions (level, L3/L4) - 7.5/10
- **Overall assessment:** strong (7/10)
- **Outcome:** Advanced to Product Sense.
- **Signals:** Positive: "definitely a fit," on the L3/L4 cusp.
- **Key improvement:** Know Radar; fix 6 → 4 months.
- **Next round prediction:** Product Sense.
- **Full debrief:** `interview-debriefs/2026-10-26-*.md`

### 2026-10-12 - Count - Head of Product - Round 2
- **Interviewer:** Chris Smith, co-founder (acting CTO; ex-Amazon, ex-Meta)
- **Format:** Founder interview: prioritization, engineering process, technical troubleshooting
- **Questions asked:**
  1. Current role and what you want next - Score: 7/10 - Type: behavioral (TMAY)
  2. How do you think about priorities? - Score: 8/10 - Type: execution
  3. How do you work with engineers / what's your process? - Score: 6/10 - Type: execution
  4. First 30–60 days owning the whole product - Score: 4.5/10 - Type: execution
  5. Prioritizing inbound from clients, partners, support, QA, sales - Score: 5.5/10 - Type: execution
  6. Diagnose a payment API failing for 5% of users - Score: 5/10 - Type: technical
  7. Candidate questions - Score: 8/10
- **Overall assessment:** adequate-to-strong (6.5/10). Interviewer: "your answers were phenomenal."
- **Outcome:** **Rejected 2026-10-13** (via recruiter Albert Squiers), the day after this round. No feedback yet (requested 2026-10-15). Lesson: positive in-room signals ("phenomenal") didn't predict the outcome; the weaker answers (30–60 days 4.5, intake process 5.5, troubleshooting 5) were on the exact problems Chris said the role exists to solve.
- **Signals:** Probed prioritization and intake process hardest (that's the job). Sold the company (runway, revenue doubling, IPO).
- **Key improvement:** Tailor plans to the company's stated problems; on incidents, segment and mitigate first.
- **Next round prediction:** Offer or final round with both founders; possible backlog/90-day take-home. Check comp against your floor first (seed-stage).

### 2026-10-05 - Count - Head of Product - Round 1
- **Interviewer:** Derek Harn, COO and co-founder
- **Format:** Founder screen: background, speed, leadership
- **Questions asked:**
  1. Background and what you're looking for - Score: 5.5/10 - Type: behavioral (TMAY)
  2. Experience in a fast-moving startup - Score: 4.5/10 - Type: behavioral
  3. Customer request vs. planned roadmap - Score: 7/10 - Type: execution
  4. Leadership style / aligning the team - Score: 4.5/10 - Type: behavioral
  5. Handling an underperformer (+ example) - Score: 5/10 - Type: behavioral
  6. How you got into this space / technical background - Score: 6/10 - Type: behavioral
  7. Where in 5–10 years - Score: 4.5/10 - Type: culture fit
- **Overall assessment:** adequate (5.5/10). Advanced.
- **Signals:** Probed speed and deciding with incomplete data (3 questions); wanted examples, not principles.
- **Key improvement:** Tell stories, not mechanics. Bring in the Amazon B2B payments background.
- **Next round prediction:** Co-founder Chris on prioritization and technical judgment (confirmed).

### 2026-09-28 - Ascerta - Principal Product Manager - AI Startup - Round 1
- **Interviewer:** Darren Hogben, recruiter
- **Format:** Screen: fit, AI agent deep dive, hardest problem
- **Questions asked (inferred; interviewer audio missing):**
  1. Background and fit - Score: 6.5/10 - Type: behavioral
  2. Agentic product you built - Score: 7/10 - Type: technical / AI
  3. Hardest customer problem - Score: 7/10 - Type: behavioral (0→1)
  4. Explainability follow-up - Score: 7/10 - Type: technical / AI
  5. Customer engagement - Score: 7/10 - Type: behavioral
- **Overall assessment:** adequate (7/10, low confidence)
- **Signals:** Not enough audio.
- **Key improvement:** Metric discipline: said 6 → 2 months (canonical 6 → 4) and ">80% adopted" (canonical 70%).
- **Outcome:** Pending. The recruiter said the team hasn't reviewed the recording yet.
- **Next round prediction:** Unknown. Expect deep dives on AI unit economics (K14).

### 2026-09-28 - LawnStarter - Principal PM, Service Experience - Round 1 (recruiter screen)
- **Interviewer:** Kate Acuzar, recruiter
- **Format:** Recruiter screen with AI product depth
- **Questions asked:**
  1. Where are you in your career / fit - Score: 5/10 - Type: behavioral (TMAY)
  2. Product superpowers + example - Score: 6/10 - Type: behavioral
  3. Area to improve - Score: 4/10 - Type: behavioral (weakness)
  4. AI product shipped: good enough to ship, impact - Score: 7/10 - Type: technical / AI
  5. Quality slip example - Score: 8/10 - Type: technical / AI
  6. AI decision with unclear trade-offs - Score: 6/10 - Type: behavioral (trade-off)
  7. Building an AI-native product org - Score: 5/10 - Type: product strategy
  8. Changed a leader's mind with evidence - Score: 6/10 - Type: behavioral
  9. Reasons for last 3 moves - Score: 5/10 - Type: behavioral
  10. References + rating - Score: 7/10 - Type: logistics
  11. Comp expectations - Score: 5/10 - Type: comp
  12. Sponsorship - Score: 10/10 - Type: logistics
- **Overall assessment:** adequate (6/10). Endorsed to the hiring manager, then **rejected** at hiring-manager review. No feedback given. Possible factors from the transcript (hypotheses, not stated reasons): long answers, a weak weakness answer (4/10), and an AI-native org answer framed around cutting engineers.
- **Signals:** 4 AI-quality questions (the role is eval infrastructure). Possible resume mismatch on Kate's side.
- **Key improvement:** State launch gates; answer the weakness question with your prepared answer; keep answers under 200 words.
- **Next round prediction:** CEO Steve chronological walkthrough → leadership competency loop → references.

### ~2024 - Stripe - PM (role not recorded) - initial screening, rejected
- **Source:** "Stripe Behavioral Interview preparation.docx" in Drive (last modified 2024-06-12), section "Stripe feedback call". Logged 2026-10-24.
- **Rounds:** recruiter prep call, then the initial screening: Product Sense and a behavioral (Users First) interview.
- **Feedback from Stripe:**
  - *Product Sense:* needed a clearer framework for which users to prioritize; didn't distinguish types of users and types of restaurants (the case was restaurant-focused); lacked novel solutions.
  - *Users First:* struggled to articulate goals; took a while to synthesize notes, but showed ability to go deep; OK signal on serving internal stakeholders and partners, but wanted more examples with **external** users; explained well.
- **Outcome:** rejected after the initial screening (Product Sense + behavioral), confirmed by user 2026-10-24. Role not recorded.
- **Implications for the 2026 Radar process:** lead with external-user stories (SPORT/MOQ sellers, PBI business customers, Keystone enterprise clients, SPORT APIs for outside developers) over internal-platform ones; open product answers by naming the user segments and how you'll prioritize them, then state the goal before solutions. Expect "Have you interviewed with us before?" and have the re-application answer ready.

### Mock Session — Recruiter screen (Stripe Radar, question by question) — 2026-10-26
Questions: 9 (8 + bonus end-to-end story; several rewritten mid-session) | Avg Score (best attempt): 6.4/10
| Question | Structure | Specificity | Skill Demo | Overall |
|----------|-----------|-------------|------------|---------|
| Q1: Tell me about yourself | 8 | 6 | 6 | 6 |
| Q2: Why Stripe | 8 | 4 | 5 | 4 |
| Q3: Why are you looking | 8 | 7 | 7 | 7 (8 polished) |
| Q4: Level | 8 | 6 | 7 | 6 spoken / 9 written |
| Q5: Compensation (4 runs: 5, 5, 8, 5) | 8 | 8 | 9 | 8 |
| Q6: Weakness | 9 | 8 | 8 | 8 |
| Q7: What's changed since 2024 | 8 | 7 | 9 | 7 |
| Q8: Which role | 8 | 4 | 7 | 4 |
| Bonus: end-to-end fraud STAR (4 → 7 → 8) | 9 | 8 | 9 | 8 |
Patterns: Judgment and decisions come through strongly (precision trade-off, planners first, holding L4 and past pay). Numbers drift off-script: fraud result said as $15M ×2 and $8M before landing on $18M; "exposure" said as "losses"; 600% said as 200%; "SVP-level goals" and "entire Payments org" crept back. Hedging in comp ("I believe," "per my understanding," "I was hoping"). Scripted comp answers scored 8; improvised scored 5.

### Mock Session — Recruiter screen (Stripe Radar, full end-to-end call) — 2026-10-26
Questions: 12 | Avg Score: 6.5/10
| Question | Structure | Specificity | Skill Demo | Overall |
|----------|-----------|-------------|------------|---------|
| Q1: Background (TMAY) | 8 | 7 | 7 | 7 |
| Q2: Why Stripe | 8 | 5 | 5 | 5 |
| Q3: Why are you looking | 6 | 4 | 5 | 4 |
| Q4: Still at Keystone? | — | — | — | 1 → 8 after correction |
| Q5: Level | 8 | 6 | 7 | 6 |
| Q6: Comp (ask + range) | 8 | 7 | 7 | 7 |
| Q7: Which role | 8 | 5 | 6 | 5 |
| Q8: Past pay | 8 | 8 | 8 | 8 |
| Q9: Logistics | 8 | 8 | 8 | 8 |
| Q10: Candidate questions | 7 | 8 | 7 | 7 |
| Q11: Built the models? | 9 | 9 | 9 | 9 |
Patterns: Answers rewritten earlier in the day reverted under live flow (Why looking back to "at scale like Amazon"; level back to "S-team level goals"). New paraphrase slips: "$8 billion credit business," "500 customers," "drove $18M of fraud losses." First said "still working at Keystone" (left March 2026); corrected to the true answer. Strengths: calm, warm, honest, firm on level and past pay, clear model-ownership answer. Asked about the process right after the recruiter explained it.
