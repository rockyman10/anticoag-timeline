#!/usr/bin/env node
/* scripts/ci-accept-batch4-detail.js
 * Exit 0 only when the working tree differs from origin/main (override with
 * --base) by Deeper detail for these seven cards: bridge, pause, periop2,
 * timing, axadia-afnet-8, canvas, alone-af. Each of those cards gains a
 * sources list, a new record in trial-details.js, and an id appended to
 * ANTICOAG_TRIAL_DETAIL_IDS. Existing card fields and the 18 detail records
 * already on main stay identical. Any other card, field, or detail change fails.
 * Verify calls this after check-trial-digits and diff-card-render. Those
 * scripts still report the new fields. This script lets that one addition pass CI.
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
const NEW_IDS = ["bridge", "pause", "periop2", "timing", "axadia-afnet-8", "canvas", "alone-af"];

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
function load(rev) {
  const tSrc = readRev(rev, TRIALS);
  if (tSrc == null) {
    console.error(`ci-accept-batch4-detail: cannot read ${rev || "working tree"}:${TRIALS}`);
    process.exit(1);
  }
  const trialsWin = evalWin(tSrc, (rev || "working") + ":" + TRIALS);
  if (!Array.isArray(trialsWin.ANTICOAG_TRIALS)) throw new Error("ANTICOAG_TRIALS missing");
  const dSrc = readRev(rev, DETAILS);
  if (dSrc == null) {
    console.error(`ci-accept-batch4-detail: cannot read ${rev || "working tree"}:${DETAILS}`);
    process.exit(1);
  }
  const detailsWin = evalWin(dSrc, (rev || "working") + ":" + DETAILS);
  return {
    trials: trialsWin.ANTICOAG_TRIALS,
    ids: trialsWin.ANTICOAG_TRIAL_DETAIL_IDS,
    details: detailsWin.ANTICOAG_TRIAL_DETAILS || null
  };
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
  console.error("ci-accept-batch4-detail: FAILED — " + msg);
  process.exit(1);
}

const head = load(null);
const prev = load(base);
if (!Array.isArray(head.ids) || !Array.isArray(prev.ids)) fail("ANTICOAG_TRIAL_DETAIL_IDS missing");
if (!head.details || !prev.details) fail("ANTICOAG_TRIAL_DETAILS missing");
if (head.trials.length !== prev.trials.length) fail(`card count ${prev.trials.length} -> ${head.trials.length}`);

const expectedIds = prev.ids.concat(NEW_IDS);
if (!same(head.ids, expectedIds)) fail("ANTICOAG_TRIAL_DETAIL_IDS is not main's list plus the seven batch-4 ids");

const prevById = new Map(prev.trials.map(t => [t.id, t]));
const problems = [];
for (const t of head.trials) {
  const old = prevById.get(t.id);
  if (!old) { problems.push(t.id + " is not on " + base); continue; }
  const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
  for (const k of keys) {
    if (NEW_IDS.includes(t.id) && k === "sources") continue;
    if (!same(t[k], old[k])) problems.push(t.id + "." + k);
  }
  if (NEW_IDS.includes(t.id)) {
    if (Object.prototype.hasOwnProperty.call(old, "sources")) problems.push(t.id + ".sources already on " + base);
    if (!Array.isArray(t.sources) || t.sources.length === 0) problems.push(t.id + ".sources is not a non-empty list");
  }
}
for (const t of prev.trials) if (!head.trials.some(x => x.id === t.id)) problems.push(t.id + " removed");
if (problems.length) fail("other card fields differ: " + problems.join(", "));

const prevKeys = Object.keys(prev.details);
const headKeys = Object.keys(head.details);
const added = headKeys.filter(id => !Object.prototype.hasOwnProperty.call(prev.details, id));
const removed = prevKeys.filter(id => !Object.prototype.hasOwnProperty.call(head.details, id));
const changed = prevKeys.filter(id => Object.prototype.hasOwnProperty.call(head.details, id) && !same(prev.details[id], head.details[id]));
if (removed.length) fail("detail records removed: " + removed.join(", "));
if (changed.length) fail("existing detail records changed: " + changed.join(", "));
if (!same(added.slice().sort(), NEW_IDS.slice().sort())) fail("detail records added: " + (added.join(", ") || "(none)"));
for (const id of NEW_IDS) {
  const rec = head.details[id];
  if (!rec || !rec.detail || !Array.isArray(rec.sourceNotes) || rec.sourceNotes.length === 0) {
    fail(id + " detail record is missing detail or sourceNotes");
  }
}

console.log(`ci-accept-batch4-detail: OK — sources and Deeper detail added for ${NEW_IDS.join(", ")}; ${head.trials.length} cards; existing detail records unchanged vs ${base}`);
