#!/usr/bin/env node
// Zero-dependency static site generator for shifiamittal.com.
//   node build.mjs          -> writes ./public (deploy this folder)
// Content lives in ./content. Styles and scripts live in ./src.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site, home, about, contact } from "./content/site.mjs";
import { cases } from "./content/cases.mjs";
import { writeExports } from "./exports.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "public");
const today = new Date().toISOString().slice(0, 10);

/* ---------- helpers ---------- */
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const write = (rel, data) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    e.isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b);
  }
};
const findAsset = (names) => names.find((n) => fs.existsSync(path.join(ROOT, "assets", n)));
const headshot = findAsset(["headshot.jpg", "headshot.jpeg", "headshot.png", "headshot.webp"]);
const resume = findAsset(["Shifia_Mittal_Resume.pdf"]);
const hasOg = fs.existsSync(path.join(ROOT, "assets", "og.png"));

/* ---------- layout ---------- */
function layout({ title, desc, url, body, nav = "", type = "website", jsonld = [] }) {
  const full = title === site.name ? title : `${title} · ${site.name}`;
  const canonical = site.domain + url;
  const og = hasOg ? `${site.domain}/assets/og.png` : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0b1a2e">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
${og ? `<meta property="og:image" content="${og}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">` : ""}
<meta name="twitter:card" content="${og ? "summary_large_image" : "summary"}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/newsreader-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="wordmark" href="/" aria-label="${esc(site.name)}, home">${esc(site.name)}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Primary">
      <a href="/work/"${nav === "work" ? ' aria-current="page"' : ""}>Work</a>
      <a href="/about/"${nav === "about" ? ' aria-current="page"' : ""}>About</a>
      <a href="/contact/"${nav === "contact" ? ' aria-current="page"' : ""}>Contact</a>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <div>
      <p class="foot-name">${esc(site.name)}</p>
      <p class="foot-sub">${esc(site.title)}<br>${esc(site.location)}</p>
    </div>
    <nav aria-label="Footer">
      <a href="/work/">Work</a>
      <a href="/about/">About</a>
      <a href="/contact/">Contact</a>
    </nav>
    <div>
      <a href="mailto:${site.email}">${esc(site.email)}</a>
      <a href="${site.linkedin}" rel="me noopener">LinkedIn</a>
      ${resume ? `<a href="/assets/${resume}">Résumé (PDF)</a>` : ""}
    </div>
  </div>
  <div class="wrap foot-legal"><p>© ${new Date().getFullYear()} ${esc(site.name)}. Client names are withheld and internal figures are rounded.</p></div>
</footer>
<script src="/main.js" defer></script>
</body>
</html>
`;
}

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.domain,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Roorkee" },
    { "@type": "CollegeOrUniversity", name: "Thapar University" },
  ],
  knowsAbout: ["Enterprise AI", "AI agents", "MLOps", "Data platforms", "Product management", "Demand forecasting"],
};

/* ---------- components ---------- */
const groups = [
  { h: "Enterprise AI at Keystone.ai", range: ["01", "03"] },
  { h: "ML platforms, credit and fraud at Amazon", range: ["04", "06"] },
  { h: "Marketplace ML at Amazon", range: ["07", "09"] },
];

function workIndex() {
  return groups
    .map((g) => {
      const rows = cases.filter((c) => c.n >= g.range[0] && c.n <= g.range[1]);
      return `<div class="work-group">
  <h3 class="work-group-h">${esc(g.h)}</h3>
  ${rows
    .map(
      (c) => `<a class="work-row" href="/work/${c.slug}/">
    <span class="wr-n">${c.n}</span>
    <span class="wr-main"><span class="wr-title">${esc(c.short)}</span><span class="wr-blurb">${esc(c.blurb)}</span></span>
    <span class="wr-metric"><b>${esc(c.headline.v)}</b><span>${esc(c.headline.l)}</span></span>
    <span class="wr-arrow" aria-hidden="true">→</span>
  </a>`
    )
    .join("\n  ")}
</div>`;
    })
    .join("\n");
}

function portrait() {
  return headshot
    ? `<figure class="portrait"><img src="/assets/${headshot}" alt="Portrait of ${esc(site.name)}" width="800" height="1000" fetchpriority="high"></figure>`
    : `<figure class="portrait portrait-mono" aria-hidden="true"><span>SM</span></figure>`;
}

const paras = (arr) => arr.map((p) => `<p>${esc(p)}</p>`).join("\n");

/* ---------- pages ---------- */
function homePage() {
  const stats = home.stats
    .map(
      (s) => `<li><a href="${s.href}"><span class="stat-v${s.small ? " stat-v-sm" : ""}">${esc(s.v)}</span><span class="stat-l">${esc(s.l)}</span></a></li>`
    )
    .join("\n");
  const facts = home.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n");
  const qs = home.questions
    .map(
      (q, i) => `<article class="q">
  <p class="q-n">Question ${i + 1}</p>
  <h3>${esc(q.q)}</h3>
  <div class="q-a">${paras(q.a)}
    <p class="q-links">${q.links.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join("")}</p>
  </div>
</article>`
    )
    .join("\n");
  const pr = home.principles
    .map(
      (p, i) => `<li><span class="pr-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><a href="${p.link[1]}">${esc(p.link[0])} →</a></li>`
    )
    .join("\n");
  const body = `
<section class="hero wrap">
  <div class="hero-text">
    <p class="eyebrow">${esc(home.eyebrow)}</p>
    <h1>${home.h1}</h1>
    <p class="lede">${esc(home.lede)}</p>
    <p class="hero-links"><a class="btn" href="/work/">See the work</a><a class="textlink" href="/contact/">Get in touch</a></p>
  </div>
  <aside class="hero-side">
    ${portrait()}
    <dl class="facts">${facts}</dl>
  </aside>
</section>

<section class="wrap stats-wrap" aria-label="Selected results">
  <ul class="stats">${stats}</ul>
</section>

<section class="wrap block" id="work">
  <div class="block-head"><h2>Selected work</h2><p>${esc(home.workIntro)}</p></div>
  ${workIndex()}
</section>

<section class="wrap block" id="questions">
  <div class="block-head"><h2>Fair questions</h2><p>${esc(home.questionsIntro)}</p></div>
  ${qs}
</section>

<section class="wrap block" id="how-i-work">
  <div class="block-head"><h2>How I work</h2><p>${esc(home.principlesIntro)}</p></div>
  <ol class="principles">${pr}</ol>
</section>

<section class="cta">
  <div class="wrap cta-in">
    <h2>${esc(home.ctaH)}</h2>
    <p>${esc(home.ctaP)}</p>
    <a class="btn btn-light" href="/contact/">Get in touch</a>
  </div>
</section>`;
  return layout({
    title: site.name,
    desc: site.description,
    url: "/",
    body,
    jsonld: [
      personLd,
      { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.domain },
    ],
  });
}

