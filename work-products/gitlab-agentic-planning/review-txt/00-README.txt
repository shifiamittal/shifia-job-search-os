# GitLab, Staff PM Agentic Planning: research pack

Prepared 2026-12-05 for the application to GitLab's Staff Product Manager, Agentic Planning role.

| File | What it is |
|---|---|
| `01-review-insights.md` | G2 and Capterra analysis: 850 recent reviews, 120 verified planning quotes, insights by surface |
| `02-social-mentions-analysis.md` + `data/social_mentions.csv` | 443 labelled public mentions (Hacker News, GitLab Forum, Stack Overflow, Reddit) with statistics |
| `03-product-teardown-and-recommendations.md` + `screenshots/` | 7 screenshots of GitLab's planning surfaces, what GitLab already ships, 7 recommendations |
| `data/` | CSV and JSON for all datasets, `stats.md` (full statistics). Raw scrapes are not kept in the repo because they include reviewer and poster names. |

## Does GitLab prefer Google Docs, Notion, or slides? **Google Docs.**

Evidence from GitLab's public handbook:
- "Every scheduled meeting should either have a **Google Presentation** (for example for functional updates that don't require participation) or a **Google Doc** (for most meetings) linked." ([Communication](https://handbook.gitlab.com/handbook/communication/))
- "All presentations are made in **Google Slides** using our templates." (same page)
- Live agendas and proposals are written in Google Docs, then the takeaways move into the handbook. ([Live doc meetings](https://handbook.gitlab.com/handbook/company/culture/all-remote/live-doc-meetings))
- Handbook-first culture: evergreen material lives in the handbook (a Git repository), and a one-time report that "won't be referred to beyond 2-3 weeks" can stay in a Google Doc or presentation. ([Communication](https://handbook.gitlab.com/handbook/communication/))
- Group conversation presentations should allow **editing or commenting** by everyone at GitLab. ([Group conversations](https://handbook.gitlab.com/handbook/group-conversations))
- **Notion:** I found no evidence GitLab uses it internally. The only Notion hit was a page from the separate GitLab Foundation.
- **PowerPoint:** not mentioned as a GitLab tool. Slides means Google Slides.

**Recommendation:** send the work product as a **Google Doc** with comment access turned on (they work async and comment inline). Follow their formatting rules: title as the top heading, sections starting at Heading 2, plain text. If they ask for a presentation, use Google Slides. Skip Notion and PowerPoint.

## Spend and method
- Apify (G2, Capterra, Reddit scrapes): **$4.22**, under the $5 cap announced beforehand.
- Everything else (Hacker News, Stack Overflow, GitLab Forum, GitLab docs and handbook): free public APIs and pages.
- Labelling: gpt-4o-mini (OpenAI), roughly a few cents, run on public text only.
- Not used: any login, cookie or personal session. A Reddit scraper that required a logged-in session was rejected.
- Not covered: TrustRadius (blocked), Gartner Peer Insights, X/Twitter, LinkedIn.

## Before you use any of this externally
1. **This pack is research, not the work product.** The `/work-product` skill caps a hiring-manager document at 2 pages, with a "Why Listen to Me" section and 3 to 5 research hooks. The next step is to condense this into one sharp Google Doc.
2. **Verify every quote you reuse** against its URL (`data/*.csv`). Excerpts are verbatim but truncated.
3. **Do not name people** from the posts. No usernames are stored.
4. **Be explicit about limits** in the doc: logged-out screenshots, LLM-assisted labels (about 80% accurate in my spot check), a thin Reddit sample.
5. **Don't claim hands-on use of the Planner Agent or Workplan** unless you try them first (Planner is on GitLab's Free tier with credits).
