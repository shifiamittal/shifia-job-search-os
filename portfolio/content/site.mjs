// Site-wide facts and page copy. Edit here, then run `node build.mjs`.
// Every number on the site traces to context-library/experience-library.md.
// Anything not yet confirmed is listed in CONFIRM-BEFORE-PUBLISH.md.

export const site = {
  name: "Shifia Mittal",
  domain: "https://shifiamittal.com",
  title: "Principal Product Manager, Technical",
  email: "shifia.mittal09@gmail.com",
  linkedin: "https://www.linkedin.com/in/shifiamittal",
  location: "Seattle, Washington",
  tagline: "Enterprise AI platforms, agentic workflows, and the ML and data platforms underneath.",
  description:
    "Shifia Mittal is a principal product manager who builds enterprise AI platforms, agentic workflows, and ML and data platforms. 11 years in product, 8 at Amazon. Based in Seattle.",
};

export const home = {
  eyebrow: "Product management · Enterprise AI",
  h1: "I build enterprise AI platforms, the agentic workflows that run on them, and the ML and data platforms <em>underneath</em>.",
  lede:
    "Principal product manager with 11 years in product, 8 of them at Amazon. Most recently at Keystone.ai, where I led Deep Enterprise from a consulting practice to a product with $7.5M in ARR.",
  facts: [
    ["Based in", "Seattle, Washington"],
    ["Looking for", "Principal and Staff PM roles in enterprise AI, AI platforms and agents. Seattle or remote."],
    ["Previously", "Keystone.ai, Amazon (8 years), Cognizant"],
    ["Studied", "MBA, IIT Roorkee. B.E. Chemical Engineering, Thapar"],
  ],
  stats: [
    { v: "100+", l: "production models on a self-service MLOps platform I owned", href: "/work/mdlc/" },
    { v: "4 hrs/day → 4 hrs/week", l: "planner review effort after launching a multi-agent forecasting system", href: "/work/forecast-agent/", small: true },
    { v: "$7.5M", l: "ARR from moving a consulting practice to a product", href: "/work/deep-enterprise/" },
    { v: "$71M", l: "incremental spend from an ML credit product, 50K+ customers", href: "/work/credit-products/" },
  ],
  workIntro:
    "Nine case studies, in the order I would walk you through them. The first three are the work closest to what I want to do next.",
  questionsIntro:
    "These are the three doubts I would have if I were reading this page. Short answers here, evidence in the case studies.",
  questions: [
    {
      q: "Is this an AI product manager, or an enterprise PM using the vocabulary?",
      a: [
        "Machine learning has been the product itself, not a feature, in every role since 2018: recommendation and attribution products for sellers, a platform running 100+ production models, credit and fraud models, then agents. The agent work is the newest chapter. The discipline behind it is the same one I used to ship models at Amazon: launch gates, evaluation, monitoring, and autonomy matched to risk.",
        "What I don’t do is train models. Data scientists built them. I decide what to build, what good means, and when it is safe to ship.",
      ],
      links: [
        ["Forecast Agent", "/work/forecast-agent/"],
        ["MDLC", "/work/mdlc/"],
        ["Business Fraud Score", "/work/fraud-score/"],
      ],
    },
    {
      q: "Is she technical enough for a deeply technical role?",
      a: [
        "Judge by the decisions. I chose batch scoring with a live eligibility check over real-time inference at checkout, which pulled the impact forward about three months. I took an IP blocklist out of a 22-week feature-store project and into a one-week refreshable cache, on the condition that it always loaded the latest list. I routed simple cases to cheaper models and cut agent run cost about 30%. I kept a forecasting ensemble and added the explanation layer instead of simplifying the model.",
        "I prototype in Codex and Claude Code. I also know where I slowed engineering down: early on I wrote SQL for the data platform myself. Stepping back to own the data model, contracts and guardrails is what got version one shipped in six weeks.",
      ],
      links: [
        ["Credit products", "/work/credit-products/"],
        ["Business Fraud Score", "/work/fraud-score/"],
        ["Data platform", "/work/data-platform/"],
      ],
    },
    {
      q: "Her domains are supply chain and fintech. Will that transfer?",
      a: [
        "I have worked in five domains in eleven years: pricing, supply chain, ML platforms, credit and fraud, and enterprise agents. Each time I started from experts and primary sources. Before making model-governance decisions at Amazon, I read the Federal Reserve’s SR 11-7 guidance end to end.",
        "The problems that carry across domains are the ones I keep working on: grounding, evaluation, trust, safe autonomy, and getting AI through security review into a customer’s own environment. I haven’t worked inside a frontier lab. I bring the enterprise side: the buyer’s security team, the planner who doesn’t trust the output, and the regulator who asks how the model was validated.",
      ],
      links: [
        ["Deep Enterprise", "/work/deep-enterprise/"],
        ["Data platform", "/work/data-platform/"],
        ["About", "/about/"],
      ],
    },
  ],
  principlesIntro: "Four habits that show up in every case study.",
  principles: [
    {
      t: "Fix the bottleneck, not the model.",
      d: "At Amazon the bottleneck wasn’t building models, it was the path to safe production. At Keystone it wasn’t accuracy, it was whether planners could act on a forecast.",
      link: ["MDLC", "/work/mdlc/"],
    },
    {
      t: "Match autonomy to reversibility.",
      d: "The forecasting agent acts alone only where actions are low-risk and reversible. The fraud score blocks only when it is very sure, and other controls handle the rest.",
      link: ["Forecast Agent", "/work/forecast-agent/"],
    },
    {
      t: "Ship with a way to learn safely.",
      d: "Shadow mode before launch. A three-week live shadow run before blocking anyone. A controlled 5% launch before extending credit to the full segment.",
      link: ["Business Fraud Score", "/work/fraud-score/"],
    },
    {
      t: "Standardize the common 80%.",
      d: "A platform is a decision about what stays the same. Standardize what every team needs, and leave the rest adaptable.",
      link: ["Data platform", "/work/data-platform/"],
    },
  ],
  ctaH: "Hiring for an enterprise AI or AI platform role?",
  ctaP: "I’m happy to walk through any of these case studies in more depth.",
};

