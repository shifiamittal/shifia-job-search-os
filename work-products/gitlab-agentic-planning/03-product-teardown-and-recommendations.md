# Part 3: GitLab's planning workflows today, and where agentic planning should go next

**Captured:** 2026-12-05, from gitlab.com, **logged out**, using GitLab's own public projects (`gitlab-org/gitlab` and the `gitlab-org` group). No login, no personal session. Screenshots are in `screenshots/`.

**Read this first: what GitLab has already built.** An obvious "add AI to planning" pitch would repeat work GitLab already ships. From GitLab's own documentation:

| Already exists | Detail (from docs) |
|---|---|
| **Planner Agent** | Chat agent for planning. Beta in 18.6, generally available in 18.8, on the Free tier with GitLab Credits in 18.10. Prioritization (RICE, MoSCoW, WSJF), work breakdown, status summaries, backlog cleanup (stale and duplicate items), creating and editing work items "when asked or after it asks for confirmation". Linked-item relationships and saved views in 19.2. [Docs](https://docs.gitlab.com/user/duo_agent_platform/agents/foundational_agents/planner/) |
| **Workplan** (beta in 19.7) | A Markdown "How" document attached to an issue or task. The description holds intent ("what and why"); the workplan holds the implementation plan. An agent drafts it, asks questions, and **pauses for human review before any work starts.** Has a readiness score and an "Implement" action that starts the Duo Developer agent. [Docs](https://docs.gitlab.com/user/work_items/workplan/), [design doc](https://handbook.gitlab.com/handbook/engineering/architecture/design-documents/spec_driven_development/work_plan/) |
| **Orbit** | A knowledge graph the Planner Agent can use for cross-project dependencies and similar past work. |

So the question for this role is not "should planning have AI?" It is **what is missing between a chat agent that helps a PM plan and agents that actually carry out planned work, safely, at team and company scale.**

## 1. What the product looks like today (screenshots)

### Work items list: issues and epics are now one thing
![Work items list](screenshots/01-issues-list.png)
- GitLab has merged "issues" into a unified **Work items** view (49,235 open in this project).
- Each row carries up to about 15 colored labels. Labels are doing real planning work: `devops::`, `group::`, `section::`, `workflow::`, `type::`, priority-style tags, and bot-applied tags (`auto updated`, `automation:ml`).
- Per-row signals are comments and thumbs-up counts, a status chip (New, In dev, Start) and a milestone ("Backlog"). There is nothing about who or what will do the work, how ready it is, or what it will cost.

### Issue board: labels are the columns
![Issue board](screenshots/02-issue-board.png)
- Columns are label-driven (`workflow::in dev`, `workflow::in review`). Cards show title, labels, ID, milestone, status chip, assignee avatar and a health chip ("On track").
- A card in the "in review" column carries `missed:19.0`, `missed:19.1`, `missed:19.2` and more, a **manually maintained slip history stored as labels**.
- (The red "error fetching a list" banner is a logged-out load error, not a design choice.)

### Epics: the hierarchy is clear, the content is free text
![Epics list](screenshots/03-epics-list.png)
![Epic detail](screenshots/07-epic-detail.png)
- 10,216 open epics. Epic detail shows a parent chain, free-form description (here: Description, Proposal, Documentation blurb, Details), and a side panel with **Status, Assignees, Labels, Parent, Weight, Milestone, Dates (fixed or inherited)**.
- In the viewport I captured, there is no structured field for the goal or success measure, acceptance criteria, whether an agent can take the work, spend, or a decision record. (The page continues below the fold; I did not scroll.)

### Roadmap, milestones, iterations
![Roadmap](screenshots/04-roadmap.png)
![Iteration cadences](screenshots/06-iterations.png)
![Milestones](screenshots/05-milestones.png)
- Roadmap: timeline of epics and a milestone track, with progress by weight (the URL parameter is `progress=WEIGHT`). In my capture, bar titles overlap and the left list is empty, so **I cannot judge the roadmap's usability from this**; it may be a logged-out rendering quirk.
- Iteration cadences: GitLab plans in team cadences ("AI Engineering, every 2 weeks", "Plan stage, every week").
- Project milestones: the project's list has 1 open (a test) and 28 closed. GitLab's own teams appear to plan through group cadences and the roadmap, not project milestones, which is consistent with the 68% negative stance on milestones/iterations in Part 2. (Inference.)

**Caveat on everything above:** `gitlab-org/gitlab` is GitLab's own, very large project and is not a typical customer setup. Use it to see what the product supports, not how typical customers use it.

## 2. Where the opening is

What I can see, from docs and screenshots, is a **human-initiated assistant** (ask the Planner) and a **per-item agent handoff** (write a workplan, review it, click Implement). The gaps below are hypotheses. Each says what I would check first.

| Gap | Evidence | What I'd verify |
|---|---|---|
| Delegation is per item, not by policy | Planning is switched on per work item (`ai_planning_enabled`); "Implement" is a button on each item; docs say a workplan is not needed for small, well-understood changes. | Whether any group-level rule decides which classes of work agents may take. |
| Intent can't be planned at the level where goals live | Docs: "You cannot generate a workplan for a work item in a group", so epics are out of scope. | Whether epic-level breakdown exists in the Planner Agent only as chat. |
| Decisions have no home | Part 2: cross-team and traceability pain. The workplan has question threads, but other decisions live in comments. | How agents are told about past decisions. |
| Status is pulled, not pushed | The Planner writes status when asked. Reviews ask for status on dashboards (Part 1). | Whether GitLab detects status drift on its own. |
| No cost in the plan | Planner uses GitLab Credits, but the work item side panel and roadmap show weight, not spend. | Whether credit spend is visible per item or epic. |

## 3. Recommendations

Ordered by (strength of evidence × how soon it matters). Each includes the capability, the UX, and how I'd know it works.

### R1. Status that follows the evidence, with a human confirming
- **Problem:** status goes stale, and sprint time goes to chasing it. (My own pain at Keystone; Capterra: "It will be nice if the issues' status are shown in the dashboard." Board tedium in G2.)
- **Capability:** each item's state is *proposed* from evidence (MR opened, pipeline red, no activity in N days, agent run waiting on input). Drift is flagged ("In dev, no activity in 6 days"). A weekly digest is generated per audience (team, leadership, customer) for the PM to review and send.
- **UX:** card shows an "evidence" cue (last real activity) next to the manual status; a "needs a human" inbox lists drift and awaiting-input items; one-click confirm or edit.
- **Guardrail:** nothing goes to customers or leadership unreviewed.
- **Measure:** time PMs spend on status per sprint; share of items whose status changes within 48 hours of the evidence; correction rate on proposals.
- **Why first:** strongest evidence, low risk, and builds the trust data that R3 needs.

### R2. A decision record that agents and people both read
- **Problem:** decisions made in meetings, chat, or MR threads never reach the board; long comment threads go unread; people re-explain. (Same pattern in my Keystone work.) GitLab's strength is linkage (issues, MRs, deploys); decisions are the missing link.
- **Capability:** a Decision object on a work item (what, why, who, date, supersedes). Agents *propose* decisions from MR discussions and meeting notes; a person confirms. Confirmed decisions are included in an agent's working context so it doesn't re-argue them, and shown in status.
- **UX:** a Decisions tab on epics; a chip on cards ("2 open decisions"); a "what changed and why" summary at the top of a long thread.
- **Measure:** share of priority changes with a recorded decision; reduction in repeated clarification questions.

### R3. Delegation policy, launched in shadow mode
- **Problem:** handing work to an agent is a manual per-item decision.
- **Capability:** a group-level policy that maps work type, readiness score and risk labels to a delegation level: *human only → agent drafts → agent implements, human reviews → agent implements and merges to a gated stage*. **Ship it in shadow mode first**: the policy only *shows* what it would have delegated over the last 4 weeks and how often a person would have agreed.
- **UX:** a policy page with an impact preview ("of your last 200 closed items, 38 would be delegable at level 2"); a delegation badge on each item.
- **Measure:** agreement rate between the policy and humans in shadow mode (gate to go live, for example ≥70% acceptance); reversal rate after launch.
- **Why I'd propose it:** it is the same pattern I used for a forecasting agent at Keystone (shadow-mode gates above 70% acceptance; share of agent actions left unreversed rising from 30% to 80%). It is also my least-verified gap (see "What I'd verify"), so I'd confirm first that GitLab doesn't already have a policy layer.

### R4. Plan an epic as a reviewable tree, not item by item
- **Problem:** workplans work per issue or task; goals live in epics. A PO who "inherited a large backlog" (Reddit, 2025) wants help at the backlog level.
- **Capability:** "Plan this epic" proposes the full tree (epic → issues → tasks) with, per node, a readiness score, a proposed owner type (human or agent) and open questions.
- **UX:** review it like a code diff: accept, edit or reject per node, comment inline; approve the tree in one pass. Questions appear in the tree.
- **Measure:** share of proposed nodes accepted unchanged; time from epic creation to a reviewed plan.

### R5. Readiness at ticket creation, for humans too
- **Problem:** tickets are unclear, engineers skip them, and details get added later (my frustration; G2: adding detail takes "multiple clicks").
- **Capability:** the readiness score that workplans have after the fact is shown **while a ticket is being written**, with specific gaps ("no acceptance criteria", "no owner for the open question").
- **UX:** a small readiness meter in the create form and on the board card; a "complete this ticket" suggestion that asks questions rather than writing fiction.
- **Measure:** share of items that move to "in progress" with no later edits to scope; reopen rate.

### R6. Cards and fields: typed fields instead of label soup
- **Problem:** screenshots show 10 to 15 labels per card, including `missed:19.x` slip history. Labels carry process state that a typed field would handle better, and the card hides what a planner needs.
- **Capability and UX:** typed fields for work type, stage, group and workflow state; a configurable card face per role. The planner's card shows: owner (human or agent), readiness, next human action, open decisions. Keep labels for free tagging.
- **Caveat:** GitLab's own label use is extreme, so check what typical customers do before investing.

### R7. Spend and capacity in the plan (a bet, not a demand signal)
- **JD link:** "connect work to business priorities and budgets."
- **Capability:** estimated and actual agent credits per item and epic; optional budget on an epic with "pause and ask a human at 80%"; the roadmap shows agent capacity next to human capacity.
- **Honest status:** I found almost no user demand for this (Part 2: 1% of mentions touch portfolio alignment; none ask about agent spend per item). Treat it as a hypothesis to test with 5 to 8 customer interviews, not a roadmap item.

## 4. What I would not build
- **A second planning chatbot.** The Planner Agent exists; the gap is policy, evidence and review.
- **Automatic reprioritization that overrides a PM.** Recommend, rank and explain; don't decide.
- **Auto-sending status to customers or leadership.** Always reviewed.
- **A Jira replacement for non-developers.** Reviews and social posts show GitLab wins on code-linked planning. Win there first.

## 5. Suggested order and how to test

| Order | Item | Evidence | Risk | First test |
|---|---|---|---|---|
| 1 | R1 Evidence-based status | Strong | Low | Proposals in shadow for 3 teams; measure correction rate |
| 2 | R2 Decision record | Medium | Medium | Agent-proposed decisions on 2 epics; measure confirmation rate |
| 3 | R3 Delegation policy | Medium (strategic) | High | Shadow mode on 1 group's last 200 items |
| 4 | R5 Readiness at creation | Medium | Low | A/B in the create form |
| 5 | R4 Epic as tree | Medium | Medium | Dogfood on GitLab's own epics |
| 6 | R6 Typed fields | Weak | Medium | Interview customers first |
| 7 | R7 Spend in the plan | Very weak | Medium | 5 to 8 customer interviews |

## 6. What I could not verify (say so if asked)
- Everything is from a **logged-out** view and public docs. I have not used the Planner Agent or Workplan; I'm relying on documentation, which may be ahead of or behind what customers see.
- I have no adoption data for Planner or Workplan, no GitLab internal metrics, and no access to the Ultimate-tier views behind login (for example health, burndown, portfolio views).
- Docs mirrored on other sites sometimes disagree with the current GitLab docs; I used the official docs.
- Proposed measures (≥70% acceptance, 48 hours, and so on) are starting points from my past work, not GitLab baselines.
