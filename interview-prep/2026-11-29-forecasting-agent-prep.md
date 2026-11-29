# Forecasting Agent prep (AI fluency, C7 and C8) for the Stripe Disputes HM interview

Built 2026-11-29 from your library (K2-K5, K11, K14), your Drive story bank (C7 and C8 sections) and the existing follow-up file `interview-prep/2026-11-14-c7-forecast-agent-follow-ups.md`. Use this for AI fluency, hands-off automation, evals, and any "when should automation hand back to a human" question. Short version first; the follow-up file has the long answers.

---
## 1. Hook, problem and stakes
**Hook (10 words):** "Our forecasts were accurate, but planners still spent four hours daily."
- The forecasting platform was about **20% more accurate than the client's incumbent tool**, yet planners spent about **4 hours a day** reviewing thousands of forecasts, investigating exceptions and deciding what to do.
- Stakes: slow diagnosis delayed weekly planning; the client carried about **$5M of overstock**; losing the flagship client meant losing the reference case for enterprise sales; support wouldn't scale across clients.
- Reframe: the problem moved from **accuracy to actionability**. A prediction system had to become a decision system.

## 2. The decisions (chose X over Y because Z)
1. **Where to use AI.** Exception *detection* followed repeatable criteria, so I kept it **rules-based**. *Diagnosing* them needs hypotheses, several datasets and business context, so I used an **agent** there instead of ever-more-complex rules.
2. **How much autonomy.** An early version acted on mid-confidence reversible actions, and **60% were reversed**, because it couldn't show convincing evidence. I reset to **three tiers**: Tier 1 autonomous (low-risk, reversible, above a confidence threshold); Tier 2 recommend-and-approve with pre-filled evidence; Tier 3 surface-only. Rule: **"an accurate action is not the same as an acceptable action."**
3. **How to evaluate.** Reference cases scored against an **expert baseline** (including unsafe actions); automated checks (tool success, data freshness, citations, policy compliance); an **LLM judge for grounding**; expert rubric scoring; **shadow mode** with planners; launch gates: **over 70% acceptance**, expert quality above 8/10, no direct forecast changes. After launch: adoption, edits, rejection reasons, tool failures, cost per accepted recommendation, sampled traces.
- Design details you can go deep on: guardrails in the tool definitions, not the prompts; a fixed diagnosis order (data, features, model, external signals); a ReAct loop chosen for auditability (Plan-and-Execute, ReWOO and Reflexion considered); a RAG memory of past incidents and overrides; the LLM-judge runs off the critical path.

## 3. Results (use exactly)
- Planner effort **4 hrs/day to 4 hrs/week**.
- **70% of recommendations accepted at launch** (this is the only recommendation-acceptance number; **never say ">80%"**).
- **Action acceptance 30% to 80%** after the tiered-autonomy redesign (a different metric; name it if you use it).
- Overstock **$5M to $2M** (a further outcome; the override rate 50% to 20% is cumulative across all interventions, so say "with subsequent improvements").
- Cost: routing simple cases to a cheaper model and ambiguous ones to a stronger one cut run cost about **30%** (library, confirmed 2026-10-15). **Your Drive doc says 40%, so use 30%.**

## 4. The production failure (your best "AI went wrong" story, K5)
- Adoption at one retailer fell **70% to 50%** over four weekly cycles.
- Traces showed the retailer had **moved its warehouse**. Shipments fell while orders stayed stable, so the agent read it as unmet demand and confidently recommended raising the forecast. It lacked the location information, and **it didn't escalate**, even though it had been told to when evidence was insufficient.
- Fixes: added the location data, tightened the guardrail so it escalates when critical context is missing, and added the case to regression testing. Adoption recovered to about **70%**.
- Learning: **telling an agent to recognize uncertainty isn't enough; test that it actually does** across realistic failure cases.

## 5. Link to disputes (use these)
| Your Forecasting Agent idea | Disputes equivalent |
|---|---|
| Rules for detection, AI for diagnosis | Rules for eligibility (deadlines, reason codes); AI to compile and tailor evidence |
| Three autonomy tiers | Hands-off disputes: auto-act on high-confidence cases, recommend-and-approve the middle, surface the rest |
| Acceptance rate as a launch gate | Merchant acceptance of recommended evidence or refunds; win rate |
| Abstention when context is missing | Don't submit evidence you can't ground in transaction data; escalate to the merchant |
| LLM judge for grounding | Check that every claim in evidence traces to a transaction record |
| Cost per accepted recommendation, model routing | Cost per dispute case; cheap model for clear cases, stronger model for ambiguous ones |
| Guardrails in tools, not prompts | Hard limits (amounts, categories) built into the action tools |
Best one-liner: **"For hands-off disputes, I'd start where I started with the agent: automate the highest-confidence cases, require approval for the middle, and test that the system knows when it doesn't know."**

