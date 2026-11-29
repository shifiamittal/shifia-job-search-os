# Credit product prep: Amazon Business PBI 2.0 (for the Stripe Disputes HM interview)

Built 2026-11-29 from `interview-prep/2026-11-11-pbi-2-0-fact-sheet.md` (the full reference, with 14 prepared follow-ups), your library (A1-A7, A14) and your Drive story bank. This is the short version: what to say, what not to say, and how it connects to disputes. Use it as a backup for C3 (established process), and as your main evidence for trade-offs, economic reasoning and business ownership.

---
## 1. Hook, problem and stakes
**Hook (10 words):** "Missing bureau data didn't mean not creditworthy; we rebuilt underwriting."
- Amazon Business's Pay by Invoice gave businesses credit on invoice. SMBs were about **60% of spend**, but only **4% were approved**.
- Underwriting leaned on credit-bureau data that did not exist for about **60% of SMBs**, and the minimum credit line was **$10,000**.
- About **100K SMBs a year** left, about **3% of annual sales (GMS)**. Only about 1% of approved customers accepted offers.
- You owned the goal (an S-team goal): extend credit to more SMBs **without sacrificing profit**. Say "I owned an S-team goal," not "SVP-level goals."

## 2. The decisions (chose X over Y because Z)
1. **Underwriting on Amazon's own purchase and payment data, not bureau records.** Manual reviews showed many declined businesses were creditworthy. Built with Credit Science; trained on 15 months of data and validated on 3 unseen months.
2. **Economic profit over approval rate.** Approval counts yeses; economic profit is extra spend minus losses. You picked the cut-off where economic profit was highest.
3. **Layered risk, not one control:** minimum line cut from $10,000 to **$1,000**; lower limits for riskier customers, raised with history; high-loss categories restricted; **one day past due triggers suspension**; fraud checks first.
4. **Batch customer assessment plus a live eligibility check, not a real-time model.** Creditworthiness changes slowly; what must be fresh is transaction eligibility. Launched about **3 months sooner**; wallet, payment-mix and return-history data deferred.
5. **Add safer enterprise customers.** Data Science's simulation showed loss on the riskier SMBs. You proposed adding enterprise customers declined for non-risk reasons (e.g., newly incorporated). The updated simulation showed about **6-8% lower potential loss**. Engineering built the extra integrations.
6. **Concept test before building.** 20-30 potential customers gave a lukewarm response because they couldn't plan purchases without knowing eligibility, so you added **monthly eligibility** visibility.

## 3. Results (use exactly)
- Approvals **4% to 15%**; **50K+ customers** (not 250K); **$71 million incremental spend**, about 1% of revenue; **economic profit above zero**.
- No credit losses after full launch (library wording; confirm before saying it).
- Adoption gap: only about 5% of approved smaller customers actively used the credit; personalization and onboarding work followed ($15M from personalization; onboarding abandonment down 50%).

## 4. Link to disputes (say one of these, not all)
- **Same decision shape:** a wrong approval costs a loss; a wrong decline costs a customer. In disputes, a wrong refund gives away a good sale; a wrong fight loses time and revenue. "Put a cost on each mistake, then layer the controls."
- **Economic profit as the decision rule:** "Refund or fight based on expected recovered revenue net of cost, not on win rate alone." This is your closest P&L-style evidence.
- **Decide what must be fresh:** credit eligibility needed a live check, the customer risk score could be batch. In disputes, deflection alerts have a short window, while evidence preparation can be batch.
- **Layered controls so no single one has to be perfect:** model, then category rules, then fraud checks.

## 5. Alternatives considered (say two)
- Keep bureau-led underwriting with the $10,000 line: rejected, missing bureau data is not the same as risky.
- Maximize approvals: rejected, approval alone raises losses.
- Third party, multiple bureaus, or category-based credit like Affirm: you chose in-house for the long-term capability, with a phased rollout to limit loss (you had limited time to analyze third parties; say so).
- Real-time underwriting model: rejected for V1, batch plus live eligibility launched about 3 months sooner.

