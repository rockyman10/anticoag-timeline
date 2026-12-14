#!/usr/bin/env node
/* scripts/ci-accept-remedy-guideline-removal.js
 * Exit 0 only when the working tree differs from origin/main (override with
 * --base) by one change: RE-MEDY's guidelines array goes from the CHEST 2021
 * entry below to []. Any other card, field, or detail change fails.
 * Verify calls this after check-trial-digits and diff-card-render. Those
 * scripts still report the removal. This script lets that one removal pass CI.
 * It never edits files.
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
const CHEST = {
  society: "CHEST",
  document: "CHEST Guideline on Antithrombotic Therapy for VTE (Second Update)",
  year: 2021,
  note: "2021 CHEST Guideline on Antithrombotic Therapy for VTE (Second Update) lists the combined RE-MEDY and RE-SONATE report as reference 201, but its text discusses only the placebo-controlled RE-SONATE comparison, so only the reference is given. Active-control extended-treatment comparison of dabigatran with warfarin. RE-SONATE covers the placebo comparison.",
  url: "https://journal.chestnet.org/article/S0012-3692(21)01506-3/fulltext"
};

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try {
    return execFileSync("git", ["show", `${rev}:${rel}`], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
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
    console.error(`ci-accept-remedy-guideline-removal: cannot read ${rev || "working tree"}:${TRIALS}`);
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
function same(a, b) {
  return JSON.stringify(canon(a)) === JSON.stringify(canon(b));
}
function fail(msg) {
  console.error("ci-accept-remedy-guideline-removal: FAILED — " + msg);
  process.exit(1);
}

const head = loadCombined(null);
const baseCards = loadCombined(base);
const baseById = new Map(baseCards.map(t => [t.id, t]));
if (head.length !== baseCards.length) fail(`card count ${baseCards.length} -> ${head.length}`);
const problems = [];
for (const t of head) {
  const old = baseById.get(t.id);
  if (!old) { problems.push(t.id + " is not on " + base); continue; }
  const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
  for (const k of keys) {
    if (t.id === "re-medy" && k === "guidelines") continue;
    if (!same(t[k], old[k])) problems.push(t.id + "." + k);
  }
}
for (const t of baseCards) if (!head.some(x => x.id === t.id)) problems.push(t.id + " removed");
if (problems.length) fail("other fields differ: " + problems.join(", "));

const next = head.find(t => t.id === "re-medy");
const prev = baseById.get("re-medy");
if (!next || !prev) fail("re-medy card missing");
if (!Array.isArray(next.guidelines) || next.guidelines.length !== 0) fail("re-medy.guidelines is not []");
if (!same(prev.guidelines, [CHEST])) fail("base re-medy.guidelines is not the CHEST 2021 entry");

const headDetails = readRev(null, DETAILS);
const baseDetails = readRev(base, DETAILS);
if (headDetails !== baseDetails) fail("trial-details.js differs from " + base);

console.log(`ci-accept-remedy-guideline-removal: OK — only re-medy.guidelines, CHEST 2021 entry removed, ${head.length} cards vs ${base}`);
