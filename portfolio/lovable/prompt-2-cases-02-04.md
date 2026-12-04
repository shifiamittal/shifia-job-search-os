# Prompt 2 of 5: add case studies 02 to 04

Append the following case studies to the `cases` array in `src/content/cases.ts`, in order, copying every string **verbatim**. Do not edit the existing entries or any component. The work index, the case study pages, the table of contents and the previous and next links should pick them up without code changes. If a section type renders badly with this content (for example a long table on mobile), fix the renderer, not the copy.

```json
[
  {
    "slug": "forecast-agent",
    "n": "02",
    "title": "Forecast Agent: from a prediction system to a decision system",
    "short": "Forecast Agent",
    "blurb": "A multi-agent system that reviews each weekly forecast cycle, finds the root cause and recommends the next action.",
    "org": "Keystone.ai",
    "domain": "AI agents, evaluation, supply chain",
    "role": "Product owner. Workflow, agent design, guardrails, evals and the working prototype.",
    "scope": "Product, science and engineering, with planners at the flagship client",
    "tags": [
      "AI agents",
      "Evals",
      "Guardrails"
    ],
    "headline": {
      "v": "4 hrs/day → 4 hrs/week",
      "l": "planner review effort"
    },
    "metrics": [
      {
        "v": "4 hrs/day → 4 hrs/week",
        "l": "planner review effort",
        "small": true
      },
      {
        "v": "70%",
        "l": "of recommendations accepted at launch"
      },
      {
        "v": "$5M → $2M",
        "l": "client overstock cost",
        "small": true
      },
      {
        "v": "30% → 80%",
        "l": "autonomous action acceptance after redesigning autonomy",
        "small": true
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Our forecasting platform was about 20% more accurate than the client’s incumbent tool. Yet planners at the flagship client still spent around four hours a day reviewing thousands of SKUs, and often overrode forecasts without clear logic. The client was carrying about $5M in overstock cost, and losing the flagship would have meant losing the reference case for enterprise sales."
        ]
      },
      {
        "type": "pull",
        "text": "Accuracy wasn’t the problem. Actionability was."
      },
      {
        "type": "prose",
        "h": "Where AI belongs, and where it doesn’t",
        "paras": [
          "After studying planners’ workflows I found that exception detection followed repeatable criteria, so I kept it rules-based. Diagnosis was different. It meant forming hypotheses, querying several datasets and reading business context. That is where I used an agent, rather than writing ever more rules. Because a wrong forecast change would flow into inventory decisions, consequential actions stayed under planner approval."
        ]
      },
      {
        "type": "flow",
        "h": "How one weekly cycle runs",
        "intro": "The agent reviews each weekly cycle, picks the SKUs that need attention, and recommends one of five responses: monitor, correct the data, override the forecast, retrain the model, or escalate to a person.",
        "steps": [
          [
            "Trigger",
            "Starts the weekly review and routes the work."
          ],
          [
            "Triage",
            "Criteria-based detection flags SKUs that need attention."
          ],
          [
            "Diagnose",
            "Checks in a fixed order: data, features, model, then external signals."
          ],
          [
            "Recommend",
            "Picks the response and cites the evidence, using memory of prior incidents and overrides."
          ],
          [
            "Approve",
            "Autonomy depends on the risk tier. Planners see pre-filled evidence."
          ]
        ],
        "after": "Built on LangGraph with memory, with tools called through MCP. I chose ReAct for auditability. An independent LLM-as-judge evaluator runs asynchronously, off the critical path. Guardrails live in the tool definitions, not in the prompts."
      },
      {
        "type": "layers",
        "h": "Three tiers of autonomy",
        "intro": "The principle: the accuracy of an action is not the same as the acceptability of an action.",
        "rows": [
          [
            "Tier 1. Act",
            "Low-risk, reversible actions above a confidence threshold. The agent acts and logs."
          ],
          [
            "Tier 2. Recommend",
            "The agent recommends with pre-filled evidence. A planner approves."
          ],
          [
            "Tier 3. Surface",
            "The agent surfaces the issue and its findings. A person decides."
          ]
        ],
        "after": "At launch the agent made no autonomous forecast changes."
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Reset autonomy after the pilot.",
            "d": "Commercial pressure pushed toward maximum automation. In an early pilot the agent acted on mid-confidence reversible actions, and 60% were reversed because it couldn’t show convincing evidence. I reset to the three tiers and added independent faithfulness and tier-accuracy evals, audit logs and a canary rollout.",
            "cost": "Less automation than leadership first wanted. Autonomous action acceptance rose from 30% to 80%."
          },
          {
            "t": "Prototype before asking for investment.",
            "d": "Resources were already stretched. I built a working prototype in Codex and showed that more than 70% of its recommendations were adopted in shadow mode. That data won leadership’s agreement to move two months of planned accuracy work onto agent capabilities, and it sped up engineering by about two months."
          },
          {
            "t": "Replace static retrieval with a pipeline that keeps learning.",
            "d": "A static retrieval prototype reached 58% precision and recommended actions that had already been resolved. I built an incremental pipeline instead: multi-source ingestion, per-source chunking, quality gates, domain-adapted embeddings and a feedback loop, with weekly acceptance tests with the client.",
            "cost": "More engineering than static retrieval, under heavy pressure to ship fast. Retrieval precision rose from 0.58 to 0.81."
          },
          {
            "t": "Fix grounding with metadata, not prompts.",
            "d": "Evals showed more than 60% of diagnostic failures involved a field with no description. I built a runtime data catalog, a metadata generation service with confidence gates, and a semantic layer, and I made the build fail on undescribed fields. I rejected embedding fine-tuning, more chunks and prompt-only fixes. A three-tier trust policy governed generated descriptions: auto-publish with an AI label above a high-confidence bar, human review in the middle, blocked below.",
            "cost": "Users re-asking dropped from 50% to 30%. Failures from undescribed fields fell from 60% to 40%."
          },
          {
            "t": "Route by difficulty to fix unit economics.",
            "d": "In the pilot, model cost exceeded the cost of doing the work by hand. I tested models on cost, latency, quality and adoption, then routed simple cases to cheaper models and ambiguous ones to stronger models.",
            "cost": "About 30% lower run cost, with lower latency and unchanged quality and adoption."
          }
        ]
      },
      {
        "type": "table",
        "h": "How I evaluated it",
        "intro": "A plausible recommendation can still be wrong in production. Agent releases had to clear these gates before they reached production.",
        "cols": [
          "Layer",
          "What it checks",
          "How"
        ],
        "rows": [
          [
            "Reference cases",
            "Historical cases with expert-baselined diagnoses, including unsafe actions",
            "A harness replays agent versions, tools, prompts and retrieval against them"
          ],
          [
            "Automated checks",
            "Exception recall and precision, tool success, data freshness, citations, routing, policy compliance",
            "Part of the evaluation harness"
          ],
          [
            "LLM-as-judge",
            "Whether the evidence supports the recommendation",
            "Independent judge, asynchronous"
          ],
          [
            "Expert review",
            "Whether the recommendation is appropriate",
            "Rubric scoring by domain experts"
          ],
          [
            "Shadow mode",
            "Whether planners accept it",
            "Launch gate: above 70% acceptance, expert quality above 8 of 10, no direct forecast changes"
          ]
        ],
        "after": "After launch I tracked adoption, edits, rejection reasons, tool failures, cost per accepted recommendation and sampled traces."
      },
      {
        "type": "table",
        "h": "One exception, step by step",
        "intro": "Illustrative walkthrough. Not client data.",
        "cols": [
          "Step",
          "What happens"
        ],
        "rows": [
          [
            "Detect",
            "A SKU’s forecast moves sharply against recent history and crosses the exception criteria."
          ],
          [
            "Diagnose",
            "The agent checks data first and finds a two-day gap in one retailer’s point-of-sale feed. It rules out features, the model and external signals in order."
          ],
          [
            "Recall",
            "It retrieves a prior incident with the same signature and the fix that worked."
          ],
          [
            "Recommend",
            "“Correct the data and re-run. No retrain needed.” This is a Tier 2 action, so the evidence is pre-filled for the planner."
          ],
          [
            "Approve",
            "The planner approves. The decision and its outcome are written back to memory."
          ]
        ]
      },
      {
        "type": "prose",
        "h": "When it went wrong",
        "paras": [
          "At one retailer, adoption fell from 70% to 50% over four weekly cycles. Traces showed the retailer had moved a warehouse. The agent didn’t have the new location data and gave a confident recommendation instead of escalating. I added the location dataset and a guardrail: act only with sufficient information. Adoption recovered to 70%.",
          "Agents degrade in production on cases they haven’t seen. Continuous monitoring and regression tests are launch requirements, not follow-ups."
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Planner review effort",
            "before": "4 hrs/day",
            "after": "4 hrs/week",
            "note": ""
          },
          {
            "label": "Client overstock cost",
            "before": "$5M",
            "after": "$2M",
            "note": ""
          },
          {
            "label": "Recommendations accepted",
            "before": "Shadow gate: 70%+",
            "after": "70% at launch",
            "note": ""
          },
          {
            "label": "Autonomous action acceptance",
            "before": "30%",
            "after": "80%",
            "note": "After the tiered-autonomy redesign."
          },
          {
            "label": "Agent run cost",
            "before": "Baseline",
            "after": "About 30% lower",
            "note": "From routing by difficulty."
          }
        ],
        "after": "The agent also contributed to the cumulative fall in planner override rate from 50% to 20%, described in the Deep Enterprise case study."
      }
    ],
    "demonstrates": [
      "Agent architecture",
      "Evaluation design",
      "Autonomy and guardrails",
      "Unit economics",
      "Hands-on prototyping"
    ],
    "note": "Client names are withheld."
  },
  {
    "slug": "data-platform",
    "n": "03",
    "title": "Enterprise AI data platform: one governed foundation instead of a data project per client",
    "short": "Data platform",
    "blurb": "A multi-tenant data platform that turned fragmented client data into a reusable foundation for AI products.",
    "org": "Keystone.ai",
    "domain": "Data platforms, supply chain",
    "role": "Product owner. Data model, customer requirements, guardrails and adoption.",
    "scope": "Team of 7–8 engineers",
    "tags": [
      "Data platform",
      "Governance",
      "APIs"
    ],
    "headline": {
      "v": "3 months → 3 weeks",
      "l": "client deployment"
    },
    "metrics": [
      {
        "v": "3 mo → 3 wks",
        "l": "client deployment time",
        "small": true
      },
      {
        "v": "2 mo → 2 wks",
        "l": "client data discovery",
        "small": true
      },
      {
        "v": "~2 weeks",
        "l": "of data wrangling saved per model"
      },
      {
        "v": "6 weeks",
        "l": "to the first version"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Client data lived in SAP, Snowflake, S3, spreadsheets, point-of-sale systems, shared drives and laptops. For every client we rebuilt data models, spent weeks on discovery and wrote custom pipelines. Quality, access and governance varied from client to client. Scattered data was a security and trust risk as much as a speed problem."
        ]
      },
      {
        "type": "flow",
        "h": "How it works",
        "intro": "A layered architecture, from Bronze through Platinum, running on AWS and Azure with infrastructure as code. It is multi-tenant, and it anonymizes data and blocks PII.",
        "steps": [
          [
            "Sources",
            "SAP, Snowflake, S3, point-of-sale systems, files and APIs."
          ],
          [
            "Ingest",
            "Reusable connectors and centralized storage."
          ],
          [
            "Transform",
            "Standardized transformations in dbt, with reusable pipelines."
          ],
          [
            "Govern",
            "Centralized validation, metadata and catalog, lineage, and schema contracts."
          ],
          [
            "Access",
            "APIs for applications, data contracts for models, a Python library for scientists."
          ]
        ]
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Standardize the model-facing contract, not the client’s data.",
            "d": "The CEO wanted every client normalized into one canonical schema. I started from his goals, faster onboarding and consistent model inputs, and quantified the weeks of mapping that approach would cost on existing clients. I proposed keeping client data in its native shape and standardizing what models consume: keys, timestamps, and time-variant versus time-invariant features.",
            "cost": "Onboarding shortened by about two weeks, and about two weeks of data wrangling saved per model."
          },
          {
            "t": "Ship a thin slice in two to three weeks.",
            "d": "The CEO needed event-stream capability for a high-stakes prospect demo, and the full build would take three months. I met him one-on-one to find the real need, split the work into event-based features from existing data now and live ingestion later, and ring-fenced the team with the VP of Engineering.",
            "cost": "The demo shipped on time, the prospect became a paying customer, forecast accuracy rose about 5%, and the work became the platform’s foundation."
          },
          {
            "t": "Three front doors for three audiences.",
            "d": "Data contracts for production science models, an API layer for application developers, and a Python library for data scientists. I owned the API catalog and release communication, which let application developers onboard five client dashboards.",
            "cost": "Platform-team support fell from 50% to 10% of the sprint."
          },
          {
            "t": "Step back from the implementation.",
            "d": "Early on I wrote some SQL myself. The engineering lead pointed out that it was slowing the team down. I moved to owning the data model, the customer requirements and the guardrails (data quality, data contracts, adoption) and left implementation to engineering. A PRFAQ I wrote secured funding for four more engineers.",
            "cost": "The first version launched in six weeks."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Client deployment",
            "before": "3 months",
            "after": "3 weeks",
            "note": ""
          },
          {
            "label": "Client data discovery",
            "before": "2 months",
            "after": "2 weeks",
            "note": ""
          },
          {
            "label": "Scientist time on data discovery",
            "before": "2 hrs/day",
            "after": "2 hrs/week",
            "note": ""
          },
          {
            "label": "Data wrangling per model",
            "before": "Baseline",
            "after": "~2 weeks saved",
            "note": ""
          },
          {
            "label": "Platform-team support",
            "before": "50% of sprint",
            "after": "10% of sprint",
            "note": ""
          }
        ]
      },
      {
        "type": "prose",
        "h": "Why it matters for AI",
        "paras": [
          "This is the unglamorous reason the agents in the Forecast Agent case study could be grounded at all. A reusable, governed data layer is what lets each new AI product start from trusted inputs instead of another round of data discovery."
        ]
      }
    ],
    "demonstrates": [
      "Data platform strategy",
      "Governance and contracts",
      "API product ownership",
      "Build vs. step back",
      "Influence on senior leaders"
    ],
    "note": "Client names are withheld."
  },
  {
    "slug": "mdlc",
    "n": "04",
    "title": "MDLC: a self-service MLOps platform that cut model deployment from months to half a day",
    "short": "MDLC",
    "blurb": "A self-service ML platform that let 30+ scientists ship and govern 100+ production models without adding headcount.",
    "org": "Amazon, ML platform for lending",
    "domain": "ML platforms, model governance, privacy",
    "role": "Product owner. Vision, strategy, roadmap and adoption.",
    "scope": "30+ scientists, engineers, risk, compliance and legal",
    "tags": [
      "ML platform",
      "Governance",
      "Privacy"
    ],
    "headline": {
      "v": "100+ models",
      "l": "in production"
    },
    "metrics": [
      {
        "v": "½ day",
        "l": "of science effort per deployment, down from 3–4 months of engineering"
      },
      {
        "v": "100+",
        "l": "production models, up from 50+, with no added headcount"
      },
      {
        "v": "6",
        "l": "science headcount saved per year across all platform features"
      },
      {
        "v": "8+ NPS",
        "l": "across 30+ scientists"
      }
    ],
    "sections": [
      {
        "type": "prose",
        "h": "The problem",
        "paras": [
          "Amazon’s lending business ran 50+ risk models built by 30+ scientists, and the number was growing about 30% a year. Each model took three to four months of engineering to ship. Governance and privacy controls were inconsistent, which was a regulatory risk that grew with every model."
        ]
      },
      {
        "type": "pull",
        "text": "The bottleneck wasn’t building models. It was the path from experiment to safe production."
      },
      {
        "type": "layers",
        "h": "Platform design",
        "intro": "Four capabilities on one path: experiment, pipeline, deploy, monitor, govern. Built on SageMaker, Step Functions, Lambda, Glue and ECR.",
        "rows": [
          [
            "Self-service ML pipelines",
            "Data processing, training, inference and back-testing automation."
          ],
          [
            "Automated deployment",
            "Containerization from a git link, deployment workflows and production handoff."
          ],
          [
            "Monitoring and governance",
            "Performance tracking, drift detection, thresholds, versioning, lineage and a model inventory."
          ],
          [
            "Privacy and compliance",
            "Data-sourcing automation and tooling for deletion and data-return requests, aligned to GDPR."
          ]
        ]
      },
      {
        "type": "decisions",
        "h": "Decisions",
        "items": [
          {
            "t": "Talk to all three audiences before designing.",
            "d": "I interviewed scientists, engineers, and risk and compliance. My first governance proposal didn’t land with engineering: I hadn’t involved them at the problem stage, and the scientists’ pain points weren’t yet clear. I reworked it with scientists first, then engineering."
          },
          {
            "t": "Standardize the common 80%. Start with a script, then a UI.",
            "d": "The first release was a Python-script flow that halved deployment time. A UI came next. I accepted some model-to-model variation, because custom setup would have cost each scientist one to two extra weeks. My strategy document secured two engineers for the MVP, then eight or more year over year."
          },
          {
            "t": "Put monitoring before the model inventory.",
            "d": "Risk wanted an inventory and audit automation. Scientists were spending about four weeks per model on monitoring. I read the Federal Reserve’s SR 11-7 guidance end to end and found it covers the whole model lifecycle, not only an approval gate. I put automated monitoring first, with standard metrics and default thresholds. Scientists stayed accountable for model quality and Risk kept independent oversight. A senior technical manager doubted adoption, because past governance features had gone unused. I met him one-on-one, explained that these were fully automated, and validated the assumption with customers together.",
            "cost": "Monitoring went from 30 of 100 models to all 100 by default. Doing it model by model would have cost about 400 science-weeks of one-time effort."
          },
          {
            "t": "Make privacy a platform default.",
            "d": "Amazon had central teams for EU and US privacy, but nobody had defined how the rules applied to ML models. I worked out the requirements with Amazon-wide privacy leads and Legal: on-demand deletion, returning customer data, and deletion when a legal retention period expires. Full automation would take about a year and a half, so I shipped a semi-automated version in about two months and put full automation on the roadmap. Because it was org-wide, I presented the policy to the VP of Data Privacy, the Amazon Payments VP and directors across Payments.",
            "cost": "It became standard policy across about 20 Payments teams and saved about 5 science FTE per year in my org."
          },
          {
            "t": "Treat onboarding as a product.",
            "d": "A competing internal platform was easier to adopt because of its documentation and community. I put documentation, templates and community support on the roadmap, and wrote a feature comparison with SageMaker that the team shared with prospective customers and partners."
          }
        ]
      },
      {
        "type": "compare",
        "h": "Results",
        "rows": [
          {
            "label": "Deployment",
            "before": "3–4 months of engineering",
            "after": "~½ day of science effort",
            "note": ""
          },
          {
            "label": "Production models",
            "before": "50+",
            "after": "100+",
            "note": "With no added headcount."
          },
          {
            "label": "Monitoring coverage",
            "before": "30 models",
            "after": "All 100",
            "note": "By default, no extra setup."
          },
          {
            "label": "Science capacity",
            "before": "Baseline",
            "after": "6 headcount saved per year",
            "note": "Total across all platform features."
          },
          {
            "label": "Engineering capacity",
            "before": "Baseline",
            "after": "~2 headcount saved",
            "note": "Over two years, from auto-containerization."
          },
          {
            "label": "Satisfaction",
            "before": "—",
            "after": "8+ NPS",
            "note": "Across 30+ scientists."
          }
        ],
        "after": "Audit-ready model governance. GDPR-aligned models by default."
      }
    ],
    "demonstrates": [
      "ML platform strategy",
      "Model governance",
      "Privacy by default",
      "Influence at VP level",
      "Adoption as a product problem"
    ],
    "note": "Figures are rounded. Internal details are withheld."
  }
]
```

After adding them, open each new case study page and check it at 360px, 768px and 1280px widths for overflow, awkward wrapping, and a correct table of contents. Report anything you changed.
