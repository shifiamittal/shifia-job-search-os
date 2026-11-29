# Story cards for the Stripe Disputes HM interview (Mon 2026-11-30)

Built from your Drive doc (C1 fraud story, follow-ups, additional details) and `experience-library.md`. Cards are triggers, not scripts: memorize the bold words, say the rest in your own voice. Target: 2 min max, headline in 30 seconds.

---
## CARD 1: Amazon Business fraud (BFS)
**Use for:** C1 dive into details, C2 unfamiliar domain, C9 murky/nobody owned it, risk-vs-friction, Strengths (single example), Fit point 1.
**Hook (10 words):** "Fraud controls built for consumers were blocking good businesses and missing rings."

**Problem + stakes**
- Exposure grew **sixfold to about $200M** (your detailed notes say $220M; use "about $200M"), net losses about $12M.
- Up to **15% of orders held for manual review**; good customers waited, asked to send documents.
- Checkout controls were built for consumers: big orders and fast buying looked like fraud, but are normal for a business.
- Rings used bots to register businesses at **about 5,000 a week** (5–10% of new US registrations in those weeks).
- You were **new to fraud**; nobody owned the strategy [CONFIRM "nobody owned"].

**Decisions (chose X over Y because Z)**
1. Assess at **registration and through the journey**, not tighten checkout, because signals existed before the first order.
2. Automatic blocks only at a **99% precision target**, accepting lower recall, because a wrong block suspends a real business's credit; kept checkout controls as the backstop.
3. **One shared score** instead of a score for one team, so other payment teams could use it; **six** adopted it.
4. Kept investigating: added behavioral and IP signals when fraudsters started acting like bots (BFS 2.0).

**Result (confirmed 2026-11-28):**
- BFS 1.0: about **$18M** fraud losses avoided; about **60%** of upfront fraud detection; false positives down **35%**; six payment teams adopted it.
- BFS 2.0 (behavioral model): fraudsters caught about **10 days earlier** than buyer-risk systems; upfront detection up about **15% (relative)**.
- Keep them labeled. 70% is the Forecasting Agent's acceptance rate; don't swap it with the 60%.

**Link to disputes (one line):** "Same decision as disputes: when to act automatically, how high to set the bar, and what to leave to the next control."

**Alternatives you considered (say two)**
- Tighten checkout rules: rejected, it adds friction for good businesses and still misses rings that behave normally until they order.
- Block every risky-looking account: rejected, false positives suspend legitimate credit.
- Use only a suspicious-domain list from Buyer Risk Prevention: it caught 2 fraudulent accounts; the score caught 8 more using broader signals.
- Improve existing checkout models: rejected, they judge single transactions; BFS judges the business before any transaction, so the two complement each other.

**How you knew checkout couldn't catch it (pick one data point)**
- 89% of accounts registered within 3 days of their email domain's creation were fraudulent.
- Domains with more than 150 registrations in a month were more than 60% fraud [CONFIRM what the 150 counts].
- 87% of confirmed fraud businesses had 20% or more fraudulent users (the basis for business-level labels).

**What you'd do differently:** replace block-or-allow with graduated responses: block high-confidence, verify medium-risk, allow low-risk.

**Likely follow-ups:** why 99% precision over detection (cost of a wrong block); how you labeled businesses (20% fraudulent-user threshold, excluding the 0–20% band); how you validated (70/15/15 split, random forest with SMOTE, 3-week shadow run); who built what (Data Science built the model, you set the strategy, threshold and rollout).

**Numbers to keep straight (conflicts in your own notes)**
| Claim | Safe wording | Why |
|---|---|---|
| False positives down **35%** | "False positives fell 35%" (confirmed by you 2026-11-28) | Your Drive "Additional details" list says sidelines -35% and false positives -15%; treat that list as outdated and fix it. Be ready for "35% of what, versus what baseline?" |
| Share of upfront fraud detection | "about 60%" (confirmed) | Drive C6 says 70%; ignore it. This is BFS 1.0's share, not a lift. |
| BFS 2.0 detection lift | "about 15%, relative" (confirmed) | Drive notes also say 10-15% and 20%; use 15%. Library says to confirm measured vs launch estimate. |
| Precision / recall | "targeted 99% precision at the 0.95 threshold" | Shadow run at 0.95 showed about 95% precision and 16% recall; library says about 25% recall. If asked, give the shadow numbers. |
| Exposure | "about $200M" | Detailed notes say $220M. |
| $18M | "avoided about $18M in fraud losses" | "Potential" and "avoided" are safer than "saved." |

**Spoken version (about 170 words)**
> At Amazon Business, fraud exposure had grown sixfold to about $200 million, and up to 15% of orders were held for manual review, which delayed good customers. The checkout controls were built for consumers, so big orders and fast buying looked suspicious even though that's normal for a business. Meanwhile, rings were using bots to register thousands of businesses a week. I was new to fraud, so I started with the investigators and the data.
>
> I made three decisions. First, assess businesses at registration and keep assessing, because the signals were there before the first order. Second, block automatically only at a 99% precision target, because a wrong block suspends a real business's credit. I accepted lower recall and kept checkout controls for the rest. Third, build one shared score, so other payment teams could use it. Six did.
>
> We avoided about $18 million in fraud losses, and false positives fell 35%. The score became about 60% of our upfront fraud detection, and a later behavioral model caught fraudsters about 10 days earlier. Disputes face the same decision: when to act automatically, and how high to set the bar.

