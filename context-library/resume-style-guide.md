# Resume Style Guide

Last updated: 2026-12-08
Source: Shifia's edits and feedback during the R37 AI Lab resume (2026-10-22). `/resume-tailor` applies every rule here to the first draft. Change a rule here, not in a single resume.

## Master file and layout
- **Master layout and bullet bank (user decision, 2026-12-06):** `resumes/Shifia_Mittal_Base_Resume.docx` (layout) and `context-library/base-resume.md` (the bullet bank and its canonical numbers). Every new resume starts from the base resume: copy the .docx, then pick and trim bullets from the bank to fit one page. Do NOT start from R37 or any earlier tailored resume (they carry stale facts, e.g. "$5M ARR" and "$100M PE-backed"). Don't rebuild the layout from markdown.
- **How to tailor from the base (user correction, 2026-12-06):** The base docx is a long bullet bank, not a one-page resume. Tailoring means SELECTING bullets verbatim, in the base's order (Keystone leads with the 0→1 strategy bullet), and trimming to one page. Edit a base bullet only when it can't fit 2 lines or the JD needs one keyword; list every edit as base text vs. new text. Write a new bullet only for a fact that has no base bullet, and keep it as short as the base bullets. Never rewrite the bank into longer bullets. Summary: start from the base summary and change as little as possible.
- **Amazon sub-roles:** show titles without years (only the Amazon span has years). Order sub-roles by relevance to the JD, not chronology (user, 2026-12-06). When new facts enter `experience-library.md`, add them to `base-resume.md` too.
- One page, US Letter, Calibri 10pt body. Margins: 0.4" top and bottom, 0.55" left and right.
- Dates are right-aligned with a single right tab stop at the right margin, never with tab padding.
- Render to PDF and check the page after every edit round.
- **Justify** the summary and every bullet (user's choice, 2026-10-24, Stripe resume). Word and LibreOffice leave the last line of each paragraph ragged, so short last lines still matter.

## Header
- `SHIFIA MITTAL`, centered.
- Contact line: `email | 206-356-6348 | Seattle, WA, USA | LinkedIn | GitHub | Portfolio`
- **Link labels (user decision, 2026-12-08, replaces the earlier "show full URLs" rule):** LinkedIn, GitHub and Portfolio are short hyperlinked labels, not raw URLs. The label is the clickable text; don't print the URL. Keep the order LinkedIn, GitHub, Portfolio.
- Links must be live hyperlinks in the .docx and survive PDF export: LinkedIn → `https://www.linkedin.com/in/shifiamittal`, GitHub → `https://github.com/shifiamittal`, Portfolio → `https://shifiamittal.com`, email → `mailto:` with no stray characters. After rendering to PDF, confirm each link is clickable and points to the right URL.

## Sections
- **SUMMARY:** exactly 2 rendered lines. No customer counts and no "with the CEO, CTO and 30+ engineers" clause (user decision, 2026-12-06). For customer-facing or forward-deployed roles, say what the work looked like at Keystone (embedded with Fortune 500 clients) and add a short forward-looking phrase. Lead with level + years + "shipping AI/ML products at scale", then Keystone (startup) and Amazon (scale) with 2–3 numbers, then influence.
- **EXPERIENCE** with total span on the right: `2015 - Present (11 years)`.
- **EDUCATION** with years.
- **No Skills section.** Every skill appears as proof inside a bullet.

## Employers and titles
- **Keystone.ai** | *AI division of Keystone, a 20+ year tech and economics advisory firm*. Changed 2026-12-06 (user): dropped "(450+ employees, PE-backed)" as too much information. Context line on one line. Don't mention the 2026 spin-out.
  - Title: *Principal Product Manager-Technical*, `2024 - Present`
- **Amazon** `2016 - 2024 (8 years)`, with role-level titles and years:
  - *Sr. Product Manager-Technical, Amazon Business Financing & Credit* 2022 - 2024
  - *Sr. Product Manager-Technical, ML Ops Developer Platform* 2020 - 2022
  - *Product Manager-Technical, Supply Chain Optimization* 2018 - 2020
  - *Product Manager, Amazon Pricing* 2016 - 2018 (needs at least one bullet)
- **Cognizant Technology Solutions** | one line with a metric, `2015 - 2016`
- Title style is "…Product Manager-Technical" (hyphen, no spaces).
- Dates: years only.

## Bullets
- **SAD order:** Surface (what product or scope) → Action (what she did) → Data (result). Allowed deviations: a trailing mentoring clause, or a qualitative result when no metric is on record. Note any deviation.
- **One message per bullet.** Don't mix two products or two unrelated wins. Keep each result on the bullet for the product that produced it (e.g., overstock $5M → $2M belongs to the agent; WAPE belongs to the platform; shadow mode belongs to the agent).
- No bullet headers or bold labels at the start of bullets.
- **Max 2 lines per bullet** (user decision, 2026-12-06). Trim words or split into two bullets; never 3 lines. No last line of 1–3 words; trim words until it pulls up.
- **Bold the metric with its result** (the D in SAD), so a hiring manager scanning bold text sees what moved and by how much: "**planner effort 4 hrs/day to 4 hrs/week**", "**agent run cost ~30%**", "**$71M incremental revenue**", not just "**~30%**". Don't bold inputs such as team size, launch percentage, or thresholds. (Updated 2026-10-22, Qualcomm resume.)
- Plain language over Amazon jargon ("privacy and legal teams", not "privacy bar raisers").
- **Business writing, not AI filler and not lay language** (user feedback, 2026-10-24, Stripe resume). The base resume (`base-resume.md`) is the tone reference: start from its bullets and edit only what the new role needs. Round 3 of the Stripe resume over-corrected into casual phrasing ("got the CEO behind", "acts alone"); don't do that. Within business tone:
  - Plain verbs and nouns: "flags forecast problems, finds the cause", not "triages exceptions and diagnoses root causes"; "check how the data fit together", not "validate grain, keys, and join cardinality".
  - At most one parenthetical list per bullet, and only when the items carry weight (e.g., the API catalog's contents). No tech-stack lists unless the JD asks for that stack.
  - Vary the opening verb. Don't start most bullets with "Led", "Owned" or "Launched".
  - Two short sentences beat one long chain of semicolons and commas.
  - Avoid stock phrases: "reusable interfaces", "operating model", "intelligent automation", "aligning C-suite leaders", "drove", "spearheaded".
  - Keep JD keywords, but only where they read naturally.
- No first person ("I").
- Qualify ranges honestly ("up to 26%" when the range is 21–26%).

## Wording that has been decided
- "50K+ customers" (never "millions"); "$7.5M ARR" (never "$7.5MM"); "30+ engineers and data scientists" at Keystone; "mentored 3 dotted-line PMs".
- Don't write "HIPAA-like". Name the controls instead: access controls, encryption, anonymization, data residency.
- Bias work: thin-file SMB underwriting (business-level features only; owner attributes and ZIP excluded). Don't claim fair-lending review.

## Learned 2026-12-09 (CD&R Principal Forward Deployed PM resume)
Where these differ from the rules above, they are the user's later decisions.
- **Workflow before wording:** (1) confirm the closest existing resume (check Drive; the GitLab v7 resume was the right source for the CD&R role), (2) confirm which facts, numbers, client names and tool names are allowed, (3) agree a bullet outline and order, (4) only then write. Start from the user's existing resume text for the target role family, not from the bullet bank alone.
- **Keep the user's wording.** Don't swap terms ("agentic" stays "agentic"), add qualifiers or trim results to save lines. When asked to "suggest wording before changing", show options and wait. Show before and after for any edit.
- **Story first for forward-deployed roles:** find the problem, rank it (RICE), map the workflow, prototype and evaluate, land the change with users and executives. Each bullet says which initiative and how many clients it covers. Use "users" rather than "planners" where the user asks, and say what the product helps users do rather than how it works internally.
- **Combine related bullets** into end-to-end arcs: prototype plus evals plus release gates in one bullet; discovery plus change management plus executive reviews plus adoption in one bullet; one bullet for a product family (SPORT, MOQ, TRACE).
- **No sub-headers inside an employer** (they cost page space). Name the platform or initiative in the bullet text instead.
- **Amazon sub-roles carry no years** (only the Amazon span has years). This settles the conflict in the Employers and titles section above.
- **Summary:** exactly 2 rendered lines. The user chose to name clients (e.g., Hershey's, Corning) for CD&R only.
- **The first bullet states the headline result** and may run 3 lines when the user's wording needs it; every other bullet stays at 2 lines. Bold the result.
- **Keep the connection between a platform and its agents** to one mention in the lead bullet; don't repeat a linking phrase across bullets.
- **File names:** the submission PDF is named `ShifiaMittal_Resume.pdf` (no company in the name). Keep the tailored `.docx` and `.pdf` under `resumes/` as before.
- **Unverified facts:** if the user states a number not in `experience-library.md`, log it there as "stated by user" with a [CONFIRM] before it appears on a second resume.
