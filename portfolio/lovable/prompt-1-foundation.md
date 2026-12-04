# Prompt 1 of 5: foundation, design system, pages, and case study 01

You are an expert editorial web designer and front-end engineer. Build a product management portfolio website for **Shifia Mittal**, a principal product manager in enterprise AI. Hiring managers at AI labs and large tech companies will scan it for about six seconds and then read one or two case studies in depth. It must look like a considered, editorial publication, and not like a template, an AI-generated site or a startup landing page.

## Stack
React + Vite + TypeScript, Tailwind CSS, React Router, react-helmet-async for page titles and meta. Use shadcn/ui primitives only if you need them, and restyle them completely to match the tokens below. Install fonts through npm: `@fontsource-variable/newsreader`, `@fontsource-variable/instrument-sans`, `@fontsource/ibm-plex-mono` (weights 400 and 500).

## Design direction
Editorial, minimal, data-driven. Think a long-form magazine feature crossed with a well-set research report. Typography and whitespace do the work. Hairline rules instead of boxes and shadows. Numbers are treated as typography.

**Palette (professional blues and grays, one accent):**
- paper `#F4F6F9` page background
- paper-2 `#EAEFF5` subtle washes
- ink `#0B1A2E` headings and the dark footer
- ink-2 `#2A3A52` body text
- slate `#5A6B82` muted text and labels
- rule `#CBD3DE` hairlines
- blue `#1E48C8` the only accent, for links, focus rings, small markers and key numbers
- blue-wash `#E3EBFA` hover backgrounds

**Type:**
- Display and headings: Newsreader, weights 400 to 500, tight tracking (-0.02em), line height 1.05 to 1.15. Use italics for one emphasized word in the home headline.
- Body: Instrument Sans 17 to 18px, line height 1.65, text color ink-2. Reading column max width 66ch.
- Labels, numbering, table headers, metadata: IBM Plex Mono 12 to 13px, uppercase, letter-spacing 0.08em, slate.
- Large stat numerals: Newsreader, clamp(2.2rem, 4vw, 3.4rem). Long stat strings such as "4 hrs/day → 4 hrs/week" use a smaller size so they fit on one or two lines.

**Layout:** max width 1240px, side padding clamp(20px, 4vw, 56px), 12-column grid. Generous vertical rhythm (96 to 128px between major blocks on desktop). Sharp corners (border radius 0 to 2px). No drop shadows.

**Do not use:** gradients, glassmorphism, blurred blobs, emoji, icon-in-circle feature cards, three-up card grids, stock photos, illustrations, parallax, scroll-triggered animation, typewriter effects, animated counters, dark mode toggles, or purple. The only motion allowed is 150ms color and underline transitions on hover and focus. Respect prefers-reduced-motion.

## Routes
`/` home · `/work` index · `/work/:slug` case study · `/about` · `/contact` · `*` 404 page.