---
## CARD 2: Keystone, consulting to product, pricing and GTM
**Use for:** C3 backup, C9 pushed boundaries / murky, pricing and monetization, working with Sales/GTM, business ownership, Strengths #1.
**Hook (10 words):** "Consulting lost money; I moved Keystone to a product and priced it."

**Problem + stakes**
- Delivery was consulting. The flagship client paid about **$2M a year** but needed about **7 people** (about $400K each, about $2.8M), so consulting lost money before other costs.
- Each client took **6+ months**, and the client dedicated about 2 people of its own.
- The same science, technology and UX were rebuilt for every client. Customers wanted to try the product before committing; Keystone couldn't grow without adding services headcount.

**Decisions (chose X over Y because Z)**
1. **Product over consulting playbooks**, and **forecasting as the first product**, because it was measurable against incumbent tools and where Keystone's science was strongest. Aligned the CEO and CTO with a strategy and roadmap document.
2. **Managed service in the client's cloud over pure SaaS.** Leadership and investors wanted SaaS for the margins; enterprises had data-residency and environment-control needs. Cost: **one extra month**; it won **two clients** SaaS couldn't serve. Prevented a slide back into consulting by productizing deployment (infrastructure as code, reusable components, upgrade process).
3. **Annual module pricing over percentage-of-savings or usage-based.** Forecasting about **$1.5M a year**, agents about **$500K** more, implementation priced separately. Savings depend on the client's execution, so percentage-of-savings invites attribution fights; usage counts don't track value. Set with the CEO, Sales and Finance.
- **With Sales:** Sales found customers; you owned the demo, the proof of concept and scoping (shipment forecasting, not order forecasting), and priced the first deal on forecasting only.

**Result:** deployment **6 to 4 months**; **$7.5M ARR**; **all five clients renewed**, two added agents (+$500K each); delivery went from about 7 people on site to about 1 support person per client.

**Link to disputes (one line):** "Same play for Stripe: prove value on one dispute type, then price against something the merchant can measure."

**Alternatives you considered (say two)**
- Keep consulting with standardized playbooks: rejected, no demoable product and still dependent on engineers.
- Pure multi-tenant SaaS: rejected for now, enterprises needed data in their own cloud.
- Outcome-based pricing: rejected, attribution; usage-based: rejected, doesn't track value.
- Bundle agents into the base price: rejected, not all customers wanted agents and adoption needed trust.

**Root-cause data point (pick one)**
- The consulting economics: about $2M revenue against about $2.8M in people cost.
- Requirements were similar across clients; they differed mainly in data definitions, planning hierarchies, security and cloud environments, so most of it could be standardized.

**What you'd do differently:** invest earlier in a standard onboarding contract (data mappings, ownership, acceptance criteria) and track adoption and support effort from the first customer.

**Likely follow-ups:** why forecasting first (measurable, differentiated, incumbents' accuracy about 50%); how you set the price (customer value, delivery cost, buyer alternatives); what Sales did vs what you did (Sales found customers; you owned the demo, proof of concept and packaging; not outbound or campaigns); which five clients (four contracts add to $7.5M, so know the fifth, and never name clients).

**Numbers to keep straight**
| Claim | Safe wording | Why |
|---|---|---|
| Deployment time | "6 to 4 months" | Your Drive doc says onboarding 6 to 3 months; library canonical is 6 to 4. |
| ARR | "$7.5 million" | LinkedIn says $10M; older drafts said $5M. |
| Clients | "five enterprise clients, all renewed" | Contracts listed add to four ($2M + $2M + $2M + $1.5M); know who the fifth is. |
| Pricing wording | "annual module pricing, not percentage-of-savings" | Library says "value-based annual subscriptions"; Drive says you rejected value-based. Don't say "value-based." |
| People | "about 7 on site under consulting, about 1 support per client as a product" | The "2 HC" in your Drive is the client's own staff, not Keystone's. |
| Agent upgrades | "two added agents, +$500K each" | Michelin bought forecasting only; don't imply it caused the upgrades. |

**Spoken version (about 195 words)**
> At Keystone, we delivered forecasting through consulting. One flagship client paid about $2 million a year, but delivery took about seven people and six months, so consulting lost money, and we were rebuilding the same science and technology for every client. I proposed moving to a product and aligned the CEO and CTO.
>
> Three decisions. First, I made forecasting the first product, because it was measurable against the incumbent tools and where our science was strongest. Second, leadership and investors wanted pure SaaS, but enterprises needed their data in their own cloud. I recommended a managed service inside each client's environment and productized deployment with infrastructure as code. It cost a month and won two clients SaaS couldn't. Third, pricing. With the CEO, Sales and Finance, I priced by module on annual subscriptions: forecasting about $1.5 million, agents about $500,000 more. I rejected percentage-of-savings pricing, because savings depend on the client's execution.
>
> Deployment went from six months to four, all five clients renewed, two added agents, and we reached $7.5 million in ARR. Stripe disputes is the same play: prove value on one dispute type, then price against something the merchant can measure.

---
## Cards still to build (in this order)
3. Forecasting Agent
4. PBI 2.0 credit decisioning
