// Public ATS scan (Greenhouse/Lever/Ashby). No auth, no LinkedIn. Usage: node board-scan.mjs [hours=24] [--probe]
import fs from 'node:fs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const ex = promisify(execFile);
const hours = Number(process.argv[2]) || 24, probe = process.argv.includes('--probe');
const map = JSON.parse(fs.readFileSync(new URL('../board-map.json', import.meta.url)));
const cutoff = Date.now() - hours * 3600e3;
const TITLE = /(product (manager|lead|director|owner|management|head)|head of product|group product|principal pm|vp,? product|chief product)/i;
const NOISE = /(marketing|design|engineer|sales|account|policy|enablement|assistant|analyst|recruit|strategist)/i;
// curl honors the sandbox proxy; Node fetch does not
const get = async u => { const {stdout} = await ex('curl', ['-sS','-f','-m','25','-L',u], {maxBuffer: 1<<28}); return JSON.parse(stdout); };
const out = {checked: 0, ok: [], failed: [], unverifiable: [], jobs: []};
await Promise.all(Object.entries(map).map(async ([co, b]) => {
  try {
    let list = [];
    if (b.gh) { const d = await get(`https://boards-api.greenhouse.io/v1/boards/${b.gh}/jobs?content=false`);
      list = d.jobs.map(j => ({t: j.title, loc: j.location?.name, url: j.absolute_url, ts: Date.parse(j.first_published || j.updated_at)})); }
    else if (b.lever) { const d = await get(`https://api.lever.co/v0/postings/${b.lever}?mode=json`);
      list = d.map(j => ({t: j.text, loc: j.categories?.location, url: j.hostedUrl, ts: j.createdAt})); }
    else if (b.ashby) { const d = await get(`https://api.ashbyhq.com/posting-api/job-board/${b.ashby}`);
      list = d.jobs.map(j => ({t: j.title, loc: j.location, url: j.jobUrl, ts: Date.parse(j.publishedAt)})); }
    else { out.unverifiable.push(co); return; }
    out.ok.push(`${co} (${list.length} open)`);
    if (probe) return;
    for (const j of list) if (TITLE.test(j.t) && !NOISE.test(j.t) && j.ts >= cutoff) out.jobs.push({co, ...j, posted: new Date(j.ts).toISOString()});
  } catch (e) { out.failed.push(`${co}: ${e.message}`); }
}));
out.checked = Object.keys(map).length;
console.log(JSON.stringify(out, null, 1));
