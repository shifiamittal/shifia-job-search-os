# Part 2: 443 public mentions of GitLab planning, with statistics

**Dataset:** `data/social_mentions.csv` (also `.json`). One row per mention. Columns: source, date, URL, title, a verbatim excerpt (up to 600 characters), and labels for planning surface, sentiment, post type, theme, competitor named, AI-related, plus a one-line model summary. No usernames are stored.

## How the dataset was built (so you can defend it)

| Step | What happened |
|---|---|
| Collected | Hacker News (Algolia search API), Stack Overflow (Stack Exchange API), GitLab Forum (forum.gitlab.com search) and Reddit (Apify scraper, no login). |
| Filtered | Text must mention GitLab *and* a planning term (issue board, epic, roadmap, milestone, iteration, sprint, backlog, work item, agile, scrum, kanban, Jira, issue tracking, project management and similar). Very short posts dropped. |
| Candidate pool | 952 candidates chosen by planning-term density and recency, within a cap per source. |
| Labelled | Each candidate read by gpt-4o-mini, which first decided whether the text is *substantively* about GitLab planning. 509 of 952 were rejected as passing mentions or off-topic. |
| Result | **443 kept**: Hacker News 177, GitLab Forum 166, Stack Overflow 55, Reddit 45. 14 are from GitLab employees (flagged `vendor_voice`) and excluded from the user-voice statistics below, leaving n = 429. |

**Known weaknesses**
- **Reddit is thin (45).** Reddit's access to Apify's scraper was blocked part-way through, and I did not retry repeatedly. Reddit is under-represented relative to its real volume.
- **Not a random sample.** Posts were selected for planning-term density, so shares describe *this dataset*, not all GitLab users.
- **Source mix biases the picture.** Hacker News skews toward opinionated engineers and comparisons; the forum skews toward people stuck on a how-to problem; Stack Overflow is almost all questions. Years 2021 to 2022 are over-represented (74 and 69 mentions).
- **Label accuracy is about 80% in my spot check** (10 random rows; 2 were marginal). Statistics are directional. Confidence intervals below show sampling error only, not label error.
- Excerpts are the beginning of each post, so a post's key complaint can fall outside the 600 characters. Click the URL for context.
- The `theme` label "usability_complexity" absorbed 57% of rows because most forum and Stack Overflow posts are how-do-I questions. I do not draw conclusions from that bucket.

## The statistics (user voice, n = 429)

### Which planning surface do people discuss?
| Surface | Share |
|---|---|
| Jira / other trackers (comparison, integration, migration) | 21% |
| Epics and hierarchy | 17% |
| Milestones and iterations | 17% |
| Boards | 15% |
| Issues / work items | 13% |
| Roadmap | 7% |
| Backlog, project management, requirements, reporting | 9% |

**Jira is the center of gravity.** 119 posts (28%) name Jira as a comparison, and 30% (95% CI 26 to 35%) involve Jira as either competitor or surface. The next most-named tools are GitHub (16 posts) and Azure DevOps (5).

### What is the stance?
| Sentiment toward GitLab planning | Share (95% CI) |
|---|---|
| Neutral (mostly questions) | 50% (45 to 55%) |
| Negative | 20% (17 to 24%) |
| Positive | 15% (12 to 19%) |
| Mixed | 14% (11 to 17%) |

Among posts that take a stance (n = 210, i.e. positive, mixed or negative), by surface (surfaces with at least 10 such posts):

| Surface | n | Positive | Mixed | Negative |
|---|---|---|---|---|
| Boards | 35 | 51% | 11% | 37% |
| Issues / work items | 31 | 32% | 26% | 42% |
| Roadmap | 11 | 36% | 18% | 45% |
| Epics and hierarchy | 40 | 22% | 32% | 45% |
| Milestones and iterations | 28 | 21% | 11% | **68%** |
| Jira / other trackers | 52 | 25% | 44% | 31% |

**Boards are GitLab's best-liked planning surface; milestones/iterations and epics are the most criticized.** The most-engaged post in the whole set is a 2016 Reddit thread titled "GitLab has added a kanban issue management board (and it is awesome)" (score 1,333).

### Is it getting better?
Negative share among stance-taking posts: 2015 to 2019: 35% (n = 49); 2020 to 2022: 39% (n = 80); 2023 to 2026: 48% (n = 81). The upward drift has overlapping confidence intervals (for example 23 to 49% vs 38 to 59%), so I would call it "no sign of improvement" rather than "getting worse".

### What kind of posts are they?
Questions 42%, comparisons 23%, complaints 12%, feature requests 11%, praise 4%, migration stories 2%. **76 questions are about epics, milestones or iterations,** i.e. people can't work out how these concepts fit together. A forum user in 2022 wrote that epics "cannot be added to a sprint (iteration or milestone which, by the way, are also quite confusing)".

### Paid-tier friction
16 posts (4%) are mainly about features being locked to paid tiers; 8 are negative. 7 of the 16 are about epics. One 2023 Hacker News commenter: "multi-level epics are only available at Gitlab's $99 per user per month level. We wanted to use them, but it's not worth that much. Jira is a lot more flexible and cost effective in this regard." (A user's claim; I did not verify the price.)

### AI in planning
| Period | AI-related posts |
|---|---|
| 2013 to 2023 | 1 of 313 |
| 2024 | 1 of 48 |
| 2025 | 3 of 30 |
| 2026 | 6 of 38 |

11 of 429 overall (3%; CI 1 to 5%), but **9 of the 68 posts from 2025 to 2026 (13%)**. The topic did not exist in this conversation before 2025. What people say:
- Using agents through MCP to act on tickets: "I used a JIRA mcp and a gitlab mcp, and just have the corporate AI just "do" a couple of well defined and well scoped tickets" (Hacker News, 2025-12-24).
- The cost of that approach: "the Jira and GitLab MCPs were consuming an excessive amount of tokens." (Hacker News, 2026-09-21)
- Builders creating their own bridge from conversation to tickets: a 2026 Show HN tool reads a meeting transcript and creates work in GitLab.
- A product owner asking whether GitLab's agent helps with the *state of a backlog*: "I realize the focus of Duo, and all of GitLab, is not in the planning stages of work. I am a PO who has inherited a large backlog which has been maintained, neglected, and reorganized by several folks over a couple of years." (Reddit, 2025-09-25)

## Insights worth using

1. **Planning pain is about structure, not features.** Many questions are about how epics, milestones and iterations relate. For an agent that proposes or executes work, the data model has to be legible first.
2. **Jira is the benchmark, and the comparison is about flexibility across teams**: "Probably the biggest one vs Gitlab is cross-team functionality. Jira is very configurable that way, allowing you to share issues, epics, etc, in a very granular way. Gitlab was designed to tie things to repos directly." (Hacker News, 2022-04-11). That matches the portfolio-planning part of the JD.
3. **Early adopters are bridging agents and trackers on their own** (MCP, transcript-to-ticket tools, token-cost workarounds). That is real demand for agent-friendly planning data, and evidence that the cost of feeding planning context to agents is a live problem.
4. **Almost nobody asks for budget-aware planning yet.** Posts about cross-team portfolio alignment are 1% of the dataset, and none of the 11 AI-related posts is about budgeting agent spend per work item (one is about token cost of tool calls). The JD asks whether to connect planning to budgets; this data says that is a bet, not a demand signal.

## Top posts by engagement (user voice)
See `data/stats.md` for the full list. Sort `social_mentions.csv` by `score` to find the highest-signal threads.
