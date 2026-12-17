#!/usr/bin/env node
/* scripts/ci-accept-annexa4-dates.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *     A crash, a console.error path, or any other status is not accepted.
 *   - every mismatch is on the annexa-4 card: the digits of background,
 *     safety and caveats (two dates move from Dec 22 to Dec 22 plus Dec 23, and
 *     the EC decision date is added), and the two new entries sources[3] and
 *     sources[4] (field missing on the base). For the render guard, only
 *     "annexa-4 data" and "annexa-4 text".
 *   - the two trials.js copies and the two trial-details.js copies are
 *     byte-identical, and trial-details.js is byte-identical to the base
 *   - on the base, annexa-4.background, safety and caveats are the old strings
 *     and sources is the three-entry batch-5 list (all pinned by sha256); on the
 *     head they are the pinned new strings and the pinned five-entry list
 *   - every other card and every other annexa-4 field is unchanged
 * Once the base already holds the new annexa-4 strings, acceptance is skipped:
 * this script runs the guard and returns the guard's own status.
 * Usage: node scripts/ci-accept-annexa4-dates.js <check-trial-digits|diff-card-render> [--base origin/main]
 * It never edits files. Do not chain it with ||.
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
const ID = "annexa-4";
const FIELDS = ["background", "safety", "caveats"];
/* Canonical JSON sha256 of the old (base) and new (head) values. */
const OLD_SHA256 = {
  "background": "9da1b1fb5b6ece4c1734c517ab6612a41fca1c2d5594391f8584d907092e6de1",
  "safety": "63831eae12356e46976f59c498751bea38a81ca9881e12f21a1472410239d976",
  "caveats": "98548d3e33dd8d17fd36e9fa0d63d8d6185f3a28788f1d3d92023edcf9b6bbc1"
};
const NEW_SHA256 = {
  "background": "2cd8e15ca287362feec13a399de1bc33901d3b3b67900b46d3170684984e4c16",
  "safety": "ee4b481406205be0f2cd355cfd309d1bf8e091e841675938bfc887f4efb7836c",
  "caveats": "847d8af4a133c9b5377e5f63f6b674440b9fd555f41ee84245ce0059fcc0bda4"
};
const OLD_SOURCES_SHA256 = "a30aa53584b28740de137ddebf9f3dfa082a3828591d58919147b0eb459ae062";
const NEW_SOURCES_SHA256 = "0695c4cfde1b6d88be16f7201b6f9b9619780579a150d5dce12e8dba6b475d60";

const GUARDS = {
  "check-trial-digits": "check-trial-digits.js",
  "diff-card-render": "diff-card-render.js"
};