function workPage() {
  const body = `
<section class="wrap page-head">
  <p class="eyebrow">Selected work</p>
  <h1>Nine case studies</h1>
  <p class="lede">${esc(home.workIntro)}</p>
</section>
<section class="wrap block block-tight">
  ${workIndex()}
</section>`;
  return layout({
    title: "Work",
    desc: "Nine product case studies across enterprise AI, agents, ML platforms, data platforms, credit, fraud and marketplace ML.",
    url: "/work/",
    body,
    nav: "work",
  });
}

function aboutPage() {
  const tl = about.timeline
    .map(
      ([y, role, org, what]) => `<tr><td class="tl-y" data-label="Years">${esc(y)}</td><td data-label="Role"><strong>${esc(role)}</strong><br><span class="muted">${esc(org)}</span></td><td data-label="Focus">${esc(what)}</td></tr>`
    )
    .join("\n");
  const edu = about.edu
    .map(([d, s, y]) => `<li><strong>${esc(d)}</strong><span>${esc(s)}</span><span class="muted">${esc(y)}</span></li>`)
    .join("\n");
  const body = `
<section class="wrap page-head">
  <p class="eyebrow">About</p>
  <h1>${esc(about.h1)}</h1>
  <p class="lede">${esc(about.lede)}</p>
</section>

<section class="wrap about-grid">
  <div class="about-side">${portrait()}</div>
  <div class="about-main prose">
    ${paras(about.story)}
    <h2>${esc(about.threadH)}</h2>
    ${paras(about.thread)}
  </div>
</section>

<section class="wrap block">
  <div class="block-head"><h2>${esc(about.timelineH)}</h2></div>
  <table class="data timeline">
    <thead><tr><th scope="col">Years</th><th scope="col">Role</th><th scope="col">Focus</th></tr></thead>
    <tbody>${tl}</tbody>
  </table>
</section>

<section class="wrap about-grid">
  <div class="about-side"><h2 class="side-h">${esc(about.peopleH)}</h2></div>
  <div class="about-main prose">${paras(about.people)}</div>
</section>

<section class="wrap about-grid">
  <div class="about-side"><h2 class="side-h">${esc(about.buildH)}</h2></div>
  <div class="about-main prose">${paras(about.build)}</div>
</section>

<section class="wrap about-grid">
  <div class="about-side"><h2 class="side-h">${esc(about.eduH)}</h2></div>
  <div class="about-main"><ul class="edu">${edu}</ul></div>
</section>

<section class="cta">
  <div class="wrap cta-in">
    <h2>${esc(home.ctaH)}</h2>
    <p>${esc(home.ctaP)}</p>
    <a class="btn btn-light" href="/contact/">Get in touch</a>
  </div>
</section>`;
  return layout({
    title: "About",
    desc: "Eleven years in product, eight at Amazon. How I moved from pricing to supply chain ML, MLOps, credit and fraud, and enterprise AI agents.",
    url: "/about/",
    body,
    nav: "about",
    jsonld: [personLd],
  });
}

