# Prompt 4 of 5: add case studies 08 to 09

Append the following case studies to the `cases` array in `src/content/cases.ts`, in order, copying every string **verbatim**. Do not edit the existing entries or any component. The work index, the case study pages, the table of contents and the previous and next links should pick them up without code changes. If a section type renders badly with this content (for example a long table on mobile), fix the renderer, not the copy.

```json
[
  {
    "slug": "sport",
    "n": "08",
    "title": "SPORT: a recommendation product that sellers weren’t acting on",
    "short": "SPORT",
    "blurb": "An inventory-placement product whose adoption lagged its goal, and what I changed once I understood why.",
    "org": "Amazon, supply chain and cost optimization",
    "domain": "Marketplace ML, adoption",
    "role": "Product owner. Strategy, adoption roadmap and the API specification.",
    "scope": "A team of 7+ engineers and scientists, and 20+ senior stakeholders",
    "tags": [
      "Adoption",
      "APIs",
      "Learning from a miss"
    ],
    "headline": {
      "v": "1% → ~10%",
      "l": "seller adoption"
    },
    "metrics": [
      {
        "v": "1% → ~10%",
        "l": "seller adoption",
        "small": true
      },
      {
        "v": "27%",
        "l": "the goal I did not reach"
      },
      {
        "v": "300 → 1,700",
        "l": "recommendations per two weeks",
        "small": true
      },
      {
        "v": "3",
        "l": "partner teams integrated the APIs"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "What it does",
        "paras": [
          "SPORT is an ML inventory-optimization product. It recommends that sellers move inventory from higher-cost to lower-cost fulfillment channels, with projected savings. It reached sellers through bi-weekly emails linking to a Seller Central page. Adoption sat at 1%, against a goal of 27%.",
          "To get SPORT to recommend placement decisions at all, I had to win the approval of the VP of Amazon FBA. I worked across 20+ senior stakeholders to do it."
        ]
      },
      {
        "type": "pull",
        "text": "The model was fine. The journey from recommendation to action wasn’t."
      },
      {
        "type": "prose",
        "h": "What I got wrong",
        "paras": [
          "After launch, adoption and the business goal were missed. I researched with sellers who followed the recommendations and sellers who didn’t. It showed that I had neglected the experience of acting on a recommendation, and that sellers often couldn’t find it in the first place. I had optimized the model and under-invested in everything around it."
        ]
      },
      {
        "type": "decisions",
        "h": "What I changed",
        "items": [
          {
            "t": "Widen the surface.",
            "d": "I expanded the number of recommendations from 300 to 1,700 per two weeks."
          },
          {
            "t": "Add a better entry point.",
            "d": "A Seller Central ingress point added about 15% more page traffic and 2% more adherence."
          },
          {
            "t": "Market it through account managers.",
            "d": "Account-manager outreach moved adoption from 1% to 3%."
          },
          {
            "t": "Try auto-adherence.",
            "d": "In an opt-in pilot, half of 20 sellers consented. That was too few to move the goal, so I stopped treating it as the answer."
          },
          {
            "t": "Make recommendations available wherever sellers already work.",
            "d": "I wrote the spec for SPORT APIs on Amazon’s Selling Partner APIs, returning per-item channel recommendations, projected 90-day savings, and earned or missed savings from past recommendations. The partner teams integrated them so inventory moves could happen at scale without depending on each seller.",
            "cost": "Three partner teams integrated the APIs: Seller Central, the RIM team and the inventory placement team."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Seller adoption",
            "before": "1%",
            "after": "~10%",
            "note": "The combined result of the APIs, wider recommendations, the Seller Central entry point and account-manager marketing. The goal was 27%."
          },
          {
            "label": "Recommendations",
            "before": "300 per two weeks",
            "after": "1,700 per two weeks",
            "note": ""
          }
        ],
        "after": "I missed the goal that year. The roadmap that followed took adoption to about 10%, and SPORT became part of $100M+ in savings together with TRACE and MOQ."
      },
      {
        "type": "prose",
        "h": "What I took from it",
        "paras": [
          "The end-to-end customer experience matters as much as your own product."
        ]
      }
    ],
    "demonstrates": [
      "Adoption diagnosis",
      "API product design",
      "Influence on senior leaders",
      "Owning a miss"
    ],
    "note": "Figures are rounded. Internal details are withheld."
  },
  {
    "slug": "moq",
    "n": "09",
    "title": "MOQ: recommending order thresholds that cut shipping cost without hurting conversion",
    "short": "MOQ",
    "blurb": "An ML recommendation product with a measured experiment and APIs that other teams reused.",
    "org": "Amazon, supply chain and cost optimization",
    "domain": "Marketplace ML, experimentation",
    "role": "Product owner. Strategy, experiment design, APIs.",
    "scope": "Science, engineering, Seller Central and country teams",
    "tags": [
      "Experimentation",
      "APIs",
      "ML recommendation"
    ],
    "headline": {
      "v": "~60%",
      "l": "higher seller adherence"
    },
    "metrics": [
      {
        "v": "~60%",
        "l": "higher seller adherence than control"
      },
      {
        "v": "20K",
        "l": "merchants, 120K offers"
      },
      {
        "v": "$20M",
        "l": "in seller shipping-cost savings"
      },
      {
        "v": "5×",
        "l": "seller visits from a home-page card"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "A minimum order quantity is the number of units a customer must buy in one order. Set it too low and shipping cost per order rises. Set it too high and conversion falls. MOQ recommends an item-level threshold that balances both."
        ]
      },
      {
        "type": "flow",
        "h": "How it works",
        "intro": "Two models feed one decision.",
        "steps": [
          [
            "Predict conversion",
            "A classifier estimates how conversion changes with the threshold."
          ],
          [
            "Predict shipping cost",
            "A regression estimates shipping cost at each threshold."
          ],
          [
            "Apply the economics",
            "A profitability equation picks the best threshold per item and caches it."
          ],
          [
            "Serve",
            "APIs return a seller’s items with recommended thresholds, or an item’s accepted threshold for the website."
          ]
        ],
        "after": "Both models run as SageMaker batch jobs. A Lambda applies the profitability equation and writes to a DynamoDB cache, and API Gateway with Lambda serves it. I also exposed each model as its own endpoint, which let me show sellers their potential sales impact and reuse the models in a shipping-cost optimization model."
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Optimize two competing objectives in one equation.",
            "d": "Lower shipping cost and higher conversion pull against each other. A profitability equation over both models, rather than a rule on one, let the product recommend the thresholds that were best for the business and the seller."
          },
          {
            "t": "Prove it with a controlled experiment.",
            "d": "I ran a 13-week experiment with treatment and control groups before the full rollout.",
            "cost": "About 60% higher seller adherence, lower shipping cost, and no measurable decline in conversion."
          },
          {
            "t": "Design the APIs for reuse.",
            "d": "The recommendation APIs were consumed by Seller Central and by country teams in two Asian countries. A home-page card drove five times as many seller visits."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Seller adherence",
            "before": "Control",
            "after": "~60% higher",
            "note": "Treatment versus control."
          },
          {
            "label": "Reach",
            "before": "—",
            "after": "20K merchants, 120K offers",
            "note": ""
          },
          {
            "label": "Seller shipping-cost savings",
            "before": "—",
            "after": "$20M",
            "note": "Part of the $100M+ delivered across SPORT, TRACE and MOQ."
          },
          {
            "label": "Conversion",
            "before": "—",
            "after": "No measurable decline",
            "note": "Before full rollout."
          }
        ]
      }
    ],
    "demonstrates": [
      "Experiment design",
      "Two-sided trade-offs",
      "API reuse",
      "ML recommendation products"
    ],
    "note": "Figures are rounded. Internal details are withheld."
  }
]
```

After adding them, open each new case study page and check it at 360px, 768px and 1280px widths for overflow, awkward wrapping, and a correct table of contents. Report anything you changed.
