#!/usr/bin/env node
/* scripts/ci-accept-batch9-detail.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *     A crash, a console.error path, or any other status is not accepted.
 *   - every mismatch is one of navigate-esus, respect-esus, apache-af, warfasa
 *     and oceanic-stroke (new sources / Deeper detail fields missing on base),
 *     plus the single pinned bibliographic print-pagination update on
 *     asap-too.cite (PMID 43018511; J Am Coll Cardiol 2026;88(25):2676-2691)
 *   - the two trials.js copies and the two trial-details.js copies are
 *     byte-identical
 *   - existing card fields and detail records are unchanged (other than
 *     asap-too.cite and the pinned sources additions), and the new sources
 *     lists and detail records match the sha256 pinned from batch9.patch
 * Stacked on Batch 8 (commit 7dee645d / PR #88): once #88 merges into
 * origin/main, --base origin/main matches the 53-detail-card base directly.
 * Once the base already contains these five detail records and the updated
 * asap-too.cite, acceptance is skipped: this script runs the guard and returns
 * the guard's own status. Verify on main after the merge, and any later pull
 * request, keeps the guard.
 * Usage: node scripts/ci-accept-batch9-detail.js <check-trial-digits|diff-card-render> [--base origin/main]
 * It never edits files. Do not chain it with `||`.
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync, spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const TRIALS = "js/data/trials.js";
const DETAILS = "js/data/trial-details.js";
const CAP_TRIALS = "capacitor/www/js/data/trials.js";
const CAP_DETAILS = "capacitor/www/js/data/trial-details.js";
const NEW_IDS = ["navigate-esus","respect-esus","apache-af","warfasa","oceanic-stroke"];
const SRC_NEW_IDS = ["navigate-esus","respect-esus","apache-af","warfasa"];
const SRC_APPEND_IDS = ["oceanic-stroke"];
const ASAP_ID = "asap-too";
const ASAP_OLD_CITE = "Reddy VY, et al. J Am Coll Cardiol. Published online October 31, 2026. doi:10.1016/j.jacc.2026.10.007";
const ASAP_NEW_CITE = "Reddy VY, et al. J Am Coll Cardiol. 2026;88(25):2676-2691. doi:10.1016/j.jacc.2026.10.007";
const ASAP_DIGIT_LINE = "asap-too asap-too.cite: digits 312026101016202610007 -> 2026882526762691101016202610007";

/* Canonical JSON sha256 of each pinned sources list and detail record. */
const SOURCES_SHA256 = {
  "navigate-esus": "b76f8a1608050f3f1adea5f308177941471b3740531a969285b6a9981169aeeb",
  "respect-esus": "6a5d0d79d617e20370656207414cee8af835c1d4f12b515c9553f92608bd4c23",
  "apache-af": "507a4dcc4ee3d709f76d61a43f0ff8d032a5e04ce05b780fb6bef3f7cac05401",
  "warfasa": "7fb6c5552b13eb1902ab6af4b168334ba18095495a914d403cc651a34c729637",
  "oceanic-stroke": "7555f7921539d24d96baea306e8247a4ea5d25443dff303bd9e32b7225c40bfe"
};
const DETAIL_SHA256 = {
  "navigate-esus": "a33eebbecf64fb7eee860b36d121d01ed46e91ef9a33235daa70cd07cc3590f2",
  "respect-esus": "b7b805e574994456c8d00eb66477d52c5b40b6eb16eed17c6b6035e695d2abfc",
  "apache-af": "e2dd08ca5b86fcb8653b57c5d0d31c049af7a0e1aa487d0f523139132097dd62",
  "warfasa": "df0a23ad2178489f00feb49d69b6224ab0a53fbcba697e3c2420995406db262c",
  "oceanic-stroke": "b286ed1befb100797cef1eb86b0f503eeb2cedd1585d4f058a5eda2a547241fe"
};

const GUARDS = {
  "check-trial-digits": "check-trial-digits.js",
  "diff-card-render": "diff-card-render.js"
};

function fail(msg) {
  console.error("ci-accept-batch9-detail: FAILED — " + msg);
  process.exit(1);
}

