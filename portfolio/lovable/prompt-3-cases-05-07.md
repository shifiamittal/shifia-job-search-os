# Prompt 3 of 5: add case studies 05 to 07

Append the following case studies to the `cases` array in `src/content/cases.ts`, in order, copying every string **verbatim**. Do not edit the existing entries or any component. The work index, the case study pages, the table of contents and the previous and next links should pick them up without code changes. If a section type renders badly with this content (for example a long table on mobile), fix the renderer, not the copy.

```json
[
  {
    "slug": "fraud-score",
    "n": "05",
    "title": "Business Fraud Score: catching fraud at registration, not checkout",
    "short": "Business Fraud Score",
    "blurb": "One fraud score, assessed at sign-up, that six teams used to decide who to block, verify or let through.",
    "org": "Amazon Business, Payments",
    "domain": "Fraud, risk, trust and safety",
    "role": "Led the strategy and product calls. Data science built and validated the models.",
    "scope": "Buyer risk, credit systems, data science, engineering, legal",
    "tags": [
      "Fraud",
      "Precision vs. recall",
      "Platform adoption"
    ],
    "headline": {
      "v": "~$18M",
      "l": "in fraud losses avoided"
    },
    "metrics": [
      {
        "v": "~$18M",
        "l": "in fraud losses avoided"
      },
      {
        "v": "~10 days",
        "l": "earlier detection than buyer-risk systems (version 2)"
      },
      {
        "v": "+15%",
        "l": "upfront fraud detection (version 2)"
      },
      {
        "v": "6",
        "l": "teams adopted the score"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Amazon Business relied on fraud controls that ran after checkout and were built for consumers. Business customers behave differently: one account can have thousands of users placing large orders, which looked suspicious to consumer-built controls. Fraud rings used bots to register many accounts that couldn’t be stopped before checkout. Steps like sign-up and credit applications had no fraud assessment at all, so good customers absorbed the friction through manual reviews and holds."
        ]
      },
      {
        "type": "pull",
        "text": "Checkout is too late and too blunt. By then, the good customers are the ones who absorb the friction."
      },
      {
        "type": "prose",
        "h": "The strategy",
        "paras": [
          "I wrote a PRFAQ instead of a requirements document, because the hard part was getting engineering, buyer risk and leadership to agree on a different strategy. It proposed one Business Fraud Score that assesses a business’s fraud risk at registration, before any order, and keeps reassessing as behavior arrives, so any team can apply risk-based controls anywhere in the customer journey. It paired detection with a challenge, identity verification, so that good customers pass and bad actors face friction.",
          "Credit Systems engineering used the PRFAQ to start storyboarding and technical design, and its four phases became the roadmap through version 2."
        ]
      },
      {
        "type": "flow",
        "h": "Four phases",
        "steps": [
          [
            "Core score",
            "Built on internal data."
          ],
          [
            "External intelligence",
            "Added outside risk signals."
          ],
          [
            "Real-time service",
            "Scores available when a team needs them."
          ],
          [
            "Continuous assessment",
            "Reassessed as behavior arrives."
          ]
        ]
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Score the business, not the user or the transaction.",
            "d": "Business credit lines are set at the business level, so the score is too."
          },
          {
            "t": "Optimize for precision over recall, on purpose.",
            "d": "A false positive suspends a legitimate business’s credit line, which can be large. I set the launch threshold for about 99% precision, accepting that the score would catch only part of the fraud on its own, because post-checkout controls would catch the rest. Before launch I required a three-week shadow run on live traffic and a back-test, because a model can look excellent offline and drift on real data.",
            "cost": "Lower recall on its own. On live shadow data it produced essentially no false suspensions. The principle: decide which mistake is expensive, and design layers so no single control has to be perfect."
          },
          {
            "t": "One shared score. Each team chooses its response.",
            "d": "I designed the score as a service. Buyer risk used it as an input to its fraud models, because it could flag every account on a risky domain before any order. Credit used it to remove credit lines from fraudulent customers. Sign-up verification, Business Prime, payment verification and the small-business credit card team each used it to block, verify or filter. Each integration had its own dependency to manage: data engineering, the ML platform, the clickstream team and Legal.",
            "cost": "Six teams adopted it. I counted adoption only when the score changed a decision."
          },
          {
            "t": "Ask what the score missed.",
            "d": "I led a deep dive into worldwide Amazon Business data and found fraudsters who passed the registration score but behaved unlike real businesses before their first order. The gap wasn’t the model’s accuracy, it was the signals, because a registration snapshot can’t see behavior. Version 2 added a behavioral model that keeps assessing each new customer from registration until their first order, plus IP-based detection and a blocklist. I partnered with the buyer-risk team’s science to reuse their insights. It was the first fraud model in our organization to use customer behavior."
          },
          {
            "t": "Take the one-week path around a 22-week dependency.",
            "d": "The IP blocklist was planned for the ML platform’s feature store, about 22 weeks of work that would have pushed the launch back a quarter. Engineering proposed a refreshable in-memory cache instead, about a week. I made the call on one condition: the design had to guarantee the cache always loaded the latest list, with no corrupted or stale data. That was the real risk, not the storage choice.",
            "cost": "We shipped on schedule. The blocklist and IP rules contributed about 10% of the gain in upfront detection."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Version 1",
            "before": "—",
            "after": "~$18M in fraud losses avoided",
            "note": "The score covered all of Pay by Invoice."
          },
          {
            "label": "Version 2, time to detection",
            "before": "Buyer-risk systems",
            "after": "~10 days earlier",
            "note": "On average."
          },
          {
            "label": "Version 2, upfront detection",
            "before": "Baseline",
            "after": "+15%",
            "note": "The IP blocklist and rules contributed about 10% of that."
          },
          {
            "label": "Version 2, fraudulent credit lines",
            "before": "—",
            "after": "~$2.7M identified",
            "note": ""
          },
          {
            "label": "Adoption",
            "before": "—",
            "after": "6 teams",
            "note": "Buyer risk, credit assessment, sign-up verification, Business Prime, payment verification, small-business credit card."
          }
        ],
        "after": "A follow-up program targeted a false-positive rate below 0.5%, so good customers don’t pay for the detection gains."
      },
      {
        "type": "prose",
        "h": "What I took from it",
        "paras": [
          "Fraud prevention isn’t one gate. It is the right check at each step, with the cost of each kind of mistake made explicit."
        ]
      }
    ],
    "demonstrates": [
      "Trust and safety",
      "Precision vs. recall",
      "Strategy docs (PRFAQ)",
      "Cross-team platform adoption",
      "Investigation to product"
    ],
    "note": "Detection signals, thresholds and volumes are deliberately left out. Figures are rounded."
  },
  {
    "slug": "credit-products",
    "n": "06",
    "title": "Extending credit to small businesses the bureaus couldn’t see",
    "short": "Credit products",
    "blurb": "An ML underwriting product that moved SMB credit approval from 4% to 15% with positive economic profit.",
    "org": "Amazon Business Financing and Credit",
    "domain": "Fintech, credit, responsible AI",
    "role": "Product owner for the ML credit product. Owned a goal tracked by Amazon’s senior leadership team.",
    "scope": "Credit Science, engineering, risk, legal. Monthly VP-level reviews.",
    "tags": [
      "Credit",
      "ML underwriting",
      "Responsible AI"
    ],
    "headline": {
      "v": "4% → 15%",
      "l": "SMB credit approval"
    },
    "metrics": [
      {
        "v": "4% → 15%",
        "l": "SMB credit approval",
        "small": true
      },
      {
        "v": "50K+",
        "l": "customers reached"
      },
      {
        "v": "$71M",
        "l": "incremental spend, with positive economic profit"
      },
      {
        "v": "6–8%",
        "l": "lower potential losses in simulation from a blended portfolio"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Small businesses drove a large share of sales on Amazon Business, but only 4% were approved for credit. Underwriting relied on credit bureau data that was missing for many small businesses, and credit lines had a high minimum. Manual reviews showed many declined businesses were creditworthy. Approved enterprise customers, meanwhile, rarely used their credit, because of a long onboarding process and generic marketing."
        ]
      },
      {
        "type": "pull",
        "text": "Credit history wasn’t the only evidence of creditworthiness. Purchasing and payment behavior on Amazon was another."
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Rebuild underwriting on Amazon behavioral data.",
            "d": "I partnered with Credit Science to assess businesses on their purchasing and payment behavior rather than primarily on bureau records. I built it in-house because it was a differentiating capability, and bounded the downside with a small launch and progressive exposure."
          },
          {
            "t": "Test the concept before building.",
            "d": "Concept testing with 20 to 30 potential customers showed that a checkout-only credit offer got a lukewarm response. Small businesses needed to know their monthly eligibility to plan purchases. The original design hid the limit in advance as a risk control. I redesigned the product to share eligibility at the start of each month, with lower limits, transaction-level controls and a pause on delinquency."
          },
          {
            "t": "Let simulation change the portfolio, not just the threshold.",
            "d": "Pre-launch simulations with Data Science showed potential losses on the target small businesses. I didn’t lower approvals. I proposed adding lower-risk enterprise customers who had not been approved, and the updated simulation showed 6–8% lower potential losses. Engineering built the extra integrations. I also capped exposure by risk tier, restricted financing in high-loss categories, and optimized for economic profit, not approval counts.",
            "cost": "A longer path to launch, and one that avoided scaling a loss-making segment."
          },
          {
            "t": "Batch scoring with a live eligibility check.",
            "d": "I separated customer-level creditworthiness, assessed periodically in batch from purchase and repayment history, from transaction-level eligibility, checked live through an API at checkout. There was no real-time model inference in checkout, which avoided latency and availability dependencies. Real-time underwriting stayed on the roadmap.",
            "cost": "Impact arrived about three months sooner. The lesson: decide which information must be fresh at transaction time."
          },
          {
            "t": "Phase the launch.",
            "d": "A controlled 5% launch came first, with smaller limits and purchase-level controls. I monitored approvals, acceptance, spend and repayment before expanding. The work ran on annual objectives, quarterly milestones and biweekly sprints, with monthly VP-level business reviews."
          }
        ]
      },
      {
        "type": "layers",
        "h": "Responsible AI choices",
        "intro": "Credit models carry obligations that most products don’t. These were the controls I put in place.",
        "rows": [
          [
            "Inputs",
            "The model used business-level data only. Owner personal attributes and ZIP code were excluded as restricted."
          ],
          [
            "Transparency",
            "Declined applicants received adverse-action reason codes."
          ],
          [
            "Testing",
            "I tested the model’s impact on small businesses versus enterprise customers, and monitored segment approvals after launch."
          ],
          [
            "Review",
            "The financial risk models were reviewed in parallel with Amazon’s financial risk teams. PII was handled throughout model building."
          ]
        ]
      },
      {
        "type": "prose",
        "h": "A second credit product",
        "paras": [
          "I also scaled a global consumer credit product with three levers: ML-personalized marketing ($15M in incremental revenue), credit bureau integrations (17% more data coverage and a 7% lift in approvals) and an onboarding redesign (50% fewer abandonments)."
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "SMB credit approval",
            "before": "4%",
            "after": "15%",
            "note": ""
          },
          {
            "label": "Incremental spend",
            "before": "—",
            "after": "$71M",
            "note": "50K+ customers, with positive economic profit."
          },
          {
            "label": "Credit losses",
            "before": "—",
            "after": "None after full launch",
            "note": "The simulated blended portfolio had 6–8% lower potential losses."
          }
        ]
      },
      {
        "type": "prose",
        "h": "What I took from it",
        "paras": [
          "Validate the customer opportunity and the portfolio economics separately. In a risk product, a good customer outcome can hide a bad portfolio."
        ]
      }
    ],
    "demonstrates": [
      "ML product in a regulated domain",
      "Risk and economics trade-offs",
      "Concept testing",
      "Responsible AI",
      "Phased launches"
    ],
    "note": "Figures are rounded. Internal details are withheld."
  },
  {
    "slug": "trace",
    "n": "07",
    "title": "TRACE: explaining shipping costs to sellers, and what to do about them",
    "short": "TRACE",
    "blurb": "A cost-driver attribution product that told sellers why shipping costs changed and what they could do.",
    "org": "Amazon, supply chain and cost optimization",
    "domain": "Marketplace ML, supply chain",
    "role": "Product owner. My goal was to drive $60M in seller cost savings.",
    "scope": "Finance, operations, data science, data engineering and engineering",
    "tags": [
      "Attribution",
      "Marketplace",
      "Simplification"
    ],
    "headline": {
      "v": "~$40M",
      "l": "in shipping-cost savings"
    },
    "metrics": [
      {
        "v": "~$40M",
        "l": "in shipping-cost savings from TRACE"
      },
      {
        "v": "50+",
        "l": "cost drivers explained"
      },
      {
        "v": "~14",
        "l": "tables owned by different teams"
      },
      {
        "v": "60M",
        "l": "products covered"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Shipping accounted for roughly half of an item’s operating cost, but sellers couldn’t understand why their costs changed or what to do about it. The complexity was layered: about 50 controllable and uncontrollable drivers, such as fuel prices. Costs were charged per package, but sellers could only act per item. The data sat in about 14 tables owned by different teams."
        ]
      },
      {
        "type": "pull",
        "text": "Why did my shipping cost change? What can I do about it?"
      },
      {
        "type": "decisions",
        "h": "Three decisions that removed complexity",
        "intro": "I worked backward from those two seller questions.",
        "items": [
          {
            "t": "Make costs understandable at the item level.",
            "d": "Amazon incurred costs per package, but sellers could only act per item. With Science I developed a cost-allocation approach based on occupied and unused package space."
          },
          {
            "t": "Explain the change, not the total.",
            "d": "Shipping cost depended on more than 50 interrelated factors. Sellers could influence changes, not the whole bill, so I chose to explain changes. Science separated primary and secondary drivers and quantified each factor’s contribution to the increase."
          },
          {
            "t": "Turn model output into actions with rules.",
            "d": "Some drivers, like fuel prices, were outside sellers’ control. Rather than expose complex model output, I designed rules that translated it into actions: reduce packaging, or improve inventory placement."
          }
        ]
      },
      {
        "type": "decisions",
        "h": "Trade-offs on the way",
        "items": [
          {
            "t": "Fifteen months of training data, not two years.",
            "d": "Finance wanted two years. I argued for fifteen months, which covered about 95% of what Finance needed to compare, avoided a large compute bill, and kept fuel-price swings from dominating the signal."
          },
          {
            "t": "Serverless processing and explicit data contracts.",
            "d": "A multi-terabyte monthly pipeline ran on EMR Serverless. I set data contracts and service-level agreements with the upstream data owners, because the product depended on tables I didn’t control."
          },
          {
            "t": "Email first, then Seller Central.",
            "d": "Launching through email got us to market faster and let us learn how sellers responded before building the Seller Central experience on APIs."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Shipping-cost savings",
            "before": "—",
            "after": "~$40M",
            "note": "TRACE’s contribution. SPORT, TRACE and MOQ together delivered $100M+."
          },
          {
            "label": "Reach",
            "before": "—",
            "after": "60M products",
            "note": "Foundation for expanding to other marketplaces."
          }
        ]
      },
      {
        "type": "prose",
        "h": "What I took from it",
        "paras": [
          "Simplifying a complex product means deciding what customers need to understand, what the system should handle for them, and what complexity doesn’t help them make better decisions."
        ]
      }
    ],
    "demonstrates": [
      "Simplifying complexity",
      "Cross-team data dependencies",
      "Explainable ML for end users",
      "Launch sequencing"
    ],
    "note": "Figures are rounded. Internal details are withheld."
  }
]
```

After adding them, open each new case study page and check it at 360px, 768px and 1280px widths for overflow, awkward wrapping, and a correct table of contents. Report anything you changed.
