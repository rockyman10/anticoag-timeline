#!/usr/bin/env node
/* scripts/ci-accept-batch7-detail.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *     A crash, a console.error path, or any other status is not accepted.
 *   - every mismatch is one of re-dual-pci, caravaggio, compass, optimas, envisage-tavi-af,
 *     peitho and prestige-af, and each digit mismatch is a field missing
 *     on the base (the new sources and Deeper detail fields)
 *   - the two trials.js copies and the two trial-details.js copies are
 *     byte-identical
 *   - existing card fields and detail records are unchanged, and the new
 *     sources lists and detail records match the sha256 pinned from
 *     batch7.patch (sha1 c0247d0f7e374d11760bf1110e1f34f53d7c97cb)
 * Once the base already contains these seven detail records, acceptance is
 * skipped: this script runs the guard and returns the guard's own status.
 * Verify on main after the merge, and any later pull request, keeps the guard.
 * Usage: node scripts/ci-accept-batch7-detail.js <check-trial-digits|diff-card-render> [--base origin/main]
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
const NEW_IDS = ["re-dual-pci", "caravaggio", "compass", "optimas", "envisage-tavi-af", "peitho", "prestige-af"];
/* Canonical JSON sha256 of each new sources list and detail record. */
const SOURCES_SHA256 = {
  "re-dual-pci": "b7721f5d7fefcb0840fe878521bc1929d877cfa1f9afff87835ed791cd57a694",
  "caravaggio": "f15138657ef6ea59f850c97406fef5c849bf005648e58fdccaa0b939391dce0e",
  "compass": "2ea4e6153c9762863041ac735a0bddcae1aedf511d98b096cc573e9bb6fdd3fa",
  "optimas": "54a9390c59fe625bcac06c14597059d133c26d221a4fc58c5ae2b87fee51af37",
  "envisage-tavi-af": "6c0630883409d70c853cfd41b0d1ab5b4fb91db19ffe7cfc1f45b7ce4d89444e",
  "peitho": "0eb9a0c815a9abf7abbf480348fa97b8a43a52b7b03957afa2cb1229ddecb10f",
  "prestige-af": "38a23799512a637bf36b0497c5dc37866bf6506474e3c282e3247c2c63ee8cc4"
};
const DETAIL_SHA256 = {
  "re-dual-pci": "9e733030087a5e6525dcbc4d78162ecdf35b4133928409acb37bd16f7f1b75b1",
  "caravaggio": "537f07ab320f7c02ffed42d9643c1a665eda79621eb38ebb918bfdf9a3da9553",
  "compass": "4da148caab6e3edf9a475171556d0262871fe5930fa8d22da9d190fa8f4f1db7",
  "optimas": "d14d581d76552b3edcf678b7bb20f913b69c76548e93d06932b368bd99f0f0d8",
  "envisage-tavi-af": "e5d0489987db1a361e8ba173dca8d31f17fb9550a98428b3d904315f4f03a3b4",
  "peitho": "eee079e53099f38d2872e1fac74f495630bee1e5a67c86f78b25b0dbd05c1d1c",
  "prestige-af": "92867ecb319896680e1e6018d48144fe6c5e212a22cd9b48c2fa4583a8e17f87"
};

const GUARDS = {
  "check-trial-digits": "check-trial-digits.js",
  "diff-card-render": "diff-card-render.js"
};

function fail(msg) {
  console.error("ci-accept-batch7-detail: FAILED — " + msg);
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
  fail("usage: node scripts/ci-accept-batch7-detail.js <check-trial-digits|diff-card-render> [--base origin/main]");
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
      // trial-details.js passes Node's default 1 MiB buffer with batch 7.
      maxBuffer: 64 * 1024 * 1024
    });
  } catch (e) {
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
  return NEW_IDS.every((id) => {
    const rec = loaded.details[id];
    return loaded.ids.includes(id) && rec && rec.detail && Array.isArray(rec.sourceNotes) && rec.sourceNotes.length > 0;
  });
}
function runGuard(inherit) {
  return spawnSync(process.execPath, [guardPath, "--base", base], {
    cwd: root,
    encoding: "utf8",
    stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"],
    maxBuffer: 8 * 1024 * 1024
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
  for (const line of body) {
    const split = line.indexOf(": ");
    const space = line.indexOf(" ");
    if (split < 0 || space < 0 || space > split) fail("unparsed digit mismatch: " + line);
    const id = line.slice(0, space);
    const msg = line.slice(split + 2);
    if (!NEW_IDS.includes(id)) fail("digit mismatch is outside the seven batch-7 cards: " + line);
    if (msg !== "field missing on " + base) fail("digit mismatch is not a new field: " + line);
    seen.add(id);
  }
  for (const id of NEW_IDS) if (!seen.has(id)) fail("no new fields on " + id);
}
function assertRenderMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "render");
  if (count !== body.length) fail("diff-card-render summary count does not match the difference lines");
  const expected = new Set();
  for (const id of NEW_IDS) {
    expected.add(id + " data: combined card JSON differs");
    expected.add(id + " text: rendered card text differs");
  }
  for (const line of body) {
    if (!expected.has(line)) fail("render diff is outside the seven batch-7 cards: " + line);
  }
  if (body.length !== expected.size) fail("render diff count " + body.length + ", expected " + expected.size);
}
function assertPinnedRecords() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  const head = load(null);
  const prev = load(base);
  if (!same(head.ids, prev.ids.concat(NEW_IDS))) fail("ANTICOAG_TRIAL_DETAIL_IDS is not the base list plus the seven batch-7 ids");
  if (head.trials.length !== prev.trials.length) fail("card count " + prev.trials.length + " -> " + head.trials.length);
  const prevById = new Map(prev.trials.map((t) => [t.id, t]));
  const headIds = new Set();
  for (const t of head.trials) {
    headIds.add(t.id);
    const old = prevById.get(t.id);
    if (!old) fail(t.id + " is not on " + base);
    const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
    for (const k of keys) {
      if (NEW_IDS.includes(t.id) && k === "sources") continue;
      if (!same(t[k], old[k])) fail("existing field differs: " + t.id + "." + k);
    }
    if (NEW_IDS.includes(t.id)) {
      if (Object.prototype.hasOwnProperty.call(old, "sources")) fail(t.id + ".sources already on " + base);
      if (!Array.isArray(t.sources) || t.sources.length === 0) fail(t.id + ".sources is not a non-empty list");
      if (sha256(t.sources) !== SOURCES_SHA256[t.id]) fail(t.id + ".sources is not the pinned batch-7 record");
      if (t.reviewedBy) fail("reviewedBy is set on " + t.id);
    }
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
    if (sha256(rec) !== DETAIL_SHA256[id]) fail(id + " detail record is not the pinned batch-7 record");
  }
}

const prev = load(base);
if (recordsPresent(prev)) {
  console.log("ci-accept-batch7-detail: skipped — " + base + " already contains the seven batch-7 detail records; " + guardName + " status stands");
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

console.log("ci-accept-batch7-detail: OK — sole " + guardName + " mismatch is the seven batch-7 cards, sources and detail sha256 pinned, vs " + base);