const args = process.argv.slice(2);
let base = "origin/main";
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--base") {
    base = args[++i];
    if (!base) fail("missing --base value");
    continue;
  }
  positional.push(args[i]);
}
if (positional.length !== 1 || !GUARDS[positional[0]]) {
  fail("usage: node scripts/ci-accept-batch9-detail.js <check-trial-digits|diff-card-render> [--base origin/main]");
}
const guardName = positional[0];
const guardScript = GUARDS[guardName];
const guardPath = path.join(root, "scripts", guardScript);

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try {
    return execFileSync("git", ["show", `${rev}:${rel}`], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 64 * 1024 * 1024
    });
  } catch (_) {
    return null;
  }
}
function evalWin(src, filename) {
  const win = {};
  vm.runInNewContext(src, { window: win }, { filename });
  return win;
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
function sha256(v) {
  return crypto.createHash("sha256").update(JSON.stringify(canon(v)), "utf8").digest("hex");
}
function load(rev) {
  const tSrc = readRev(rev, TRIALS);
  if (tSrc == null) fail("cannot read " + (rev || "working tree") + ":" + TRIALS);
  const dSrc = readRev(rev, DETAILS);
  if (dSrc == null) fail("cannot read " + (rev || "working tree") + ":" + DETAILS);
  let trialsWin;
  let detailsWin;
  try {
    trialsWin = evalWin(tSrc, (rev || "working") + ":" + TRIALS);
    detailsWin = evalWin(dSrc, (rev || "working") + ":" + DETAILS);
  } catch (e) {
    fail("could not read cards on " + (rev || "working tree") + ": " + e.message);
  }
  if (!Array.isArray(trialsWin.ANTICOAG_TRIALS)) fail("ANTICOAG_TRIALS missing on " + (rev || "working tree"));
  if (!Array.isArray(trialsWin.ANTICOAG_TRIAL_DETAIL_IDS)) fail("ANTICOAG_TRIAL_DETAIL_IDS missing on " + (rev || "working tree"));
  if (!detailsWin.ANTICOAG_TRIAL_DETAILS) fail("ANTICOAG_TRIAL_DETAILS missing on " + (rev || "working tree"));
  return {
    trials: trialsWin.ANTICOAG_TRIALS,
    ids: trialsWin.ANTICOAG_TRIAL_DETAIL_IDS,
    details: detailsWin.ANTICOAG_TRIAL_DETAILS
  };
}
function recordsPresent(loaded) {
  const detailsOk = NEW_IDS.every((id) => {
    const rec = loaded.details[id];
    return loaded.ids.includes(id) && rec && rec.detail && Array.isArray(rec.sourceNotes) && rec.sourceNotes.length > 0;
  });
  const asap = loaded.trials.find((t) => t && t.id === ASAP_ID);
  return detailsOk && Boolean(asap && asap.cite === ASAP_NEW_CITE);
}
function runGuard(inherit) {
  return spawnSync(process.execPath, [guardPath, "--base", base], {
    cwd: root,
    encoding: "utf8",
    stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024
  });
}
function guardStatus(result) {
  if (result.error) fail("could not run " + guardScript + ": " + result.error.message);
  if (result.signal) fail(guardScript + " killed by signal " + result.signal);
  if (typeof result.status !== "number") fail(guardScript + " did not exit");
  return result.status;
}
function bytesEqual(a, b) {
  let left;
  let right;
  try {
    left = fs.readFileSync(path.join(root, a));
    right = fs.readFileSync(path.join(root, b));
  } catch (e) {
    fail(e.message);
  }
  if (!left.equals(right)) fail(b + " is not byte-identical to " + a);
}
function splitGuardOutput(stdout) {
  const lines = String(stdout || "").split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const summary = [];
  const body = [];
  for (const line of lines) {
    if (line.startsWith(guardName + ":")) summary.push(line);
    else body.push(line);
  }
  if (summary.length !== 1) fail(guardScript + " did not print exactly one mismatch summary");
  return { summary: summary[0], body };
}
function assertSummary(summary, kind) {
  const vs = " vs " + base;
  if (!summary.startsWith(guardName + ": FAILED — ") || !summary.endsWith(vs)) {
    fail(guardScript + " summary is not a mismatch against " + base);
  }
  const mid = summary.slice((guardName + ": FAILED — ").length, summary.length - vs.length);
  const pattern = kind === "digits"
    ? /^(\d+) mismatch\(es\) across (\d+) field\(s\)$/
    : /^(\d+) difference\(s\) across (\d+) card\(s\)$/;
  const m = mid.match(pattern);
  if (!m) fail(guardScript + " summary is not the mismatch line");
  return Number(m[1]);
}
function assertDigitMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "digits");
  if (count !== body.length || body.length === 0) fail("check-trial-digits summary count does not match the mismatch lines");
  const seen = new Set();
  let sawAsap = false;
  for (const line of body) {
    if (line === ASAP_DIGIT_LINE) {
      if (sawAsap) fail("duplicate asap-too.cite mismatch line");
      sawAsap = true;
      continue;
    }
    const split = line.indexOf(": ");
    const space = line.indexOf(" ");
    if (split < 0 || space < 0 || space > split) fail("unparsed digit mismatch: " + line);
    const id = line.slice(0, space);
    const msg = line.slice(split + 2);
    if (!NEW_IDS.includes(id)) fail("digit mismatch is outside the five batch-9 cards and asap-too.cite: " + line);
    if (msg !== "field missing on " + base) fail("digit mismatch is not a new field: " + line);
    seen.add(id);
  }
  for (const id of NEW_IDS) if (!seen.has(id)) fail("no new fields on " + id);
  if (!sawAsap) fail("expected asap-too.cite mismatch not found");
}
function assertRenderMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "render");
  if (count !== body.length) fail("diff-card-render summary count does not match the difference lines");
  const expected = new Set();
  for (const id of [...NEW_IDS, ASAP_ID]) {
    expected.add(id + " data: combined card JSON differs");
    expected.add(id + " text: rendered card text differs");
  }
  for (const line of body) {
    if (!expected.has(line)) fail("render diff is outside the five batch-9 cards and asap-too: " + line);
  }
  if (body.length !== expected.size) fail("render diff count " + body.length + ", expected " + expected.size);
}
function assertPinnedRecords() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  const head = load(null);
  const prev = load(base);
  if (!same(head.ids, prev.ids.concat(NEW_IDS))) fail("ANTICOAG_TRIAL_DETAIL_IDS is not the base list plus the five batch-9 ids");
  if (head.trials.length !== prev.trials.length) fail("card count " + prev.trials.length + " -> " + head.trials.length);
  const prevById = new Map(prev.trials.map((t) => [t.id, t]));
  const headIds = new Set();
  for (const t of head.trials) {
    headIds.add(t.id);
    const old = prevById.get(t.id);
    if (!old) fail(t.id + " is not on " + base);
    const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
    for (const k of keys) {
      if ((SRC_NEW_IDS.includes(t.id) || SRC_APPEND_IDS.includes(t.id)) && k === "sources") continue;
      if (t.id === ASAP_ID && k === "cite") continue;
      if (!same(t[k], old[k])) fail("existing field differs: " + t.id + "." + k);
    }
    if (t.id === ASAP_ID) {
      if (old.cite !== ASAP_OLD_CITE) fail("asap-too.cite on " + base + " does not match expected pre-update value");
      if (t.cite !== ASAP_NEW_CITE) fail("asap-too.cite does not match pinned print-pagination value");
    }
    if (SRC_NEW_IDS.includes(t.id)) {
      if (Object.prototype.hasOwnProperty.call(old, "sources")) fail(t.id + ".sources already on " + base);
      if (!Array.isArray(t.sources) || t.sources.length === 0) fail(t.id + ".sources is not a non-empty list");
      if (sha256(t.sources) !== SOURCES_SHA256[t.id]) fail(t.id + ".sources is not the pinned batch-9 record");
    }
    if (SRC_APPEND_IDS.includes(t.id)) {
      if (!Array.isArray(old.sources) || old.sources.length === 0) fail(t.id + ".sources missing on " + base);
      if (!Array.isArray(t.sources) || t.sources.length !== old.sources.length + 1) fail(t.id + ".sources did not append exactly one source");
      for (let i = 0; i < old.sources.length; i++) {
        if (!same(t.sources[i], old.sources[i])) fail(t.id + ".sources[" + i + "] changed");
      }
      if (sha256(t.sources) !== SOURCES_SHA256[t.id]) fail(t.id + ".sources is not the pinned batch-9 record");
    }
    if ((NEW_IDS.includes(t.id) || t.id === ASAP_ID) && t.reviewedBy) fail("reviewedBy is set on " + t.id);
  }
  for (const t of prev.trials) if (!headIds.has(t.id)) fail(t.id + " removed");
  const prevKeys = Object.keys(prev.details);
  const headKeys = Object.keys(head.details);
  for (const id of prevKeys) {
    if (!Object.prototype.hasOwnProperty.call(head.details, id)) fail("detail record removed: " + id);
    if (!same(prev.details[id], head.details[id])) fail("existing detail record changed: " + id);
  }
  const added = headKeys.filter((id) => !Object.prototype.hasOwnProperty.call(prev.details, id));
  if (!same(added.slice().sort(), NEW_IDS.slice().sort())) fail("detail records added: " + (added.join(", ") || "(none)"));
  for (const id of NEW_IDS) {
    const rec = head.details[id];
    if (!rec || !rec.detail || !Array.isArray(rec.sourceNotes) || rec.sourceNotes.length === 0) {
      fail(id + " detail record is missing detail or sourceNotes");
    }
    if (sha256(rec) !== DETAIL_SHA256[id]) fail(id + " detail record is not the pinned batch-9 record");
  }
}

const prev = load(base);
if (recordsPresent(prev)) {
  console.log("ci-accept-batch9-detail: skipped — " + base + " already contains the five batch-9 detail records and updated asap-too.cite; " + guardName + " status stands");
  process.exit(guardStatus(runGuard(true)));
}

const result = runGuard(false);
if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
const status = guardStatus(result);
if (result.stderr && result.stderr.length) {
  fail(guardScript + " wrote to stderr; a crash or read error is not a mismatch exit");
}
if (status === 0) process.exit(0);
if (status !== 1) fail(guardScript + " exited " + status + "; only the mismatch exit (1) can be accepted");

if (guardName === "check-trial-digits") assertDigitMismatches(result.stdout);
else assertRenderMismatches(result.stdout);
assertPinnedRecords();

console.log("ci-accept-batch9-detail: OK — sole " + guardName + " mismatch is the five batch-9 cards (sources and detail sha256 pinned) plus asap-too.cite, vs " + base);