## Components
1. **Header.** Wordmark "Shifia Mittal" in Newsreader at left; nav links Work, About, Contact in mono caps at right. Hairline bottom border. On mobile, a text button "Menu" toggles the nav (aria-expanded). Skip-to-content link.
2. **Home hero.** Two columns on desktop: left (about 8 columns) has a mono eyebrow, the large H1 (clamp 2.6rem to 5.2rem), a lede paragraph, and two actions (solid ink button "See the work", plain underlined link "Get in touch"). Right (about 4 columns) has a portrait slot (4:5, object-fit cover, image at `/headshot.jpg`) and a small definition list of facts. If the image file is missing, render a flat ink-colored 4:5 block with the initials "SM" in Newsreader in paper color. Do not use a stock photo.
3. **Stats row.** Directly under the hero, a top-ruled row of four columns (two by two on mobile). Each is a link with a big numeral and a one-line mono-free caption.
4. **Work index.** Three groups, each with a small mono group label. Each project is a full-width row with hairline top border: mono number, title with one-line blurb, headline metric (value in Newsreader, caption in slate), and an arrow. On hover the row gets the blue-wash background and the title underlines. Not cards.
5. **Fair questions.** Three stacked items, each with a mono "Question N" label, the question as a Newsreader H3, and the answer in the reading column, followed by small underlined links to the relevant case studies. This section answers a skeptical reader and is important.
6. **How I work.** Four numbered principles in a two-column hairline grid (stacked on mobile), each with a link to a case study.
7. **CTA band.** Full-width ink background, paper-colored heading, light button.
8. **Case study page.** Header with "← All work" link, mono eyebrow ("Case study 02 · Keystone.ai"), H1, lede, a three-column meta list (Role, Domain, Scope), and a ruled four-stat strip. Below, a two-column layout: left a sticky "On this page" table of contents (desktop only) with the active section highlighted through IntersectionObserver; right the content column. At the end: skills-demonstrated tags (mono, hairline outlined, not filled), a small confidentiality note, and previous and next links between case studies.
9. **Section renderers** (driven by the data model below). Each section with an `h` gets an H2 with a mono two-digit number before it.
   - `prose`: paragraphs in the reading column.
   - `pull`: a large italic Newsreader quote with a 3px blue left rule. No quotation marks.
   - `flow`: an ordered list of steps with a mono step number and a thin connecting line; horizontal on desktop, vertical on mobile.
   - `layers`: a definition list; term in Newsreader, description in body, hairline between rows.
   - `decisions`: an ordered list lettered a, b, c in mono; each has an H3, a paragraph, and an optional "Outcome" line with a small mono label.
   - `table`: a real HTML table, hairline rows, mono column headers, first column bold. On mobile, turn rows into stacked blocks with data-label captions.
   - `compare`: a table with columns Measure, Before, After, Note. The After value is larger, in Newsreader and blue. Same mobile behavior.
10. **About page.** Page head (eyebrow, H1, lede), then a two-column prose layout with a portrait at left, an Experience table (Years, Role, Focus), and three side-labeled sections. Same CTA band.
11. **Contact page.** A large Newsreader email link, a "Copy address" button that writes to the clipboard and announces "Copied" through an aria-live region, a definition list (LinkedIn, Location, Open to), and a short note on what makes a useful first message. No form, no phone number.
12. **Footer.** Dark ink background, three columns (name and title, nav, email and LinkedIn) and a legal line.

## Quality bar
- WCAG AA contrast, visible focus rings (2px blue, 2px offset), semantic landmarks, one H1 per page, alt text on images, tap targets at least 44px.
- Fully responsive from 360px up. No horizontal scroll.
- Per-page title and meta description, Open Graph tags, canonical URLs on https://shifiamittal.com, JSON-LD Person on home and about.
- Print stylesheet for case study pages: hide header, footer and table of contents, black text on white.

## Content rules (strict)
- Use the copy below **verbatim**. Do not paraphrase, shorten, embellish or add statistics, testimonials, logos, client names or stock imagery. Do not add a phone number.
- Never use the words delve, landscape, synergy, leverage, robust, streamline or cutting-edge in any copy you add.

## Data model
Create `src/content/types.ts`:

```ts
export type Section =
  | { type: "prose"; h: string; intro?: string; paras: string[] }
  | { type: "pull"; text: string }
  | { type: "flow"; h: string; intro?: string; steps: [string, string][]; after?: string }
  | { type: "layers"; h: string; intro?: string; rows: [string, string][]; after?: string }
  | { type: "decisions"; h: string; intro?: string; items: { t: string; d: string; cost?: string }[] }
  | { type: "table"; h: string; intro?: string; cols: string[]; rows: string[][]; after?: string }
  | { type: "compare"; h: string; intro?: string; rows: { label: string; before: string; after: string; note: string }[]; after?: string };

export interface CaseStudy {
  slug: string; n: string; title: string; short: string; blurb: string;
  org: string; domain: string; role: string; scope: string; tags: string[];
  headline: { v: string; l: string };
  metrics: { v: string; l: string; small?: boolean }[];
  sections: Section[];
  demonstrates: string[]; note: string;
}
```

