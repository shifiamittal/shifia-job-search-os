# Social mention statistics

Dataset: 443 labelled mentions (14 from GitLab employees, excluded from user-voice stats -> n=429).

## By source
- Hacker News: 177 (40%)
- GitLab Forum: 166 (37%)
- Stack Overflow: 55 (12%)
- Reddit: 45 (10%)

## By year
- 2013: 1
- 2014: 3
- 2015: 6
- 2016: 18
- 2017: 22
- 2018: 19
- 2019: 24
- 2020: 37
- 2021: 74
- 2022: 69
- 2023: 52
- 2024: 48
- 2025: 32
- 2026: 38

## Surface (user voice)
- jira_or_other_tracker: 90 (21%)
- epics_hierarchy: 75 (17%)
- milestones_iterations: 75 (17%)
- boards: 64 (15%)
- issues_work_items: 57 (13%)
- roadmap_timeline: 30 (7%)
- backlog_prioritization: 16 (4%)
- general_project_mgmt: 15 (3%)
- requirements_specs: 4 (1%)
- reporting_time_tracking: 3 (1%)

## Sentiment toward GitLab planning (user voice, all posts)
- negative: 20% (87/429; 95% CI 17-24%)
- mixed: 14% (58/429; 95% CI 11-17%)
- neutral: 50% (215/429; 95% CI 45-55%)
- positive: 15% (65/429; 95% CI 12-19%)

## Sentiment by surface (positive / mixed / negative, stance-bearing posts only; n>=10)
- jira_or_other_tracker (n=52): 25% pos / 44% mixed / 31% neg
- epics_hierarchy (n=40): 22% pos / 32% mixed / 45% neg
- milestones_iterations (n=28): 21% pos / 11% mixed / 68% neg
- boards (n=35): 51% pos / 11% mixed / 37% neg
- issues_work_items (n=31): 32% pos / 26% mixed / 42% neg
- roadmap_timeline (n=11): 36% pos / 18% mixed / 45% neg

## Post type
- question: 180 (42%)
- comparison: 97 (23%)
- complaint: 52 (12%)
- feature_request: 46 (11%)
- other: 24 (6%)
- praise: 19 (4%)
- migration: 9 (2%)
- workaround: 2 (0%)

## Themes (user voice) with share negative
- usability_complexity: 244 (57%), negative 69/244
- other: 53 (12%), negative 2/53
- integration_migration: 26 (6%), negative 3/26
- customization_flexibility: 25 (6%), negative 0/25
- all_in_one_value: 23 (5%), negative 1/23
- status_visibility: 18 (4%), negative 2/18
- paid_tier_gating: 16 (4%), negative 8/16
- decision_or_context_traceability: 9 (2%), negative 0/9
- cross_team_portfolio_alignment: 5 (1%), negative 1/5
- performance_scale: 4 (1%), negative 1/4
- ai_automation: 3 (1%), negative 0/3
- intent_to_tasks_breakdown: 3 (1%), negative 0/3

## Competitors named
- none: 275 (64%)
- Jira: 119 (28%)
- GitHub: 16 (4%)
- Azure DevOps: 5 (1%)
- Linear: 3 (1%)
- Gitea: 2 (0%)
- Redmine: 2 (0%)
- GitLab: 1 (0%)
- Shortcut: 1 (0%)
- Atlassian: 1 (0%)
- Trello: 1 (0%)
- Atlassian Confluence: 1 (0%)
- Asana: 1 (0%)
- Notion: 1 (0%)

Jira-related (competitor or surface): 30% (129/429; 95% CI 26-35%)

## AI-related
- AI-related in planning: 3% (11/429; 95% CI 1-5%)
- AI-related by year: 2015: 0/6, 2016: 0/17, 2017: 0/22, 2018: 0/19, 2019: 0/23, 2020: 0/35, 2021: 1/73, 2022: 0/64, 2023: 0/50, 2024: 1/48, 2025: 3/30, 2026: 6/38

## Over time (user voice): negative share of stance-bearing posts
- 2015-2019: 35% (17/49; 95% CI 23-49%)
- 2020-2022: 39% (31/80; 95% CI 29-50%)
- 2023-2026: 48% (39/81; 95% CI 38-59%)

## Top engagement (HN points / SO score / forum likes / Reddit score), user voice
- [Reddit, 2016-08-22, score 1333] GitLab has added a kanban issue management board (and it is awesome) (boards, positive) https://www.reddit.com/r/programming/comments/4z1ou1/gitlab_has_added_a_kanban_issue_management_board/
- [Stack Overflow, 2017-04-08, score 67] Creating a branch from issue in GitLab (jira_or_other_tracker, neutral) https://stackoverflow.com/questions/43295151/creating-a-branch-from-issue-in-gitlab
- [Stack Overflow, 2017-06-30, score 25] Close Gitlab issue via commit (issues_work_items, neutral) https://stackoverflow.com/questions/44838967/close-gitlab-issue-via-commit
- [Reddit, 2024-02-17, score 17] Jira vs Clickup vs others (jira_or_other_tracker, neutral) https://www.reddit.com/r/projectmanagement/comments/1at73my/jira_vs_clickup_vs_others/
- [Reddit, 2015-12-29, score 17] How I organize my life with git, gitlab and kanboard (issues_work_items, positive) https://www.reddit.com/r/git/comments/3yp6ce/how_i_organize_my_life_with_git_gitlab_and/
- [Reddit, 2020-03-14, score 16] Can we talking about the Gitlab pricing model? (roadmap_timeline, mixed) https://www.reddit.com/r/gitlab/comments/fiam6l/can_we_talking_about_the_gitlab_pricing_model/
- [Stack Overflow, 2013-10-24, score 12] How to create a milestones in GitLab (milestones_iterations, neutral) https://stackoverflow.com/questions/19567026/how-to-create-a-milestones-in-gitlab
- [Hacker News, 2022-03-07, score 10] Ask HN: Product Managers, what tools do you use to track non-dev focused work? (general_project_mgmt, negative) https://news.ycombinator.com/item?id=30594277

# Review statistics

Scanned 850 reviews (G2 400, Capterra 450). Reviews with >=1 extracted planning mention: 9% (73/850; 95% CI 7-11%). Mentions: 120.
- Substantive mentions: 113; sentiment: positive 91, negative 20, neutral 2
- By surface: issues_work_items 57, general_project_mgmt 16, boards 14, milestones_iterations 13, jira_or_other_tracker 9, roadmap_timeline 3, backlog_prioritization 3, reporting_time_tracking 2, epics_hierarchy 2, requirements_specs 1
- By theme: all_in_one_value 68, usability_complexity 33, status_visibility 8, integration_migration 3, decision_or_context_traceability 2, other 2, cross_team_portfolio_alignment 2, customization_flexibility 1, ai_automation 1
- By site: G2 65, Capterra 55
- Negative/mixed substantive by surface: issues_work_items 6, milestones_iterations 4, roadmap_timeline 3, jira_or_other_tracker 2, boards 2, backlog_prioritization 1, epics_hierarchy 1, general_project_mgmt 1