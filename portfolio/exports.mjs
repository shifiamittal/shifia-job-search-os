// Generates the shareable case-study text and the Lovable prompts from the same
// content files the website uses, so the three can never drift apart.
import fs from "node:fs";
import path from "node:path";
import { site, home, about, contact } from "./content/site.mjs";
import { cases } from "./content/cases.mjs";

const out = (root, rel, data) => {
  const f = path.join(root, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};

function caseMd(c) {
  const L = [];
  L.push(`## ${c.n}. ${c.title}`);
  L.push(`**${c.org}** · ${c.domain}`);
  L.push(`**Role:** ${c.role}  `);
  L.push(`**Scope:** ${c.scope}`);
  L.push("");
  L.push("**Headline results**");
  c.metrics.forEach((m) => L.push(`- ${m.v}: ${m.l}`));
  L.push("");
  for (const s of c.sections) {
    if (s.type === "pull") {
      L.push(`> ${s.text}`, "");
      continue;
    }
    L.push(`### ${s.h}`);
    if (s.intro) L.push(s.intro, "");
    if (s.type === "prose") s.paras.forEach((p) => L.push(p, ""));
    if (s.type === "flow") {
      s.steps.forEach(([t, d], i) => L.push(`${i + 1}. **${t}.** ${d}`));
      L.push("");
    }
    if (s.type === "layers") {
      s.rows.forEach(([t, d]) => L.push(`- **${t}.** ${d}`));
      L.push("");
    }
    if (s.type === "decisions") {
      s.items.forEach((it) => {
        L.push(`- **${it.t}** ${it.d}${it.cost ? ` _Outcome: ${it.cost}_` : ""}`);
      });
      L.push("");
    }
    if (s.type === "table") {
      L.push(`| ${s.cols.join(" | ")} |`, `| ${s.cols.map(() => "---").join(" | ")} |`);
      s.rows.forEach((r) => L.push(`| ${r.join(" | ")} |`));
      L.push("");
    }
    if (s.type === "compare") {
      L.push("| Measure | Before | After | Note |", "| --- | --- | --- | --- |");
      s.rows.forEach((r) => L.push(`| ${r.label} | ${r.before} | ${r.after} | ${r.note} |`));
      L.push("");
    }
    if (s.after) L.push(s.after, "");
  }
  L.push(`**Skills demonstrated:** ${c.demonstrates.join(", ")}`, "", `_${c.note}_`, "");
  return L.join("\n");
}

const json = (o) => JSON.stringify(o, null, 2);

const MASTER = `# Prompt 1 of 5: foundation, design system, pages, and case study 01

You are an expert editorial web designer and front-end engineer. Build a product management portfolio website for **${site.name}**, a principal product manager in enterprise AI. Hiring managers at AI labs and large tech companies will scan it for about six seconds and then read one or two case studies in depth. It must look like a considered, editorial publication, and not like a template, an AI-generated site or a startup landing page.

## Stack
React + Vite + TypeScript, Tailwind CSS, React Router, react-helmet-async for page titles and meta. Use shadcn/ui primitives only if you need them, and restyle them completely to match the tokens below. Install fonts through npm: \`@fontsource-variable/newsreader\`, \`@fontsource-variable/instrument-sans\`, \`@fontsource/ibm-plex-mono\` (weights 400 and 500).

## Design direction
Editorial, minimal, data-driven. Think a long-form magazine feature crossed with a well-set research report. Typography and whitespace do the work. Hairline rules instead of boxes and shadows. Numbers are treated as typography.

**Palette (professional blues and grays, one accent):**
- paper \`#F4F6F9\` page background
- paper-2 \`#EAEFF5\` subtle washes
- ink \`#0B1A2E\` headings and the dark footer
- ink-2 \`#2A3A52\` body text
- slate \`#5A6B82\` muted text and labels
- rule \`#CBD3DE\` hairlines
- blue \`#1E48C8\` the only accent, for links, focus rings, small markers and key numbers
- blue-wash \`#E3EBFA\` hover backgrounds

**Type:**
- Display and headings: Newsreader, weights 400 to 500, tight tracking (-0.02em), line height 1.05 to 1.15. Use italics for one emphasized word in the home headline.
- Body: Instrument Sans 17 to 18px, line height 1.65, text color ink-2. Reading column max width 66ch.
- Labels, numbering, table headers, metadata: IBM Plex Mono 12 to 13px, uppercase, letter-spacing 0.08em, slate.
- Large stat numerals: Newsreader, clamp(2.2rem, 4vw, 3.4rem). Long stat strings such as "4 hrs/day → 4 hrs/week" use a smaller size so they fit on one or two lines.

**Layout:** max width 1240px, side padding clamp(20px, 4vw, 56px), 12-column grid. Generous vertical rhythm (96 to 128px between major blocks on desktop). Sharp corners (border radius 0 to 2px). No drop shadows.

**Do not use:** gradients, glassmorphism, blurred blobs, emoji, icon-in-circle feature cards, three-up card grids, stock photos, illustrations, parallax, scroll-triggered animation, typewriter effects, animated counters, dark mode toggles, or purple. The only motion allowed is 150ms color and underline transitions on hover and focus. Respect prefers-reduced-motion.

## Routes
\`/\` home · \`/work\` index · \`/work/:slug\` case study · \`/about\` · \`/contact\` · \`*\` 404 page.

## Components
1. **Header.** Wordmark "${site.name}" in Newsreader at left; nav links Work, About, Contact in mono caps at right. Hairline bottom border. On mobile, a text button "Menu" toggles the nav (aria-expanded). Skip-to-content link.
2. **Home hero.** Two columns on desktop: left (about 8 columns) has a mono eyebrow, the large H1 (clamp 2.6rem to 5.2rem), a lede paragraph, and two actions (solid ink button "See the work", plain underlined link "Get in touch"). Right (about 4 columns) has a portrait slot (4:5, object-fit cover, image at \`/headshot.jpg\`) and a small definition list of facts. If the image file is missing, render a flat ink-colored 4:5 block with the initials "SM" in Newsreader in paper color. Do not use a stock photo.
3. **Stats row.** Directly under the hero, a top-ruled row of four columns (two by two on mobile). Each is a link with a big numeral and a one-line mono-free caption.
4. **Work index.** Three groups, each with a small mono group label. Each project is a full-width row with hairline top border: mono number, title with one-line blurb, headline metric (value in Newsreader, caption in slate), and an arrow. On hover the row gets the blue-wash background and the title underlines. Not cards.
5. **Fair questions.** Three stacked items, each with a mono "Question N" label, the question as a Newsreader H3, and the answer in the reading column, followed by small underlined links to the relevant case studies. This section answers a skeptical reader and is important.
6. **How I work.** Four numbered principles in a two-column hairline grid (stacked on mobile), each with a link to a case study.
7. **CTA band.** Full-width ink background, paper-colored heading, light button.
8. **Case study page.** Header with "← All work" link, mono eyebrow ("Case study 02 · Keystone.ai"), H1, lede, a three-column meta list (Role, Domain, Scope), and a ruled four-stat strip. Below, a two-column layout: left a sticky "On this page" table of contents (desktop only) with the active section highlighted through IntersectionObserver; right the content column. At the end: skills-demonstrated tags (mono, hairline outlined, not filled), a small confidentiality note, and previous and next links between case studies.
9. **Section renderers** (driven by the data model below). Each section with an \`h\` gets an H2 with a mono two-digit number before it.
   - \`prose\`: paragraphs in the reading column.
   - \`pull\`: a large italic Newsreader quote with a 3px blue left rule. No quotation marks.
   - \`flow\`: an ordered list of steps with a mono step number and a thin connecting line; horizontal on desktop, vertical on mobile.
   - \`layers\`: a definition list; term in Newsreader, description in body, hairline between rows.
   - \`decisions\`: an ordered list lettered a, b, c in mono; each has an H3, a paragraph, and an optional "Outcome" line with a small mono label.
   - \`table\`: a real HTML table, hairline rows, mono column headers, first column bold. On mobile, turn rows into stacked blocks with data-label captions.
   - \`compare\`: a table with columns Measure, Before, After, Note. The After value is larger, in Newsreader and blue. Same mobile behavior.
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
Create \`src/content/types.ts\`:

\`\`\`ts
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
\`\`\`

Create \`src/content/site.ts\` and \`src/content/cases.ts\` (an array \`cases: CaseStudy[]\`, ordered by \`n\`). Work-index groups: cases 01 to 03 under "Enterprise AI at Keystone.ai", 04 to 06 under "ML platforms, credit and fraud at Amazon", 07 to 09 under "Marketplace ML at Amazon". Add only case 01 now. Prompts 2 to 4 add the others. Make the work index and case pages render whatever is in the array, so they grow automatically, and make the next link on the last available case point to /contact.

## Site content

\`\`\`json
${json({ site, home, about, contact })}
\`\`\`

(In \`home.h1\`, the \`<em>\` tag marks the single italic word. Render it as italic text, not HTML source.)

## Case study 01 content (add to cases.ts)

\`\`\`json
${json(cases[0])}
\`\`\`

When you are done, summarize the routes you created and anything you were unsure about. Do not add features that are not described here.
`;

const batch = (n, total, list) => `# Prompt ${n} of 5: add case studies ${list[0].n} to ${list[list.length - 1].n}

Append the following case studies to the \`cases\` array in \`src/content/cases.ts\`, in order, copying every string **verbatim**. Do not edit the existing entries or any component. The work index, the case study pages, the table of contents and the previous and next links should pick them up without code changes. If a section type renders badly with this content (for example a long table on mobile), fix the renderer, not the copy.

\`\`\`json
${json(list)}
\`\`\`

After adding them, open each new case study page and check it at 360px, 768px and 1280px widths for overflow, awkward wrapping, and a correct table of contents. Report anything you changed.
`;

const POLISH = `# Prompt 5 of 5: polish and review

Do a final design and quality pass on the whole site. Make only the changes listed here and report each one.

1. **Anti-template check.** Remove anything that reads as generated or generic: gradients, shadows, rounded card grids, icon circles, emoji, decorative animation, centered hero text, or heavy borders. Rules should be hairlines. Corners should be sharp.
2. **Typography.** Confirm Newsreader headings, Instrument Sans body and IBM Plex Mono labels are loaded and used consistently. Check widow and orphan words in H1 and H2 (use text-wrap: balance on headings and text-wrap: pretty on paragraphs). Reading column must not exceed 66ch.
3. **Numbers.** Stat numerals must never wrap mid-token (for example "4 hrs/day → 4 hrs/week" may wrap only at the arrow). Check all stat strips at 360px.
4. **Tables.** Verify the compare and table sections on mobile: stacked rows with captions, no horizontal scroll.
5. **Accessibility.** Run through keyboard navigation (skip link, menu button, table of contents, copy button), focus visibility, heading order (one H1 per page), and color contrast of slate text on paper (must be at least 4.5:1).
6. **Performance.** Self-host the fonts through the npm packages, subset to Latin, preload the two heading and body fonts, use font-display: swap, lazy-load below-the-fold images, and make sure the Lighthouse performance score is above 95 on mobile.
7. **SEO.** Unique title and description per page, canonical URLs, Open Graph tags, sitemap.xml and robots.txt.
8. **Placeholders.** Make sure the portrait placeholder (ink block with the initials SM) looks intentional, and that replacing /headshot.jpg with a real photo needs no code change.
9. **Copy audit.** Search every page for any statistic, name or claim that is not in the content files and remove it. Do not rewrite any copy.

Then list the final routes, the components, and anything I should review by hand.
`;

const README = `# Lovable prompts

Paste these into Lovable **in order**, one per message. Wait for each to finish and check the preview before sending the next.

1. \`prompt-1-foundation.md\` design system, pages, all site copy and case study 01
2. \`prompt-2-cases-02-04.md\`
3. \`prompt-3-cases-05-07.md\`
4. \`prompt-4-cases-08-09.md\`
5. \`prompt-5-polish.md\`

After prompt 1, upload your headshot to the project as \`public/headshot.jpg\` (4:5, about 1200 by 1500).

These files are generated from \`portfolio/content/*.mjs\`. Edit the content there, run \`node build.mjs\`, and the prompts regenerate.
`;

export function writeExports(root) {
  out(
    root,
    "exports/case-studies.md",
    `# ${site.name}: case studies\n\nShareable text version of the portfolio case studies. Client names are withheld and internal figures are rounded.\n\n${cases
      .map(caseMd)
      .join("\n---\n\n")}`
  );
  out(root, "lovable/README.md", README);
  out(root, "lovable/prompt-1-foundation.md", MASTER);
  out(root, "lovable/prompt-2-cases-02-04.md", batch(2, 5, cases.slice(1, 4)));
  out(root, "lovable/prompt-3-cases-05-07.md", batch(3, 5, cases.slice(4, 7)));
  out(root, "lovable/prompt-4-cases-08-09.md", batch(4, 5, cases.slice(7, 9)));
  out(root, "lovable/prompt-5-polish.md", POLISH);
}