## 6. Spoken version, C7 (about 230 words)
> At Keystone, I'd launched a forecasting platform about 20% more accurate than the client's incumbent tool, but planners still spent about four hours a day reviewing thousands of forecasts, investigating exceptions and deciding what to do. Slow diagnosis delayed weekly planning, and the client carried about $5 million of overstock. I made three decisions.
>
> First, where to use AI. Spotting exceptions followed repeatable criteria, so I kept it rules-based. Diagnosing them takes hypotheses, several datasets and business context, so I used an agent there.
>
> Second, how much autonomy. Early on, the agent acted on mid-confidence reversible actions, and 60% were reversed. I reset to three tiers: autonomous for low-risk, reversible actions; recommend-and-approve with evidence for the rest; and surface-only for the riskiest. My rule: an accurate action isn't the same as an acceptable one.
>
> Third, how to evaluate. I used reference cases against an expert baseline, automated checks, an LLM judge for grounding, and expert scoring, then shadow mode with planners. I required 70% acceptance before launch.
>
> Planner time fell from four hours a day to four hours a week, 70% of recommendations were accepted at launch, and action acceptance rose from 30% to 80% after the tiering.
>
> **Learning:** A plausible recommendation can still be wrong, so you evaluate before launch and keep watching after.

## 7. Quality-slip answer (about 120 words, for "an AI feature that didn't work")
> After launch, recommendation adoption at one retailer fell from 70% to 50% over four weekly cycles. I read the rejected recommendations and the agent's traces. The retailer had moved its warehouse, so shipments dropped while orders stayed stable. The agent read that as unmet demand and confidently told planners to raise the forecast. It lacked the location data, and it didn't escalate, even though I'd instructed it to when evidence was thin. I added the data, tightened the guardrail, and put the case into regression testing. Adoption recovered to about 70%. What I took from it: telling an agent to recognize uncertainty isn't enough. You have to test that it does.

## 8. C8: how you use AI day to day (needs your words)
Your Drive draft has three workflows. What I can confirm from your records:
- **Discovery:** using AI to learn hierarchical forecasting, and why orders better reflect demand than shipments.
- **Prototyping:** an agent prototype you built in Codex showed over 70% of recommendations adopted, which won leadership's agreement to swap two months of accuracy work for the agent. This is a good, concrete example.
- **Your own work:** this Job Search OS (discovery, fit scoring, drafts you review before sending). Your library says it uses deterministic discovery for coverage and AI for evaluation, with 100% recall on benchmark sets.
- **HAT-AI:** recorded as a Keystone assistant for roadmap reporting, newsletters and knowledge discovery; 15 finance products, **30 partners**, about 120 hours a week saved. The library says it has no detail yet, so don't tell it as a story unless you can discuss it for five minutes.
- **Still needed from you:** one time AI was wrong in your own use, and what you checked.

## 9. Likely follow-ups, short answers
- **Why an agent, not more rules?** "Detection followed repeatable criteria, so rules fit. Diagnosis needed hypotheses across several datasets and business context, which rules can't cover without becoming unmanageable."
- **How do you evaluate an agent?** "Before launch: reference cases against an expert baseline, automated checks, an LLM judge for grounding, and expert scoring, then shadow mode with a 70% acceptance gate. After launch: adoption, edits, rejection reasons, tool failures and cost per accepted recommendation."
- **Why not full autonomy?** "Early mid-confidence reversible actions had 60% reversed. People accept actions they can understand and undo, so I tiered autonomy by risk and reversibility."
- **What are the limits of an LLM judge?** "It checks grounding, not business correctness, so expert scoring stays in the loop, and I sample traces after launch."
- **How did you control cost?** "I compared models on cost, latency and quality, and routed simple cases to a cheaper model and ambiguous ones to a stronger one. That cut run cost about 30% with quality and adoption unchanged, validated in a small pilot."
- **What would you do differently?** "Put more weight on missing-context and abstention cases in the early evals, and measure whether the agent had enough evidence to recommend at all." (Documented in your C7 follow-ups.)
- **Fuller answers:** `interview-prep/2026-11-14-c7-forecast-agent-follow-ups.md`.

## 10. Numbers and wording to keep straight
| Item | Say | Don't say |
|---|---|---|
| Recommendation acceptance | 70% at launch | ">80% adopted" |
| Action acceptance | 30% to 80% after tiering | mixing it with the 70% |
| Planner effort | 4 hrs/day to 4 hrs/week | "saved 4 hours" |
| Platform vs incumbent | about 20% more accurate | "the agent improved accuracy 20%" |
| Run cost | about 30% lower | 40% (Drive doc) |
| Overrides | 50% to 20% "with subsequent improvements" | crediting the agent alone |
| Early pilot | 60% of mid-confidence actions reversed | "launch" results |
| Autonomy | recommend-and-approve for consequential actions | "fully autonomous in production" |
| HAT-AI | 30 partners, about 120 hrs/week | 30 PMs; any detail you can't defend |

## 11. Confirm or supply
- Whether the "$5M overstock" and "$5M to $2M" figures are comfortable to say.
- One time AI was wrong in your own daily use, for C8.
- Your own words for how you check AI output.