Create `src/content/site.ts` and `src/content/cases.ts` (an array `cases: CaseStudy[]`, ordered by `n`). Work-index groups: cases 01 to 03 under "Enterprise AI at Keystone.ai", 04 to 06 under "ML platforms, credit and fraud at Amazon", 07 to 09 under "Marketplace ML at Amazon". Add only case 01 now. Prompts 2 to 4 add the others. Make the work index and case pages render whatever is in the array, so they grow automatically, and make the next link on the last available case point to /contact.

## Site content

```json
{
  "site": {
    "name": "Shifia Mittal",
    "domain": "https://shifiamittal.com",
    "title": "Principal Product Manager, Technical",
    "email": "shifia.mittal09@gmail.com",
    "linkedin": "https://www.linkedin.com/in/shifiamittal",
    "location": "Seattle, Washington",
    "tagline": "Enterprise AI platforms, agentic workflows, and the ML and data platforms underneath.",
    "description": "Shifia Mittal is a principal product manager who builds enterprise AI platforms, agentic workflows, and ML and data platforms. 11 years in product, 8 at Amazon. Based in Seattle."
  },
  "home": {
    "eyebrow": "Product management · Enterprise AI",
    "h1": "I build enterprise AI platforms, the agentic workflows that run on them, and the ML and data platforms <em>underneath</em>.",
    "lede": "Principal product manager with 11 years in product, 8 of them at Amazon. Most recently at Keystone.ai, where I led Deep Enterprise from a consulting practice to a product with $7.5M in ARR.",
    "facts": [
      [
        "Based in",
        "Seattle, Washington"
      ],
      [
        "Looking for",
        "Principal and Staff PM roles in enterprise AI, AI platforms and agents. Seattle or remote."
      ],
      [
        "Previously",
        "Keystone.ai, Amazon (8 years), Cognizant"
      ],
      [
        "Studied",
        "MBA, IIT Roorkee. B.E. Chemical Engineering, Thapar"
      ]
    ],
    "stats": [
      {
        "v": "100+",
        "l": "production models on a self-service MLOps platform I owned",
        "href": "/work/mdlc/"
      },
      {
        "v": "4 hrs/day → 4 hrs/week",
        "l": "planner review effort after launching a multi-agent forecasting system",
        "href": "/work/forecast-agent/",
        "small": true
      },
      {
        "v": "$7.5M",
        "l": "ARR from moving a consulting practice to a product",
        "href": "/work/deep-enterprise/"
      },
      {
        "v": "$71M",
        "l": "incremental spend from an ML credit product, 50K+ customers",
        "href": "/work/credit-products/"
      }
    ],
    "workIntro": "Nine case studies, in the order I would walk you through them. The first three are the work closest to what I want to do next.",
    "questionsIntro": "These are the three doubts I would have if I were reading this page. Short answers here, evidence in the case studies.",
    "questions": [
      {
        "q": "Is this an AI product manager, or an enterprise PM using the vocabulary?",
        "a": [
          "Machine learning has been the product itself, not a feature, in every role since 2018: recommendation and attribution products for sellers, a platform running 100+ production models, credit and fraud models, then agents. The agent work is the newest chapter. The discipline behind it is the same one I used to ship models at Amazon: launch gates, evaluation, monitoring, and autonomy matched to risk.",
          "What I don’t do is train models. Data scientists built them. I decide what to build, what good means, and when it is safe to ship."
        ],
        "links": [
          [
            "Forecast Agent",
            "/work/forecast-agent/"
          ],
          [
            "MDLC",
            "/work/mdlc/"
          ],
          [
            "Business Fraud Score",
            "/work/fraud-score/"
          ]
        ]
      },
      {
        "q": "Is she technical enough for a deeply technical role?",
        "a": [
          "Judge by the decisions. I chose batch scoring with a live eligibility check over real-time inference at checkout, which pulled the impact forward about three months. I took an IP blocklist out of a 22-week feature-store project and into a one-week refreshable cache, on the condition that it always loaded the latest list. I routed simple cases to cheaper models and cut agent run cost about 30%. I kept a forecasting ensemble and added the explanation layer instead of simplifying the model.",
          "I prototype in Codex and Claude Code. I also know where I slowed engineering down: early on I wrote SQL for the data platform myself. Stepping back to own the data model, contracts and guardrails is what got version one shipped in six weeks."
        ],
        "links": [
          [
            "Credit products",
            "/work/credit-products/"
          ],
          [
            "Business Fraud Score",
            "/work/fraud-score/"
          ],
          [
            "Data platform",
            "/work/data-platform/"
          ]
        ]
      },
      {
        "q": "Her domains are supply chain and fintech. Will that transfer?",
        "a": [
          "I have worked in five domains in eleven years: pricing, supply chain, ML platforms, credit and fraud, and enterprise agents. Each time I started from experts and primary sources. Before making model-governance decisions at Amazon, I read the Federal Reserve’s SR 11-7 guidance end to end.",
          "The problems that carry across domains are the ones I keep working on: grounding, evaluation, trust, safe autonomy, and getting AI through security review into a customer’s own environment. I haven’t worked inside a frontier lab. I bring the enterprise side: the buyer’s security team, the planner who doesn’t trust the output, and the regulator who asks how the model was validated."
        ],
        "links": [
          [
            "Deep Enterprise",
            "/work/deep-enterprise/"
          ],
          [
            "Data platform",
            "/work/data-platform/"
          ],
          [
            "About",
            "/about/"
          ]
        ]
      }
    ],
    "principlesIntro": "Four habits that show up in every case study.",
    "principles": [
      {
        "t": "Fix the bottleneck, not the model.",
        "d": "At Amazon the bottleneck wasn’t building models, it was the path to safe production. At Keystone it wasn’t accuracy, it was whether planners could act on a forecast.",
        "link": [
          "MDLC",
          "/work/mdlc/"
        ]
      },
      {
        "t": "Match autonomy to reversibility.",
        "d": "The forecasting agent acts alone only where actions are low-risk and reversible. The fraud score blocks only when it is very sure, and other controls handle the rest.",
        "link": [
          "Forecast Agent",
          "/work/forecast-agent/"
        ]
      },
      {
        "t": "Ship with a way to learn safely.",
        "d": "Shadow mode before launch. A three-week live shadow run before blocking anyone. A controlled 5% launch before extending credit to the full segment.",
        "link": [
          "Business Fraud Score",
          "/work/fraud-score/"
        ]
      },
      {
        "t": "Standardize the common 80%.",
        "d": "A platform is a decision about what stays the same. Standardize what every team needs, and leave the rest adaptable.",
        "link": [
          "Data platform",
          "/work/data-platform/"
        ]
      }
    ],
    "ctaH": "Hiring for an enterprise AI or AI platform role?",
    "ctaP": "I’m happy to walk through any of these case studies in more depth."
  },
  "about": {
    "h1": "I keep moving one layer down, to wherever the problem is hardest.",
    "lede": "Every product I’ve built turns a statistical output into a decision someone will trust and act on. The model is rarely the hard part.",
    "story": [
      "I studied chemical engineering at Thapar and then marketing and operations at IIT Roorkee. My first job was in pre-sales at Cognizant in Chennai, working with solution architects on infrastructure deals across Asia Pacific. It taught me how enterprise buyers decide, and it is still how I read a customer.",
      "In 2016 I joined Amazon and stayed eight years. I began in Pricing, benchmarking Amazon’s price perception across 800+ retailers in 17 countries and building self-service tools that 40+ pricing leaders used. Then I moved to supply chain and cost optimization, where I shipped ML products used by thousands of sellers. When the hard problem became getting models into production safely, I moved to the ML platform. When it became ML decisions with real money and real regulators attached, I moved to credit and fraud.",
      "In 2024 I joined Keystone.ai, an AI business inside a technology and economics advisory firm. I led Deep Enterprise from a consulting practice to a product, then the agents and the data platform that run on it. Together they cover the layers I care about: a platform, the agents on top of it, and the data underneath."
    ],
    "threadH": "What ties it together",
    "thread": [
      "Trust is the product. A forecast nobody acts on has no value, and neither does a fraud score that blocks good customers. I spend most of my time on explanation, evaluation, launch gates and monitoring, because that is where AI products succeed or fail in practice.",
      "I would rather ship a small thing that teaches me something than a large thing that doesn’t. Shadow mode, controlled launches and a deliberately manual first phase are my defaults."
    ],
    "timelineH": "Experience",
    "timeline": [
      [
        "2024–2026",
        "Principal Product Manager, Technical",
        "Keystone.ai",
        "Deep Enterprise, the forecasting agent, the enterprise data platform"
      ],
      [
        "2022–2024",
        "Senior Product Manager, Technical",
        "Amazon Financial Services",
        "SMB credit, fraud strategy, consumer credit"
      ],
      [
        "2020–2022",
        "Senior Product Manager, Technical",
        "Amazon ML platform",
        "MDLC, a self-service MLOps platform"
      ],
      [
        "2018–2020",
        "Product Manager",
        "Amazon Supply chain and cost optimization",
        "SPORT, TRACE and MOQ"
      ],
      [
        "2016–2018",
        "Product Manager",
        "Amazon Pricing",
        "Price perception across 800+ retailers"
      ],
      [
        "2015–2016",
        "Business Analyst",
        "Cognizant",
        "Pre-sales for infrastructure deals"
      ]
    ],
    "peopleH": "How I work with people",
    "people": [
      "At Keystone I set product direction with the CEO and CTO across 30+ engineers and scientists. I organized the product into three lanes with the CPO and ran weekly cross-team reviews.",
      "I grow other product managers. At Amazon I managed a program manager and wrote the promotion document that took them from L4 to L5. At Keystone I led three PMs on a dotted line. I have run 50+ hiring interviews across both companies.",
      "Writing is how I align people. A PRFAQ became the roadmap for the fraud score through its second version. A strategy document aligned the CEO and the President on the move from consulting to product. A privacy policy for ML models was adopted by about 20 Amazon Payments teams."
    ],
    "buildH": "What I build on my own",
    "build": [
      "I built an AI system to discover jobs, evaluate fit and shortlist roles. The first version let an LLM write search queries and decide when to stop. It missed jobs I knew existed, because the agent couldn’t tell whether its search was complete. I redesigned it as deterministic discovery (source-specific integrations, explicit pagination, retries, coverage checks) with agentic evaluation on top. Against known-job benchmark sets it reached 100% recall at Adobe (41 of 41), NVIDIA (35 of 35) and CrowdStrike (10 of 10), and it reports which sources returned partial results.",
      "The lesson transfers to client work: use an agent where judgment is needed, and keep the steps that must be complete and repeatable deterministic. I’m also exploring patent search, comparing lexical and semantic retrieval, citation expansion and reranking against an analyst-led process."
    ],
    "eduH": "Education",
    "edu": [
      [
        "MBA, Marketing and Operations",
        "Indian Institute of Technology Roorkee",
        "2013–2015"
      ],
      [
        "B.E., Chemical Engineering",
        "Thapar University",
        "2009–2013"
      ]
    ]
  },
  "contact": {
    "h1": "Let’s talk.",
    "lede": "I’m looking for Principal and Staff product management roles in enterprise AI, AI platforms and agents, and Head of Product roles where I own the product end to end. Based in Seattle, open to remote.",
    "helpful": "The most useful first message names the team, the problem, and what you’d want me to look at. I answer every note."
  }
}
```

