# Part 1: What G2 and Capterra reviewers say about GitLab's planning surfaces

**Role:** Staff PM, Agentic Planning (GitLab). **Prepared:** 2026-12-05.
**Data:** `data/reviews_planning_mentions.csv` (120 verified quotes). Every quote below is copied verbatim from a review; the extraction code rejects any quote that is not an exact substring of the review text.

## What was (and wasn't) covered

| | G2 | Capterra |
|---|---|---|
| Reviews scanned | 400 most recent (Jan 2022 to Dec 2026) | 450 most recent (Nov 2022 to Nov 2026) |
| Average rating in sample | 4.51 | 4.61 |
| Reviews that contain any planning keyword (issue tracking, board, epic, milestone, roadmap, sprint, Jira, backlog, ticket, project management) | 109 (27%) | 98 (22%) |

- **TrustRadius and Gartner Peer Insights were not covered.** TrustRadius blocked automated access. I did not try other review sites.
- **Only the most recent reviews were pulled**, not every review GitLab has. Capterra lists about 1,200 reviews, so this is roughly the newest third.
- **Planning is a small part of what reviewers write about.** 207 of 850 reviews (24%) use a planning word, mostly as one bullet in an "all-in-one platform" list. Only 73 (9%) contain a comment I could extract about how planning works. Of those, 113 comments are substantive (the reviewer says something specific) and 7 are passing mentions.
- **Sentiment labels come from an LLM** (gpt-4o-mini) reading each review. Sample sizes per surface are small (single digits for most), so treat the per-surface split as directional, not statistical.

## The headline

**Reviewers value GitLab's planning because it is attached to the code, not because it is a good planning tool.** Of 120 planning mentions, 68 were tagged "all-in-one value" and 91 of the 113 substantive comments are positive. The praise is almost always about linkage:

> "Having issues, merge requests, and deployments linked together also improved traceability and made collaboration across teams much smoother." (G2, 2026-12-03)

> "when issues are discovered, i can track them from detection through resolution with full context and history." (G2, 2026-04-07)

The 20 negative or mixed comments are about what planning feels like as a *standalone* tool, and they come disproportionately from people who consume plans (CTO, Associate Director, Director of Product Marketing, Head of QA) rather than from developers. That is a small sample, but it fits the pattern in the social data (Part 2): developers are comfortable, planners and managers are not.

## Insights by surface

### 1. Issues and work items (57 mentions, the largest group)
- **Praise:** one place for tasks, bugs and code; traceability from issue to MR to deploy.
- **Friction is in creating and enriching tickets:**
  - "it's difficult to add a new task in GitLab because it allows only the title but to add details we need to click multiple times." (G2, 2023-02-13, Associate Director)
  - "It will be nice if the issues' status are shown in the dashboard." (Capterra, 2023-07-12)
  - "Issue management in the context of an entire project is virtually impossible" (Capterra, 2023-06-19, Director of Product Marketing)
- **Insight:** the unit of work is fine; the effort of making a ticket *good enough to act on*, and seeing status across many of them, is where reviewers feel it. Both matter more when agents act on tickets.

### 2. Boards (14 mentions)
- Mostly praised as a lightweight Kanban inside the same tool ("The repository can show issues in a Kanban style format making it easier to see tickets linked to MR requests and workflows", G2, 2025-01-28).
- Complaints are about effort and fit: "managing a board and moving tasks around is pretty tedious." (G2, 2022-01-24). One reviewer says it lacks a board like GitHub's (G2, 2024-02-14).
- **Insight:** boards are valued as a view of code-linked work, and the tedium is manual card movement, which is exactly the status-maintenance work agents could do.

### 3. Milestones and iterations (13 mentions)
- Sprint-style planning is praised as simple: "Sprint planning is simpler compared to other tools." (G2, 2025-12-18).
- The complaints are about visibility: "The priorities and milestones are not presented in a particularly visible manner." (G2, 2023-03-16). A Capterra reviewer says something similar: "The milestones/priorities are not presented in a very visual way." (2023-03-07).
- **Insight:** planning artefacts exist but are not surfaced where decisions are made.

### 4. Roadmaps (3 mentions, all critical)
- "Its gantt chart roadmap view is limited and lacks enough features to be useful." (G2, 2023-04-21, 2 stars)
- "Roadmapping and project management is a nightmare" (Capterra, 2023-06-19, Director of Product Marketing)
- **Insight:** very few reviewers mention roadmaps, and every one who does is negative. A small signal, but it is the surface most tied to the "connect delivery to business priorities" part of the JD.

### 5. Epics and hierarchy (2 mentions, but substantive)
- From a CTO (G2, 2022-06-15): "The planning capabilities of having tasks and epics are not sufficient for larger teams or project setups, where you have several small and independent repositories." and "it was not really intuitive for us to map the scrum process to the provided issue planning components."
- **Insight:** the pain appears when planning has to span many repositories and teams, which is where portfolio planning lives.

### 6. Jira comparison and customization (9 mentions)
- "Unlike something like JIRA, the customisation options for reports are limited." (G2, 2025-01-28, Head of QA)
- "It doesn't automatically link Jira tickets to solution branches." (G2, 2023-03-31)
- **Insight:** when reviewers compare, they compare on reporting and configurability, not on core issue tracking.

### 7. AI in planning (1 mention)
- Essentially absent from reviews. AI shows up in the social data from 2025 on (Part 2), but reviewers have not yet connected it to planning.

## What this means for the role

1. **Don't pitch "a better Jira."** Reviewers don't want that; they want planning that stays attached to code and gets less manual. The strength to protect is the issue → MR → deploy linkage.
2. **Manual upkeep is the consistent complaint** (task creation clicks, card movement, status not visible). These are the jobs most open to agent help.
3. **Roadmap and portfolio feedback is rare but sharp.** The JD's "business priorities and budgets" question is where users are least served, and also where I found the least evidence of explicit demand. Say so in the interview rather than inventing demand.
4. **Reviews are the weakest source for this role.** Planning is a minor topic and reviewers skew toward developers and positive ratings. Part 2 and the screenshots carry more weight.

## Limits to state if asked
- Reviews are self-selected, and some may be incentivized.
- I didn't weigh by reviewer company size; the sample is mostly small and mid-size teams.
- A quote about "Jira" or "task management" may refer to a competitor's feature rather than GitLab's.