function contactPage() {
  const body = `
<section class="wrap page-head">
  <p class="eyebrow">Contact</p>
  <h1>${esc(contact.h1)}</h1>
  <p class="lede">${esc(contact.lede)}</p>
</section>
<section class="wrap contact-grid">
  <div class="contact-main">
    <p class="contact-label">Email</p>
    <p class="contact-email"><a href="mailto:${site.email}">${esc(site.email)}</a></p>
    <p><button class="copy-btn" type="button" data-copy="${esc(site.email)}">Copy address</button><span class="copy-status" role="status" aria-live="polite"></span></p>
    <p class="contact-help">${esc(contact.helpful)}</p>
  </div>
  <dl class="contact-list">
    <div><dt>LinkedIn</dt><dd><a href="${site.linkedin}" rel="me noopener">linkedin.com/in/shifiamittal</a></dd></div>
    <div><dt>Location</dt><dd>${esc(site.location)}. Open to remote.</dd></div>
    <div><dt>Open to</dt><dd>Principal and Staff PM roles in enterprise AI, AI platforms and agents. Head of Product roles where I own the product end to end.</dd></div>
    ${resume ? `<div><dt>Résumé</dt><dd><a href="/assets/${resume}">Download (PDF)</a></dd></div>` : ""}
  </dl>
</section>`;
  return layout({
    title: "Contact",
    desc: "Get in touch about Principal and Staff product management roles in enterprise AI, AI platforms and agents.",
    url: "/contact/",
    body,
    nav: "contact",
  });
}