(In `home.h1`, the `<em>` tag marks the single italic word. Render it as italic text, not HTML source.)

## Case study 01 content (add to cases.ts)

```json
{
  "slug": "deep-enterprise",
  "n": "01",
  "title": "Deep Enterprise: from consulting projects to an AI supply chain platform",
  "short": "Deep Enterprise",
  "blurb": "Moving Keystone from consulting to a product-led AI platform for Fortune 500 supply chains.",
  "org": "Keystone.ai",
  "domain": "Enterprise AI, supply chain",
  "role": "Principal PM, Technical. Strategy, roadmap, pricing and go-to-market.",
  "scope": "30+ engineers and scientists, with the CEO and CTO",
  "tags": [
    "Enterprise AI",
    "0→1",
    "Go-to-market"
  ],
  "headline": {
    "v": "$7.5M ARR",
    "l": "from a consulting-to-product pivot"
  },
  "metrics": [
    {
      "v": "$7.5M",
      "l": "ARR across 5 enterprise clients"
    },
    {
      "v": "21–26%",
      "l": "better forecast accuracy (WAPE) than the client’s incumbent tool, by level"
    },
    {
      "v": "6 → 4 mo",
      "l": "platform deployment time"
    },
    {
      "v": "$25M",
      "l": "annualized client savings"
    }
  ],
  "sections": [
    {
      "type": "prose",
      "h": "The starting point",
      "paras": [
        "Keystone delivered demand forecasting as consulting. Each client needed about seven people on site for six months or more, and revenue grew one-for-one with headcount.",
        "The client’s problem was familiar to any planner: inaccurate forecasts leading to overstock in some places and lost sales in others. Keystone’s problem was subtler. The same science, data engineering and interface work was being rebuilt from scratch for every client."
      ]
    },
    {
      "type": "pull",
      "text": "The same pipelines, models and screens were being rebuilt for every client. That was a product waiting to be defined."
    },
    {
      "type": "prose",
      "h": "My role",
      "paras": [
        "I wrote the strategy document that aligned the CEO and the President on becoming a product company, chose forecasting as the first product, and ran the roadmap with 30+ engineers and scientists in parallel lanes. With the CPO I organized the work into three lanes (customer data and deployment, forecasting models, the planner application) and ran weekly cross-team reviews. Customer feedback came in through lightweight interfaces from the first milestone. The platform MVP launched in three months."
      ]
    },
    {
      "type": "layers",
      "h": "What the platform does",
      "intro": "Four layers, built once and reused for every client.",
      "rows": [
        [
          "Data foundation",
          "ERP, point-of-sale, EDI and external demand signals, unified into model-ready inputs."
        ],
        [
          "AI forecasting",
          "Statistical, machine-learning, deep-learning and transformer models, with hierarchical reconciliation so forecasts agree from item level to total."
        ],
        [
          "Monitoring and trust",
          "Accuracy, bias and drift detection, plus explanations of what drove each forecast."
        ],
        [
          "Planner experience",
          "Forecast review, overrides and explanations in the planner’s workflow."
        ]
      ],
      "after": "Forecasting was the entry point. Recommendations and agents followed on the same platform (see the Forecast Agent case study)."
    },
    {
      "type": "decisions",
      "h": "Decisions that shaped it",
      "items": [
        {
          "t": "Productize what repeats. Keep client-specific work adaptable.",
          "d": "I productized data pipelines, ML pipelines, monitoring and the application, and left data and deployment client-specific at first. Moving from consulting to product needs a deliberate boundary between what you standardize and what stays adaptable."
        },
        {
          "t": "Deploy inside the client’s cloud, not as multi-tenant SaaS.",
          "d": "Leadership and investors wanted SaaS for the margins. Our enterprise clients had hard data-residency and environment-control requirements. I recommended a managed service in each client’s own environment, and answered the objection that it would slide us back into consulting by productizing deployment: infrastructure as code on AWS and Azure, reusable components and an upgrade process.",
          "cost": "About one month longer per deployment. It won two more clients with strict data-residency requirements that pure SaaS could not have served."
        },
        {
          "t": "Modular services instead of a monolith.",
          "d": "Fortune 500 procurement wanted selective deployment, reliability isolation and low cost of change. Engineering pushed back on the timeline, so I framed it as business risk rather than tech debt: about six extra weeks up front against a rewrite roughly ten times as costly later.",
          "cost": "Six extra weeks. The platform passed the flagship client’s security review on time, and a second client onboarded six months later with no refactor."
        },
        {
          "t": "Keep the sophisticated model. Build the layer that makes it trusted.",
          "d": "Planners at the flagship client overrode about half of the forecasts even though the platform was more accurate. Interviews and workflow observation surfaced two blockers: planners couldn’t see why a forecast changed, and forecasts were volatile. I kept the ensemble, added driver explanations, and moved retraining from weekly to quarterly plus on demand. I sequenced the work with RICE. I also separated two user types, planners who needed to trust the forecast and the client’s data scientists who needed to debug it, and served planners first because adoption depended on them.",
          "cost": "Forecast adoption rose from 50% to 60% on explainability alone. The agent took it to about 70%."
        },
        {
          "t": "Start with a deliberately manual phase.",
          "d": "For the first clients I ran about three months of free, hands-on support, roughly one person per client across science, engineering and product. I aligned executives on the cost because it showed which pain points deserved a product fix. After the platform enhancements, support effort per client fell to about 30% of where it started."
        },
        {
          "t": "Price by scope and capability.",
          "d": "I set tier-based subscription pricing. Tiers differed by scope (products and locations covered), by capability (forecasting, then recommendations, then agents) and by implementation. Managed services were included in the subscription at no extra charge."
        }
      ]
    },
    {
      "type": "table",
      "h": "Forecast accuracy against the incumbent",
      "intro": "Weighted absolute percentage error (WAPE) at the flagship Fortune 500 CPG client. Lower is better.",
      "cols": [
        "Forecast level",
        "Incumbent tool",
        "Deep Enterprise",
        "Improvement"
      ],
      "rows": [
        [
          "Item, customer, location",
          "77%",
          "61%",
          "21%"
        ],
        [
          "Item, customer",
          "68%",
          "53%",
          "22%"
        ],
        [
          "Item, location",
          "67%",
          "52%",
          "23%"
        ],
        [
          "Item",
          "57%",
          "42%",
          "26%"
        ]
      ]
    },
    {
      "type": "compare",
      "h": "Results",
      "rows": [
        {
          "label": "Platform deployment time",
          "before": "6 months",
          "after": "4 months",
          "note": ""
        },
        {
          "label": "Forecast adoption",
          "before": "50%",
          "after": "70%",
          "note": "Explainability took it to 60%, the agent to about 70%."
        },
        {
          "label": "Planner override rate",
          "before": "50%",
          "after": "20%",
          "note": "Cumulative across all interventions: explanations, retraining cadence, the agent, tiered autonomy and the retrieval pipeline."
        },
        {
          "label": "Revenue and impact",
          "before": "Consulting",
          "after": "$7.5M ARR",
          "note": "5 enterprise clients and $25M in annualized client savings."
        }
      ]
    },
    {
      "type": "prose",
      "h": "What I would do differently",
      "paras": [
        "I put too much early effort into model sophistication. The ensemble was accurate but volatile and hard to explain, and planners overrode it half the time. Explainability is a product problem, not only an ML problem. I now test whether users can explain and trust a model’s output before I invest in squeezing out more accuracy."
      ]
    }
  ],
  "demonstrates": [
    "0→1 strategy",
    "Enterprise go-to-market",
    "Pricing and packaging",
    "Architecture trade-offs",
    "Executive alignment"
  ],
  "note": "Client names are withheld. The flagship client is a Fortune 500 consumer packaged goods company."
}
```

When you are done, summarize the routes you created and anything you were unsure about. Do not add features that are not described here.