function fail(msg) {
  console.error("ci-accept-annexa4-dates: FAILED — " + msg);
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
  fail("usage: node scripts/ci-accept-annexa4-dates.js <check-trial-digits|diff-card-render> [--base origin/main]");
}
const guardName = positional[0];
const guardScript = GUARDS[guardName];
const guardPath = path.join(root, "scripts", guardScript);

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try {
    return execFileSync("git", ["show", rev + ":" + rel], {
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
  let win;
  try {
    win = evalWin(tSrc, (rev || "working") + ":" + TRIALS);
  } catch (e) {
    fail("could not read cards on " + (rev || "working tree") + ": " + e.message);
  }
  if (!Array.isArray(win.ANTICOAG_TRIALS)) fail("ANTICOAG_TRIALS missing on " + (rev || "working tree"));
  if (!Array.isArray(win.ANTICOAG_TRIAL_DETAIL_IDS)) fail("ANTICOAG_TRIAL_DETAIL_IDS missing on " + (rev || "working tree"));
  return { trials: win.ANTICOAG_TRIALS, ids: win.ANTICOAG_TRIAL_DETAIL_IDS };
}
function card(loaded, label) {
  const t = loaded.trials.find((x) => x.id === ID);
  if (!t) fail(ID + " is not on " + label);
  return t;
}
function newStringsPresent(loaded) {
  const t = loaded.trials.find((x) => x.id === ID);
  return !!t && FIELDS.every((k) => sha256(t[k]) === NEW_SHA256[k]) && Array.isArray(t.sources) && sha256(t.sources) === NEW_SOURCES_SHA256;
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
  const seenDigits = new Set();
  const seenMissing = new Set();
  for (const line of body) {
    const split = line.indexOf(": ");
    const space = line.indexOf(" ");
    if (split < 0 || space < 0 || space > split) fail("unparsed digit mismatch: " + line);
    const id = line.slice(0, space);
    const field = line.slice(space + 1, split);
    const msg = line.slice(split + 2);
    if (id !== ID) fail("digit mismatch is outside " + ID + ": " + line);
    const digitField = FIELDS.map((k) => ID + "." + k).includes(field);
    const missingField = /^annexa-4\.sources\[(3|4)\]\.(label|citation|url)$/.test(field);
    if (digitField) {
      if (!msg.startsWith("digits ")) fail("digit mismatch is not a digit change: " + line);
      seenDigits.add(field);
    } else if (missingField) {
      if (msg !== "field missing on " + base) fail("source mismatch is not a new field: " + line);
      seenMissing.add(field);
    } else {
      fail("digit mismatch is outside the pinned fields: " + line);
    }
  }
  if (seenDigits.size !== FIELDS.length) fail("expected digit changes in background, safety and caveats");
  if (seenMissing.size !== 6) fail("expected the six new fields of sources[3] and sources[4]");
}
function assertRenderMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "render");
  if (count !== body.length) fail("diff-card-render summary count does not match the difference lines");
  const expected = new Set([ID + " data: combined card JSON differs", ID + " text: rendered card text differs"]);
  for (const line of body) {
    if (!expected.has(line)) fail("render diff is outside " + ID + ": " + line);
  }
  if (body.length !== expected.size) fail("render diff count " + body.length + ", expected " + expected.size);
}
function assertPinned() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  const headDetails = readRev(null, DETAILS);
  const baseDetails = readRev(base, DETAILS);
  if (baseDetails == null) fail("cannot read " + base + ":" + DETAILS);
  if (headDetails !== baseDetails) fail(DETAILS + " differs from " + base);
  const head = load(null);
  const prev = load(base);
  if (!same(head.ids, prev.ids)) fail("ANTICOAG_TRIAL_DETAIL_IDS differs from " + base);
  if (head.trials.length !== prev.trials.length) fail("card count " + prev.trials.length + " -> " + head.trials.length);
  const prevById = new Map(prev.trials.map((t) => [t.id, t]));
  const headIds = new Set();
  for (const t of head.trials) {
    headIds.add(t.id);
    const old = prevById.get(t.id);
    if (!old) fail(t.id + " is not on " + base);
    const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
    for (const k of keys) {
      if (t.id === ID && (FIELDS.includes(k) || k === "sources")) continue;
      if (!same(t[k], old[k])) fail("existing field differs: " + t.id + "." + k);
    }
    if (t.reviewedBy) fail("reviewedBy is set on " + t.id);
  }
  for (const t of prev.trials) if (!headIds.has(t.id)) fail(t.id + " removed");
  const oldCard = card(prev, base);
  const newCard = card(head, "the working tree");
  for (const k of FIELDS) {
    if (sha256(oldCard[k]) !== OLD_SHA256[k]) fail(ID + "." + k + " on " + base + " is not the expected old text");
    if (sha256(newCard[k]) !== NEW_SHA256[k]) fail(ID + "." + k + " is not the pinned new text");
  }
  if (!Array.isArray(oldCard.sources) || sha256(oldCard.sources) !== OLD_SOURCES_SHA256) fail(ID + ".sources on " + base + " is not the batch-5 list");
  if (!Array.isArray(newCard.sources) || sha256(newCard.sources) !== NEW_SOURCES_SHA256) fail(ID + ".sources is not the pinned five-entry list");
  if (!same(newCard.sources.slice(0, 3), oldCard.sources)) fail("the first three annexa-4 sources changed");
}

const prev = load(base);
if (newStringsPresent(prev)) {
  console.log("ci-accept-annexa4-dates: skipped — " + base + " already contains the new annexa-4 dates; " + guardName + " status stands");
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
assertPinned();

console.log("ci-accept-annexa4-dates: OK — sole " + guardName + " mismatch is the annexa-4 date wording and two new sources, sha256 pinned, vs " + base);