/* ----- case study rendering ----- */
function renderSection(sec, idx) {
  const id = sec.h ? slug(sec.h) : "";
  const head = sec.h
    ? `<h2 id="${id}"><span class="sec-n">${String(idx).padStart(2, "0")}</span>${esc(sec.h)}</h2>`
    : "";
  const intro = sec.intro ? `<p class="sec-intro">${esc(sec.intro)}</p>` : "";
  const after = sec.after ? `<p class="after">${esc(sec.after)}</p>` : "";
  switch (sec.type) {
    case "pull":
      return `<blockquote class="pull"><p>${esc(sec.text)}</p></blockquote>`;
    case "prose":
      return `<section class="sec">${head}${intro}${paras(sec.paras)}</section>`;
    case "flow":
      return `<section class="sec">${head}${intro}
<ol class="flow">${sec.steps
        .map(([t, d], i) => `<li><span class="flow-n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`)
        .join("")}</ol>${after}</section>`;
    case "layers":
      return `<section class="sec">${head}${intro}
<dl class="layers">${sec.rows.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>${after}</section>`;
    case "decisions":
      return `<section class="sec">${head}${intro}
<ol class="decisions">${sec.items
        .map(
          (it, i) => `<li><span class="dec-n">${String.fromCharCode(97 + i)}</span><div><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p>${
            it.cost ? `<p class="outcome"><span class="lbl">Outcome</span>${esc(it.cost)}</p>` : ""
          }</div></li>`
        )
        .join("")}</ol></section>`;
    case "table":
      return `<section class="sec">${head}${intro}
<div class="table-wrap"><table class="data">
<thead><tr>${sec.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
<tbody>${sec.rows
        .map(
          (r) => `<tr>${r.map((c, i) => `<${i === 0 ? 'th scope="row"' : "td"} data-label="${esc(sec.cols[i])}">${esc(c)}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`
        )
        .join("")}</tbody></table></div>${after}</section>`;
    case "compare":
      return `<section class="sec">${head}${intro}
<div class="table-wrap"><table class="data compare">
<thead><tr><th scope="col">Measure</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Note</th></tr></thead>
<tbody>${sec.rows
        .map(
          (r) => `<tr><th scope="row">${esc(r.label)}</th><td data-label="Before">${esc(r.before)}</td><td class="after-v" data-label="After">${esc(r.after)}</td><td class="muted" data-label="Note">${esc(r.note)}</td></tr>`
        )
        .join("")}</tbody></table></div>${after}</section>`;
    default:
      throw new Error("Unknown section type " + sec.type);
  }
}

function casePage(c, i) {
  let n = 0;
  const secs = c.sections.map((s) => renderSection(s, s.h ? ++n : 0)).join("\n");
  const toc = c.sections
    .filter((s) => s.h)
    .map((s) => `<li><a href="#${slug(s.h)}">${esc(s.h)}</a></li>`)
    .join("");
  const prev = cases[i - 1];
  const next = cases[i + 1];
  const metrics = c.metrics
    .map((m) => `<li><span class="stat-v${m.small ? " stat-v-sm" : ""}">${esc(m.v)}</span><span class="stat-l">${esc(m.l)}</span></li>`)
    .join("");
  const body = `
<article>
<header class="wrap case-head">
  <p class="crumb"><a href="/work/">← All work</a></p>
  <p class="eyebrow">Case study ${c.n} · ${esc(c.org)}</p>
  <h1>${esc(c.title)}</h1>
  <p class="lede">${esc(c.blurb)}</p>
  <dl class="meta">
    <div><dt>Role</dt><dd>${esc(c.role)}</dd></div>
    <div><dt>Domain</dt><dd>${esc(c.domain)}</dd></div>
    <div><dt>Scope</dt><dd>${esc(c.scope)}</dd></div>
  </dl>
  <ul class="stats stats-case">${metrics}</ul>
</header>
<div class="wrap case-grid">
  <aside class="toc" aria-label="On this page"><p class="toc-h">On this page</p><ol>${toc}</ol></aside>
  <div class="case-body">
${secs}
    <div class="sec skills"><h2 class="sr-only">Skills demonstrated</h2><p class="lbl">Skills demonstrated</p><ul class="tags">${c.demonstrates.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>
    <p class="fine">${esc(c.note)}</p>
  </div>
</div>
<nav class="wrap casenav" aria-label="More case studies">
  ${prev ? `<a class="prev" href="/work/${prev.slug}/"><span>Previous · ${prev.n}</span><b>${esc(prev.short)}</b></a>` : `<span></span>`}
  ${next ? `<a class="next" href="/work/${next.slug}/"><span>Next · ${next.n}</span><b>${esc(next.short)}</b></a>` : `<a class="next" href="/contact/"><span>Next</span><b>Get in touch</b></a>`}
</nav>
</article>`;
  return layout({
    title: c.short + ": " + c.blurb.replace(/\.$/, ""),
    desc: c.blurb + " " + c.headline.v + " " + c.headline.l + ".",
    url: `/work/${c.slug}/`,
    body,
    nav: "work",
    type: "article",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.title,
        description: c.blurb,
        author: { "@type": "Person", name: site.name, url: site.domain },
        mainEntityOfPage: site.domain + `/work/${c.slug}/`,
      },
    ],
  });
}

function notFound() {
  const body = `
<section class="wrap page-head">
  <p class="eyebrow">404</p>
  <h1>That page doesn’t exist.</h1>
  <p class="lede"><a class="textlink" href="/">Back to the home page</a> or <a class="textlink" href="/work/">see the work</a>.</p>
</section>`;
  return layout({ title: "Page not found", desc: "Page not found.", url: "/404.html", body });
}

/* ---------- build ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

write("index.html", homePage());
write("work/index.html", workPage());
write("about/index.html", aboutPage());
write("contact/index.html", contactPage());
cases.forEach((c, i) => write(`work/${c.slug}/index.html`, casePage(c, i)));
write("404.html", notFound());

copyDir(path.join(ROOT, "src", "fonts"), path.join(OUT, "fonts"));
fs.copyFileSync(path.join(ROOT, "src", "styles.css"), path.join(OUT, "styles.css"));
fs.copyFileSync(path.join(ROOT, "src", "main.js"), path.join(OUT, "main.js"));
fs.copyFileSync(path.join(ROOT, "src", "favicon.svg"), path.join(OUT, "favicon.svg"));
copyDir(path.join(ROOT, "assets"), path.join(OUT, "assets"));

const urls = ["/", "/work/", "/about/", "/contact/", ...cases.map((c) => `/work/${c.slug}/`)];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${site.domain}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);

writeExports(ROOT);

console.log(`Built ${urls.length + 1} pages into ${path.relative(process.cwd(), OUT) || "."}`);
if (!headshot) console.log("• No headshot found. Add portfolio/assets/headshot.jpg (4:5, about 1200x1500) and rebuild.");
if (!resume) console.log("• No résumé PDF found. Optional: add portfolio/assets/Shifia_Mittal_Resume.pdf and rebuild.");
if (!hasOg) console.log("• No social preview image. Run: node tools/make-og.mjs");
