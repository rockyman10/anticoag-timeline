#!/usr/bin/env node
/* scripts/ci-accept-batch5-detail.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *     A crash, a console.error path, or any other status is not accepted.
 *   - every mismatch is one of arcadia, cristal, annexa-4, attract, home-pe,
 *     atis-nvaf and amulet-ide, and each digit mismatch is a field missing
 *     on the base (the new sources and Deeper detail fields)
 *   - the two trials.js copies and the two trial-details.js copies are
 *     byte-identical
 *   - existing card fields and detail records are unchanged, and the new
 *     sources lists and detail records match the sha256 pinned from
 *     batch5.patch (sha1 5181ca14c98a2586d32729245069c37371ca3890)
 * Once the base already contains these seven detail records, acceptance is
 * skipped: this script runs the guard and returns the guard's own status.
 * Verify on main after the merge, and any later pull request, keeps the guard.
 * Usage: node scripts/ci-accept-batch5-detail.js <check-trial-digits|diff-card-render> [--base origin/main]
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
const NEW_IDS = ["arcadia", "cristal", "annexa-4", "attract", "home-pe", "atis-nvaf", "amulet-ide"];
/* Canonical JSON sha256 of each new sources list and detail record. */
const SOURCES_SHA256 = {
  arcadia: "6905a6352dc99c7339b670778c9ae9da91f2857f2a85d904908faac42769afd3",
  cristal: "f19d9a5131e498adfdf6f95b3c226930f3ea48e409dd29d077f4b692eb272769",
  "annexa-4": "a30aa53584b28740de137ddebf9f3dfa082a3828591d58919147b0eb459ae062",
  attract: "9ed73f48dca15048724b4cbd9440d4c18f0e6dbe2c86b4bcb3ae8f9747b8f398",
  "home-pe": "aca59256cb146f72bf51bee887fb12067d6ff8680d947988a7bee14da1805c10",
  "atis-nvaf": "dfea321f5ca02eaa0f66d6b8e63b9c7176d63092668e4150705e55536741ccd6",
  "amulet-ide": "51bcb29b4b8f2adcb6eec4f80f4900871be3b54bf42e32fa83de50d8ebcb1b5b"
};
const DETAIL_SHA256 = {
  arcadia: "de0feb1b43cb59ae0a0888f1fb8b6823792e7011a1fdf88106129c86f1c4eae1",
  cristal: "c931118ca25b8614219687c35233d9236ede2e2c8f41f1ff0243d192534ebdee",
  "annexa-4": "91f23073962037e01ad37b1e1c450f3e5829c13727ad8c1abedbd38f038c8709",
  attract: "134aabd9ab59e20f89ed105d805f2b057a0c0e2faf55cafebfb53b192d745262",
  "home-pe": "756339e56efe2ccdbcddecde191f29ac24257676f3d3b7249cb54b590ca9de31",
  "atis-nvaf": "bf0a665e1a44df57592c6f3b7e14f79bd7716d6bef5239036b2260846d66e295",
  "amulet-ide": "3e379cef12ef54eb0308c287f1c71d6a1f419fda8c8621a2482e3928e2735f4d"
};

const GUARDS = {
  "check-trial-digits": "check-trial-digits.js",
  "diff-card-render": "diff-card-render.js"
};

function fail(msg) {
  console.error("ci-accept-batch5-detail: FAILED — " + msg);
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
  fail("usage: node scripts/ci-accept-batch5-detail.js <check-trial-digits|diff-card-render> [--base origin/main]");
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
      stdio: ["ignore", "pipe", "pipe"]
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
    if (!NEW_IDS.includes(id)) fail("digit mismatch is outside the seven batch-5 cards: " + line);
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
    if (!expected.has(line)) fail("render diff is outside the seven batch-5 cards: " + line);
  }
  if (body.length !== expected.size) fail("render diff count " + body.length + ", expected " + expected.size);
}
function assertPinnedRecords() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  const head = load(null);
  const prev = load(base);
  if (!same(head.ids, prev.ids.concat(NEW_IDS))) fail("ANTICOAG_TRIAL_DETAIL_IDS is not the base list plus the seven batch-5 ids");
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
      if (sha256(t.sources) !== SOURCES_SHA256[t.id]) fail(t.id + ".sources is not the pinned batch-5 record");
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
    if (sha256(rec) !== DETAIL_SHA256[id]) fail(id + " detail record is not the pinned batch-5 record");
  }
}

const prev = load(base);
if (recordsPresent(prev)) {
  console.log("ci-accept-batch5-detail: skipped — " + base + " already contains the seven batch-5 detail records; " + guardName + " status stands");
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

console.log("ci-accept-batch5-detail: OK — sole " + guardName + " mismatch is the seven batch-5 cards, sources and detail sha256 pinned, vs " + base);
