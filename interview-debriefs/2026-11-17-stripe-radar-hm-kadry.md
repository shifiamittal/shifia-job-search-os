# Interview Debrief - Stripe, Product Manager Radar - Hiring-manager screen
Date: 2026-11-17 · Interviewer: Kadry (Product lead, Radar) · 44 min · Source: Otter transcript
Overall Score: **5.5/10** · Outcome: Stripe went with stronger candidates for the Radar roles, then offered the Radar Disputes role (12/3 screen).
The earlier prep-folder debrief (`interview-prep/2026-11-17-stripe-radar-hm-debrief.md`) holds the ranked-misses list; this file adds the Three Laws grades and rewrites.

## Questions & Grades

### Q1: Intro ("tell me about yourself") · ~91 s
**Law 1: 7 · Law 2: 8 · Law 3: 6 → 7/10.** Keystone $7.5M ARR, Amazon $71M and $18M all correct. Did not tie to any of the three Radar roles or name a gap.

### Q2: "How much do you know about Radar?" · ~50 s
**Type:** company knowledge · **Law 1: 5 · Law 2: 2 · Law 3: 3 → 3/10 (below 4: recovery)**
You described "fraud prevention ... the API centric role." Kadry: "abuse prevention, not fraud prevention, not typical payment fraud." You named no Radar feature.
**Rewrite (~60 words):** "I know Radar scores payments with ML and lets merchants add rules and pick a protection tier. I haven't used it as a merchant. From the three roles you described, the one that matches my work most closely is account and policy abuse, because at Amazon Business I caught fraud at registration, before any order." **[VERIFY Radar facts first.]**

### Q3: (He described three roles and asked which one speaks to you and why) · never answered
**Type:** culture fit / role fit · **Law 1: 1 · Law 2: 1 · Law 3: 3 → 2/10 (below 4: recovery)**
You said "we can leave questions towards the end." You never returned to it, even when he gave 6-12 month goals for all three.
**Rewrite (~85 words):** "The abuse-prevention role speaks to me most. At Amazon Business, fraud rings used bots to register thousands of business accounts, and checkout controls couldn't see them, so I built a fraud score at registration and added behavioral and IP signals. That's the shift you described: fraud moving upstream into account and policy abuse. I'd like to learn which abuse patterns hit AI companies hardest, because that's where the zero-to-one work is." (A21; no unverified numbers)

### Q4: "A time you simplified a highly complex system" (TRACE, shipping cost) · ~354 s
**Law 1: 5 · Law 2: 7 · Law 3: 6 → 6/10**
Strong content (50+ cost drivers, 14 data sources, package cost to item cost, explaining change in cost instead of totals, primary vs secondary drivers, 3-4 actions for the seller). Problems: the one-line problem statement came late (he interrupted "what's the difference between item and package cost?"), and the simplification itself came last.
**Numbers:** "30,000 sellers" and "one and a half years" are not in your TRACE fact sheet **[UNVERIFIED]**. $40M is canonical.

### Q4a: "What was the before experience? What led you to believe attribution was the root cause? What alternatives did you consider?" · ~115 s
**Law 1: 5 · Law 2: 4 · Law 3: 5 → 4.5/10.** You answered the before-state (siloed teams) but never named one alternative.
### Q4b: "What was your role vs the data scientists'?" · ~155 s · **6.5/10.** Good split of roles, and the 15-vs-24-month data call is a strong detail.

### Q5: "A problem nobody else wanted to take on" (MLOps governance, SR 11-7) · ~371 s
**Law 1: 5 · Law 2: 6 · Law 3: 7 → 6/10**
Good motive (nobody wanted regulated, technical work), good action (read SR 11-7; monitoring first because setup took 4 weeks per model; versioning and inventory). Over six minutes, and the outcome never said what 4 weeks dropped to. "Millions of dollars" is vague.
### Q5a: "Impact of not solving it?" (~53 s, 7/10) and "Was it 0-to-1 or partial?" (~77 s, 7/10). Both crisp.

### Your questions (6-12 month goals, AI in the roles, traits of a successful PM) · **6.5/10**
Good questions; no closing statement of fit.

## Interviewer Signals
- **Probed hardest:** Q4. Three clarifying interruptions in about six minutes (item vs package, alternatives, root cause). Interpretation: your setup was unclear, not that he doubted the project.
- **Concern:** the Radar knowledge gap and "which role" non-answer read as no point of view.
- **Positive:** "very interesting problem ... if we had time I'd have wanted to learn more" (twice). He volunteered the AI/agentic investigation angle and his email.
- **Missed opening:** he said agentic operations can investigate fraud root causes for the user; that is your Keystone agent story.

## Action Items
1. [x] Debrief recorded. 
2. [ ] Rebuild the TRACE answer: 1-sentence problem, 1-sentence simplification, then decisions (see library).
3. [ ] Confirm the TRACE numbers ("30,000 sellers", timeframe) before using again.
4. [ ] In every HM call, pick a role in the first 5 minutes.