## 6. Where to use it
| Question | How |
|---|---|
| C3 backup (established process to something new) | Spoken version below |
| Trade-offs, risk versus growth | Decisions 2, 3, 4 |
| Business ownership, P&L-adjacent | Economic profit and the S-team goal |
| Incomplete data | Controlled rollout, concept test, layered limits |
| Technical fluency | Batch plus live eligibility, checkout API (backward-compatible REST versioning) |

## 7. Short follow-up answers
- **How did the credit decision work at checkout?** "We assessed the customer before checkout, so checkout only looked up that result and checked whether this purchase was allowed, such as whether the category was excluded. I chose that over live scoring because creditworthiness changes slowly. It was simpler and launched about three months sooner."
- **Why economic profit?** "Approval rate counts yeses, but each yes can make or lose money. Economic profit is extra spend minus losses, so I picked the cut-off where it was highest."
- **How did you limit risk?** "In layers: lower limits for riskier customers, blocked high-loss categories, suspension a day past due, and fraud checks first."
- **How did you know Amazon data could predict repayment?** "Manual reviews of declined customers, then a model trained on 15 months and tested on 3 unseen months, then a 5% launch before scaling."
- **What metrics did you track?** "Approvals, activation, incremental spend and payments even one day late, at each rollout stage. I checked repayment every three months."
- **Your role versus Data Science?** "Data Science built and validated the models. I defined the problem, pushed economic profit over approvals, proposed the enterprise customers, and aligned science, engineering, legal and leadership."
- **Fairness and regulation?** "The model used business-level data only. Owners' personal attributes and ZIP code were excluded, declined applicants got reasons, and Legal approved the model. I didn't run a fair-lending review; Amazon had its own practice."
- **What would you do differently?** "Checkout rules looked only at the cart, not a customer's own history with similar purchases, so I'd bring real-time cart-level checks forward."

## 8. Numbers and wording to keep straight
| Item | Say | Don't say |
|---|---|---|
| Customers | 50K+ | 250K |
| $71M | incremental **spend** | incremental revenue |
| Approval | 4% to 15% | 10% increase |
| Loss story | pre-launch simulation by Data Science, about 6-8% lower | a launch miss; "I hadn't validated the economics"; actual 5% launch losses (you have no data) |
| Min credit line | $10,000 to $1,000 | other figures |
| Rollout stages | "5% first, then phased" | any specific sequence (sources conflict) |
| Old figures | none | 1M customers, $7B GMS, $40B ambition, 25% incremental customers |

## 9. Spoken version, C3 backup (about 215 words)
> At Amazon Business, Pay by Invoice extended credit with a $10,000 minimum line and relied on bureau data, which didn't exist for about 60% of SMBs. Only 4% were approved, and we were losing about 3% of annual sales as customers left for lack of credit. I owned the goal to extend credit to more SMBs without sacrificing profit. Manual reviews showed many declined businesses were creditworthy, so I challenged the idea that credit history was the only basis. Three decisions.
>
> First, with Credit Science, I rebuilt underwriting on Amazon's own purchase and payment data instead of bureau records.
>
> Second, I optimized for economic profit, not approvals, and layered the risk: a $1,000 minimum line, lower limits for riskier businesses, restricted high-loss categories, and suspension a day past due.
>
> Third, I assessed customers in batch and checked eligibility live at checkout, instead of building a real-time model. It launched about three months sooner.
>
> Approvals went from 4% to 15%, reaching more than 50,000 customers and $71 million in incremental spend, with positive economic profit.
>
> **Learning:** Reinventing a process means challenging its assumptions while keeping the safeguards that made it necessary.

## 10. Open items only you can fill
- How you recruited the 20-30 customers and what one said (O13).
- What was new versus PBI 1.0 beyond underwriting and checkout (O11).
- Confirm "no credit losses after full launch" and the production model wording before using either.
