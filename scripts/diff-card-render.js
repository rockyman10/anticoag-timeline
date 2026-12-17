#!/usr/bin/env node
/* scripts/diff-card-render.js — prove a trial-card split did not change reader-visible text.
 * Merges js/data/trial-details.js back onto each card, then diffs two serializations
 * against a git revision (default origin/main, override with --base <ref>):
 *   data   canonical JSON of the combined card
 *   text   plain-text rendering of the Trial snapshot, More details, and Deeper detail
 * The text render applies the page's Limitations dedupe on the working copy only
 * (a Deeper detail bullet that repeats the journal Limitations sentence is omitted).
 * Usage: node scripts/diff-card-render.js [--base origin/main]
 * Exit 1 if any card differs. It never edits files.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const base = baseIdx >= 0 ? args[baseIdx + 1] : "origin/main";
const TRIALS = "js/data/trials.js";
const DETAILS = "js/data/trial-details.js";

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try {
    return execFileSync("git", ["show", `${rev}:${rel}`], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    return null;
  }
}
function evalWin(src, filename) {
  const win = {};
  vm.runInNewContext(src, { window: win }, { filename });
  return win;
}
function loadCombined(rev) {
  const tSrc = readRev(rev, TRIALS);
  if (tSrc == null) {
    console.error(`diff-card-render: cannot read ${rev || "working tree"}:${TRIALS}`);
    process.exit(1);
  }
  const win = evalWin(tSrc, (rev || "working") + ":" + TRIALS);
  if (!Array.isArray(win.ANTICOAG_TRIALS)) throw new Error("ANTICOAG_TRIALS missing");
  const dSrc = readRev(rev, DETAILS);
  const details = dSrc ? (evalWin(dSrc, (rev || "working") + ":" + DETAILS).ANTICOAG_TRIAL_DETAILS || {}) : {};
  return win.ANTICOAG_TRIALS.map(t => {
    const rec = details[t.id];
    if (!rec) return t;
    const copy = Object.assign({}, t);
    if (rec.detail !== undefined) copy.detail = rec.detail;
    if (rec.sourceNotes !== undefined) copy.sourceNotes = rec.sourceNotes;
    return copy;
  });
}
function canon(v) {
  if (Array.isArray(v)) return v.map(canon);
  if (v && typeof v === "object") {
    const o = {};
    for (const k of Object.keys(v).sort()) o[k] = canon(v[k]);
    return o;
  }
  return v;
}
const norm = s => String(s || "").replace(/\s+/g, " ").trim();
const DETAIL_SECTIONS = [
  ["baseline", "Who was enrolled"],
  ["endpoints", "Other outcomes"],
  ["subgroups", "Subgroups (hypothesis-generating)"],
  ["nnt", "Numbers needed to treat"],
  ["dosing", "Trial dosing and current U.S. label"],
  ["ttr", "Warfarin control (TTR)"],
  ["conduct", "Follow-up and analysis"],
  ["funding", "Funding"],
  ["limitations", "Limitations"]
];

function composeJournal(t) {
  const background = t.background ||
    `This trial (${t.yearLabel}) addressed ${t.indication} care. Narrative context beyond curated fields is limited—see primary paper for full background.`;
  const designNotes = t.designNotes ||
    `Design details beyond the curated summary are incomplete here. Population: ${t.population}. Intervention: ${t.intervention}. Comparator: ${t.comparator}.`;
  const strengths = t.strengths || "Not summarized here beyond the primary efficacy and safety fields.";
  const limitations = t.limitations || t.caveats || "Not summarized here — interpret with the published protocol and local guidelines.";
  const caveats = t.caveats || limitations;
  const practiceTakeaway = t.practiceTakeaway || t.journalClub || t.takeaway;
  return { background, designNotes, strengths, limitations, caveats, practiceTakeaway };
}

function detailBlock(t, dedupe) {
  const D = t && t.detail;
  if (!D) return "";
  let limitations = D.limitations;
  if (dedupe && Array.isArray(limitations) && t.limitations) {
    const cardLim = norm(t.limitations);
    limitations = limitations.filter(it => norm(it && it.text) !== cardLim);
  }
  const block = limitations === D.limitations ? D : Object.assign({}, D, { limitations });
  const lines = ["Deeper detail"];
  for (const [k, h] of DETAIL_SECTIONS) {
    const v = block[k];
    if (!v || (Array.isArray(v) && !v.length)) continue;
    lines.push(h);
    if (k === "endpoints") {
      for (const tb of v) {
        if (tb.title) lines.push(tb.title);
        lines.push(tb.unit);
        lines.push(["Outcome"].concat(tb.arms || [], tb.comparisons || []).join(" | "));
        for (const r of tb.rows || []) lines.push([r.label].concat(r.values || [], r.effects || []).join(" | "));
        if (tb.note) lines.push(tb.note);
      }
    } else if (k === "ttr" || k === "funding") lines.push(v.text);
    else if (k === "limitations") for (const it of v) lines.push(it.text);
    else {
      for (const it of v) lines.push((it.label || "") + ": " + (it.value != null ? it.value : it.text));
      if (k === "subgroups") lines.push("Subgroup results are hypothesis-generating; interaction P values are shown where the paper reports them.");
    }
  }
  const notes = Array.isArray(t.sourceNotes) ? t.sourceNotes : [];
  if (notes.length) {
    lines.push("Sources and page loci");
    for (const n of notes) lines.push(n.id + " · " + n.locus + (n.arithmetic ? " · " + n.arithmetic : ""));
  }
  return lines.join("\n");
}

function questions(t) {
  const lines = [];
  for (const q of t.questionsAnswered || []) lines.push("What it answered: " + q.text + (q.source ? " (Source: " + q.source + ")" : ""));
  for (const q of t.questionsOpen || []) {
    const S = [q.source, q.addressedBy].filter((x, i, a) => x && a.indexOf(x) === i);
    lines.push("Questions still open: " + q.text + (S.length ? " (Source: " + S.join("; ") + ")" : ""));
  }
  return lines.join("\n");
}

function guidelines(t) {
  return (t.guidelines || []).map(g => [g.society, g.document, g.year, g.note].filter(x => x != null && x !== "").join(" — ")).join("\n");
}

function renderText(t, dedupe) {
  const jc = composeJournal(t);
  const parts = [
    t.acronym,
    t.yearLabel,
    t.indication,
    t.status,
    t.title,
    t.regulatoryNote || "",
    "Key takeaway",
    jc.practiceTakeaway || t.takeaway,
    t.expectedResults || "",
    "Population",
    t.population,
    "Intervention",
    t.intervention,
    "Comparator",
    t.comparator,
    "Primary / key efficacy",
    t.primaryResult,
    "Bleeding / safety",
    t.safety,
    "Important caveats",
    jc.caveats,
    guidelines(t),
    detailBlock(t, dedupe),
    t.cite || "",
    t.doi || "",
    "Background / why it mattered",
    jc.background,
    "Design",
    jc.designNotes,
    "Strengths",
    jc.strengths,
    "Limitations",
    jc.limitations,
    questions(t),
    t.journalClub || ""
  ];
  return parts.filter(s => s != null && String(s) !== "").join("\n");
}

const head = loadCombined(null);
const baseCards = loadCombined(base);
const baseById = new Map(baseCards.map(t => [t.id, t]));
const diffs = [];
for (const t of head) {
  const old = baseById.get(t.id);
  if (!old) { diffs.push(t.id + " (card): missing on " + base); continue; }
  const dataA = JSON.stringify(canon(old));
  const dataB = JSON.stringify(canon(t));
  if (dataA !== dataB) diffs.push(t.id + " data: combined card JSON differs");
  const textA = renderText(old, false);
  const textB = renderText(t, true);
  if (textA !== textB) diffs.push(t.id + " text: rendered card text differs");
}
for (const t of baseCards) if (!head.some(x => x.id === t.id)) diffs.push(t.id + " (card): removed");

if (diffs.length) {
  diffs.forEach(d => console.log(d));
  console.log(`diff-card-render: FAILED — ${diffs.length} difference(s) across ${head.length} card(s) vs ${base}`);
  // Do not process.exit here. A large pipe buffer can drop this summary
  // when the process exits before stdout drains, and the accept script then
  // sees no summary line.
  process.exitCode = 1;
} else {
  console.log(`diff-card-render: IDENTICAL — ${head.length} cards, 0 data diffs, 0 rendered-text diffs vs ${base}`);
}