export const about = {
  h1: "I keep moving one layer down, to wherever the problem is hardest.",
  lede:
    "Every product I’ve built turns a statistical output into a decision someone will trust and act on. The model is rarely the hard part.",
  story: [
    "I studied chemical engineering at Thapar and then marketing and operations at IIT Roorkee. My first job was in pre-sales at Cognizant in Chennai, working with solution architects on infrastructure deals across Asia Pacific. It taught me how enterprise buyers decide, and it is still how I read a customer.",
    "In 2016 I joined Amazon and stayed eight years. I began in Pricing, benchmarking Amazon’s price perception across 800+ retailers in 17 countries and building self-service tools that 40+ pricing leaders used. Then I moved to supply chain and cost optimization, where I shipped ML products used by thousands of sellers. When the hard problem became getting models into production safely, I moved to the ML platform. When it became ML decisions with real money and real regulators attached, I moved to credit and fraud.",
    "In 2024 I joined Keystone.ai, an AI business inside a technology and economics advisory firm. I led Deep Enterprise from a consulting practice to a product, then the agents and the data platform that run on it. Together they cover the layers I care about: a platform, the agents on top of it, and the data underneath.",
  ],
  threadH: "What ties it together",
  thread: [
    "Trust is the product. A forecast nobody acts on has no value, and neither does a fraud score that blocks good customers. I spend most of my time on explanation, evaluation, launch gates and monitoring, because that is where AI products succeed or fail in practice.",
    "I would rather ship a small thing that teaches me something than a large thing that doesn’t. Shadow mode, controlled launches and a deliberately manual first phase are my defaults.",
  ],
  timelineH: "Experience",
  timeline: [
    ["2024–2026", "Principal Product Manager, Technical", "Keystone.ai", "Deep Enterprise, the forecasting agent, the enterprise data platform"],
    ["2022–2024", "Senior Product Manager, Technical", "Amazon Financial Services", "SMB credit, fraud strategy, consumer credit"],
    ["2020–2022", "Senior Product Manager, Technical", "Amazon ML platform", "MDLC, a self-service MLOps platform"],
    ["2018–2020", "Product Manager", "Amazon Supply chain and cost optimization", "SPORT, TRACE and MOQ"],
    ["2016–2018", "Product Manager", "Amazon Pricing", "Price perception across 800+ retailers"],
    ["2015–2016", "Business Analyst", "Cognizant", "Pre-sales for infrastructure deals"],
  ],
  peopleH: "How I work with people",
  people: [
    "At Keystone I set product direction with the CEO and CTO across 30+ engineers and scientists. I organized the product into three lanes with the CPO and ran weekly cross-team reviews.",
    "I grow other product managers. At Amazon I managed a program manager and wrote the promotion document that took them from L4 to L5. At Keystone I led three PMs on a dotted line. I have run 50+ hiring interviews across both companies.",
    "Writing is how I align people. A PRFAQ became the roadmap for the fraud score through its second version. A strategy document aligned the CEO and the President on the move from consulting to product. A privacy policy for ML models was adopted by about 20 Amazon Payments teams.",
  ],
  buildH: "What I build on my own",
  build: [
    "I built an AI system to discover jobs, evaluate fit and shortlist roles. The first version let an LLM write search queries and decide when to stop. It missed jobs I knew existed, because the agent couldn’t tell whether its search was complete. I redesigned it as deterministic discovery (source-specific integrations, explicit pagination, retries, coverage checks) with agentic evaluation on top. Against known-job benchmark sets it reached 100% recall at Adobe (41 of 41), NVIDIA (35 of 35) and CrowdStrike (10 of 10), and it reports which sources returned partial results.",
    "The lesson transfers to client work: use an agent where judgment is needed, and keep the steps that must be complete and repeatable deterministic. I’m also exploring patent search, comparing lexical and semantic retrieval, citation expansion and reranking against an analyst-led process.",
  ],
  eduH: "Education",
  edu: [
    ["MBA, Marketing and Operations", "Indian Institute of Technology Roorkee", "2013–2015"],
    ["B.E., Chemical Engineering", "Thapar University", "2009–2013"],
  ],
};

export const contact = {
  h1: "Let’s talk.",
  lede:
    "I’m looking for Principal and Staff product management roles in enterprise AI, AI platforms and agents, and Head of Product roles where I own the product end to end. Based in Seattle, open to remote.",
  helpful:
    "The most useful first message names the team, the problem, and what you’d want me to look at. I answer every note.",
};
