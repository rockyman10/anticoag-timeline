#!/usr/bin/env node
/* scripts/ci-accept-existing-fixes.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *   - every mismatch is noah-afnet-6.caveats (digit change), or, for the render
 *     guard, only "noah-afnet-6 data" and "noah-afnet-6 text".
 *   - the two trials.js, two trial-details.js and two learn-visuals.js copies
 *     are byte-identical, and trial-details.js is byte-identical to the base
 *   - on the base, noah-afnet-6.caveats and learn-visuals.js are the old
 *     content; on the head they are the pinned new content (sha256)
 *   - every other card and every other noah-afnet-6 field is unchanged
 * Once the base already holds the new caveats, acceptance is skipped: this
 * script runs the guard and returns the guard's own status.
 * Usage: node scripts/ci-accept-existing-fixes.js <check-trial-digits|diff-card-render> [--base origin/main]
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
const LV = "js/learn-visuals.js";
const CAP_TRIALS = "capacitor/www/js/data/trials.js";
const CAP_DETAILS = "capacitor/www/js/data/trial-details.js";
const CAP_LV = "capacitor/www/js/learn-visuals.js";
const ID = "noah-afnet-6";
const OLD_CAVEATS = "9af2e611c3a4b45b504710d68b4d83de699d2f75f9a9efffa40b39f761412439";
const NEW_CAVEATS = "6dad422cf8edd6609d80cd5f4a5370cf49c2b38f23e11cc0788029879c9cfd94";
const OLD_LV = "c4f005b87961149368549fb91233069a2c6ec6b1c5c727dbd1eb6c61b38f0f48";
const NEW_LV = "fbff5380c6623a262385edfebb2f8bf8a0240692e43b470f922cd5604c14c062";

const GUARDS = { "check-trial-digits": "check-trial-digits.js", "diff-card-render": "diff-card-render.js" };

function fail(msg) { console.error("ci-accept-existing-fixes: FAILED — " + msg); process.exit(1); }

const args = process.argv.slice(2);
let base = "origin/main";
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--base") { base = args[++i]; if (!base) fail("missing --base value"); continue; }
  positional.push(args[i]);
}
if (positional.length !== 1 || !GUARDS[positional[0]]) fail("usage: node scripts/ci-accept-existing-fixes.js <check-trial-digits|diff-card-render> [--base origin/main]");
const guardName = positional[0];
const guardScript = GUARDS[guardName];
const guardPath = path.join(root, "scripts", guardScript);

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try { return execFileSync("git", ["show", rev + ":" + rel], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); }
  catch (e) { return null; }
}
function evalWin(src, filename) { const win = {}; vm.runInNewContext(src, { window: win }, { filename }); return win; }
function canon(v) {
  if (Array.isArray(v)) return v.map(canon);
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v).sort()) o[k] = canon(v[k]); return o; }
  return v;
}
function same(a, b) { return JSON.stringify(canon(a)) === JSON.stringify(canon(b)); }
function sha256(v) { return crypto.createHash("sha256").update(JSON.stringify(canon(v)), "utf8").digest("hex"); }
function sha256text(s) { return crypto.createHash("sha256").update(s, "utf8").digest("hex"); }
function load(rev) {
  const tSrc = readRev(rev, TRIALS);
  if (tSrc == null) fail("cannot read " + (rev || "working tree") + ":" + TRIALS);
  let win;
  try { win = evalWin(tSrc, (rev || "working") + ":" + TRIALS); }
  catch (e) { fail("could not read cards on " + (rev || "working tree") + ": " + e.message); }
  if (!Array.isArray(win.ANTICOAG_TRIALS)) fail("ANTICOAG_TRIALS missing on " + (rev || "working tree"));
  if (!Array.isArray(win.ANTICOAG_TRIAL_DETAIL_IDS)) fail("ANTICOAG_TRIAL_DETAIL_IDS missing on " + (rev || "working tree"));
  return { trials: win.ANTICOAG_TRIALS, ids: win.ANTICOAG_TRIAL_DETAIL_IDS };
}
function card(loaded, label) {
  const t = loaded.trials.find((x) => x.id === ID);
  if (!t) fail(ID + " is not on " + label);
  return t;
}
function runGuard(inherit) {
  return spawnSync(process.execPath, [guardPath, "--base", base], { cwd: root, encoding: "utf8", stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"], maxBuffer: 8 * 1024 * 1024 });
}
function guardStatus(result) {
  if (result.error) fail("could not run " + guardScript + ": " + result.error.message);
  if (result.signal) fail(guardScript + " killed by signal " + result.signal);
  if (typeof result.status !== "number") fail(guardScript + " did not exit");
  return result.status;
}
function bytesEqual(a, b) {
  let left, right;
  try { left = fs.readFileSync(path.join(root, a)); right = fs.readFileSync(path.join(root, b)); }
  catch (e) { fail(e.message); }
  if (!left.equals(right)) fail(b + " is not byte-identical to " + a);
}
function splitGuardOutput(stdout) {
  const lines = String(stdout || "").split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const summary = [], body = [];
  for (const line of lines) { if (line.startsWith(guardName + ":")) summary.push(line); else body.push(line); }
  if (summary.length !== 1) fail(guardScript + " did not print exactly one mismatch summary");
  return { summary: summary[0], body };
}
function assertSummary(summary, kind) {
  const vs = " vs " + base;
  if (!summary.startsWith(guardName + ": FAILED — ") || !summary.endsWith(vs)) fail(guardScript + " summary is not a mismatch against " + base);
  const mid = summary.slice((guardName + ": FAILED — ").length, summary.length - vs.length);
  const pattern = kind === "digits" ? /^(\d+) mismatch\(es\) across (\d+) field\(s\)$/ : /^(\d+) difference\(s\) across (\d+) card\(s\)$/;
  const m = mid.match(pattern);
  if (!m) fail(guardScript + " summary is not the mismatch line");
  return Number(m[1]);
}
function assertDigitMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "digits");
  if (count !== body.length) fail("check-trial-digits summary count does not match the mismatch lines");
  if (body.length !== 1) fail("expected exactly one digit mismatch, got " + body.length);
  const line = body[0];
  const split = line.indexOf(": ");
  const space = line.indexOf(" ");
  if (split < 0 || space < 0 || space > split) fail("unparsed digit mismatch: " + line);
  const id = line.slice(0, space);
  const field = line.slice(space + 1, split);
  const msg = line.slice(split + 2);
  if (id !== ID || field !== ID + ".caveats") fail("digit mismatch is outside " + ID + ".caveats: " + line);
  if (!msg.startsWith("digits ")) fail("digit mismatch is not a digit change: " + line);
}
function assertRenderMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "render");
  if (count !== body.length) fail("diff-card-render summary count does not match the difference lines");
  const expected = new Set([ID + " data: combined card JSON differs", ID + " text: rendered card text differs"]);
  for (const line of body) if (!expected.has(line)) fail("render diff is outside " + ID + ": " + line);
  if (body.length !== expected.size) fail("render diff count " + body.length + ", expected " + expected.size);
}
function assertPinned() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  bytesEqual(LV, CAP_LV);
  const headDetails = readRev(null, DETAILS);
  const baseDetails = readRev(base, DETAILS);
  if (baseDetails == null) fail("cannot read " + base + ":" + DETAILS);
  if (headDetails !== baseDetails) fail(DETAILS + " differs from " + base);
  const baseLV = readRev(base, LV);
  const headLV = readRev(null, LV);
  if (baseLV == null) fail("cannot read " + base + ":" + LV);
  if (sha256text(baseLV) !== OLD_LV) fail(LV + " on " + base + " is not the expected old content");
  if (sha256text(headLV) !== NEW_LV) fail(LV + " is not the pinned new content");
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
      if (t.id === ID && k === "caveats") continue;
      if (!same(t[k], old[k])) fail("existing field differs: " + t.id + "." + k);
    }
    if (t.reviewedBy) fail("reviewedBy is set on " + t.id);
  }
  for (const t of prev.trials) if (!headIds.has(t.id)) fail(t.id + " removed");
  if (sha256(card(prev, base).caveats) !== OLD_CAVEATS) fail(ID + ".caveats on " + base + " is not the expected old text");
  if (sha256(card(head, "the working tree").caveats) !== NEW_CAVEATS) fail(ID + ".caveats is not the pinned new text");
}

const prev = load(base);
const prevCard = prev.trials.find((x) => x.id === ID);
if (prevCard && sha256(prevCard.caveats) === NEW_CAVEATS) {
  console.log("ci-accept-existing-fixes: skipped — " + base + " already contains the new noah-afnet-6 caveats; " + guardName + " status stands");
  process.exit(guardStatus(runGuard(true)));
}

const result = runGuard(false);
if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
const status = guardStatus(result);
if (result.stderr && result.stderr.length) fail(guardScript + " wrote to stderr; a crash or read error is not a mismatch exit");
if (status === 0) process.exit(0);
if (status !== 1) fail(guardScript + " exited " + status + "; only the mismatch exit (1) can be accepted");

if (guardName === "check-trial-digits") assertDigitMismatches(result.stdout);
else assertRenderMismatches(result.stdout);
assertPinned();

console.log("ci-accept-existing-fixes: OK — sole " + guardName + " mismatch is the noah-afnet-6 caveats, learn-visuals footnote pinned, sha256 pinned, vs " + base);
