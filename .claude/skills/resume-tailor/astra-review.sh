#!/usr/bin/env bash
# Round (d): send an anonymized resume + JD to OpenAI gpt-6-astra for critique.
# Usage: astra-review.sh resume.txt jd.txt
# The API key is injected by the network proxy; none is read here.
set -euo pipefail
R="$1"; J="$2"
python3 -I - "$R" "$J" <<'PY'
import sys, re, json, subprocess
resume, jd = (open(p, encoding="utf-8").read() for p in sys.argv[1:3])
# Strip identifiers: email, phone, URLs, name line
resume = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "[email]", resume)
resume = re.sub(r"\+?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}", "[phone]", resume)  # not date ranges
resume = re.sub(r"(https?://\S+|(?:www\.)?(?:linkedin|github)\.com/\S+)", "[link]", resume)
resume = re.sub(r"(?i)shifia\s+mittal", "[candidate]", resume)
prompt = (
 "You are a senior hiring manager and resume editor. Critique this resume for the job description below. "
 "Return: (1) AI-sounding or filler phrasing, quoting each; (2) weak or unclear bullets; "
 "(3) missing JD keywords that the resume text could truthfully support; (4) credibility risks a recruiter would probe; "
 "(5) top 5 edits ranked. Do NOT invent experience or metrics; only suggest rewording or reordering of what is written.\n\n"
 f"=== JOB DESCRIPTION ===\n{jd}\n\n=== RESUME ===\n{resume}")
body = json.dumps({"model": "gpt-6-astra", "input": prompt})
out = subprocess.run(["curl","-s","--max-time","300","https://api.openai.com/v1/responses",
    "-H","Content-Type: application/json","-d",body],capture_output=True,text=True).stdout
d = json.loads(out)
if d.get("error"): sys.exit("Astra error: %s" % d["error"])
print("\n".join(c.get("text","") for o in d.get("output",[]) for c in o.get("content",[])))
PY
