#!/usr/bin/env node
/* scripts/ci-accept-halo-sce.js
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1, with no signal and empty stderr (a crash,
 *     a console.error path, or any other status is not accepted)
 *   - stdout is exactly one halo-sce "not on base" line plus the guard's
 *     one-mismatch summary
 *   - the halo-sce object source in both trials.js copies is byte-identical
 *     to the patch, pinned by sha256
 *   - that card sits immediately after asap-too and before amulet-ide
 * Once the base already contains halo-sce, acceptance is skipped: this
 * script runs the guard and returns the guard's own status. Verify on main
 * after the merge, and any later pull request, keeps the guard.
 * Usage: node scripts/ci-accept-halo-sce.js <check-trial-digits|diff-card-render> [--base origin/main]
 * It never edits files. Do not chain it with `||`.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { execFileSync, spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const TRIALS = "js/data/trials.js";
const CAP_TRIALS = "capacitor/www/js/data/trials.js";
/* sha256 of the halo-sce object literal, from the "  {" line through the
 * trailing "  },\n", as inserted by halo.patch (sha1 3e2e82bd). */
const CARD_SHA256 = "da8683f5c1f1994f7520029e99ef97fe5be7a706bb5a31b39fa4dc4c21ee4c56";

const GUARDS = {
  "check-trial-digits": {
    script: "check-trial-digits.js",
    first: base => `halo-sce (card): card is not on ${base}`,
    summary: /^check-trial-digits: FAILED — 1 mismatch\(es\) across \d+ field\(s\) vs /
  },
  "diff-card-render": {
    script: "diff-card-render.js",
    first: base => `halo-sce (card): missing on ${base}`,
    summary: /^diff-card-render: FAILED — 1 difference\(s\) across \d+ card\(s\) vs /
  }
};

function fail(msg) {
  console.error("ci-accept-halo-sce: FAILED — " + msg);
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
  fail("usage: node scripts/ci-accept-halo-sce.js <check-trial-digits|diff-card-render> [--base origin/main]");
}
const guardName = positional[0];
const guard = GUARDS[guardName];
const guardPath = path.join(root, "scripts", guard.script);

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
function loadTrials(src, filename) {
  const win = {};
  vm.runInNewContext(src, { window: win }, { filename });
  if (!Array.isArray(win.ANTICOAG_TRIALS)) throw new Error(filename + ": ANTICOAG_TRIALS missing");
  return win.ANTICOAG_TRIALS;
}
function cardSource(src) {
  const marker = '"id": "halo-sce"';
  const at = src.indexOf(marker);
  if (at < 0 || src.indexOf(marker, at + marker.length) !== -1) return null;
  const open = src.lastIndexOf("\n  {\n", at);
  if (open < 0) return null;
  const start = open + 1;
  let i = start;
  while (i < src.length && src[i] !== "{") i++;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) {
        let end = i + 1;
        if (src[end] === ",") end++;
        if (src[end] === "\n") end++;
        return src.slice(start, end);
      }
    }
  }
  return null;
}
function runGuard(inherit) {
  return spawnSync(process.execPath, [guardPath, "--base", base], {
    cwd: root,
    encoding: "utf8",
    stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"]
  });
}
function guardStatus(result) {
  if (result.error) fail("could not run " + guard.script + ": " + result.error.message);
  if (result.signal) fail(guard.script + " killed by signal " + result.signal);
  if (typeof result.status !== "number") fail(guard.script + " did not exit");
  return result.status;
}

const baseSrc = readRev(base, TRIALS);
if (baseSrc == null) fail("cannot read " + base + ":" + TRIALS);
let baseTrials;
try {
  baseTrials = loadTrials(baseSrc, base + ":" + TRIALS);
} catch (e) {
  fail("could not read cards on " + base + ": " + e.message);
}

if (baseTrials.some(t => t.id === "halo-sce")) {
  console.log("ci-accept-halo-sce: skipped — " + base + " already contains halo-sce; " + guardName + " status stands");
  process.exit(guardStatus(runGuard(true)));
}

const result = runGuard(false);
if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
const status = guardStatus(result);
if (status === 0) process.exit(0);
if (status !== 1) fail(guard.script + " exited " + status + "; only the mismatch exit (1) can be accepted");
if (result.stderr && result.stderr.length) {
  fail(guard.script + " wrote to stderr; a crash or read error is not a mismatch exit");
}

const lines = result.stdout.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const expectedFirst = guard.first(base);
if (lines.length !== 2 || lines[0] !== expectedFirst || !guard.summary.test(lines[1]) || !lines[1].endsWith(base)) {
  fail(guard.script + " did not report exactly one halo-sce mismatch vs " + base);
}

let rootSrc;
let capSrc;
try {
  rootSrc = fs.readFileSync(path.join(root, TRIALS), "utf8");
  capSrc = fs.readFileSync(path.join(root, CAP_TRIALS), "utf8");
} catch (e) {
  fail(e.message);
}
if (rootSrc !== capSrc) fail(TRIALS + " and " + CAP_TRIALS + " are not byte-identical");
const slice = cardSource(rootSrc);
if (slice == null) fail("halo-sce card source is missing or repeated");
const hash = crypto.createHash("sha256").update(slice).digest("hex");
if (hash !== CARD_SHA256) fail("halo-sce card bytes are not the pinned patch (sha256 " + hash + ")");

let trials;
try {
  trials = loadTrials(rootSrc, TRIALS);
} catch (e) {
  fail("could not read the working cards: " + e.message);
}
const idx = trials.findIndex(t => t.id === "halo-sce");
if (idx < 1 || trials[idx - 1].id !== "asap-too" || !trials[idx + 1] || trials[idx + 1].id !== "amulet-ide") {
  fail("halo-sce is not between asap-too and amulet-ide");
}
if (Object.prototype.hasOwnProperty.call(trials[idx], "reviewedBy") && trials[idx].reviewedBy) {
  fail("reviewedBy is set on halo-sce");
}

console.log("ci-accept-halo-sce: OK — sole " + guardName + " mismatch is halo-sce, card sha256 " + CARD_SHA256 + " vs " + base);
