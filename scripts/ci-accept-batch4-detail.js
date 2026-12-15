#!/usr/bin/env node
/* scripts/ci-accept-batch4-detail.js
 * Exit 0 only when --guard exited with its mismatch code because the working
 * tree differs from --base by exactly batch4.patch
 * (sha1 52e8e732f9c208c6ff3fcee2097f8e82b853ed0a): sources and Deeper detail
 * for bridge, pause, periop2, timing, axadia-afnet-8, canvas and alone-af.
 * Every mismatch must belong to those seven cards, and each new record must
 * match the sha256 pinned from that patch. A wording edit inside a new record
 * fails. It never edits files.
 *
 * Verify calls this only after the guard exits 2, and only when the base does
 * not already contain these records. Once they are on the base, the wrapper
 * does not call this script.
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync, spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
function flag(name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : "";
}
const base = flag("--base") || "origin/main";
const guard = flag("--guard");
const PATCH_SHA1 = "52e8e732f9c208c6ff3fcee2097f8e82b853ed0a";
const NEW_IDS = ["bridge", "pause", "periop2", "timing", "axadia-afnet-8", "canvas", "alone-af"];
const RECORD_SHA256 = {
  bridge: "ef07aea23fca51cb7047aa66733dd93e21f73a707fb3c1c726078560f1ef21b3",
  pause: "1456c559e22b57a76eff94b1c11b055091ec621048db321ac72b8c8fa8c8c774",
  periop2: "2eeaf8e770798df31796f3115a51c7af8aee821cff40a13b7f2771ddf42fd013",
  timing: "88a6999a7255fddb0108fbac678950842e43652c1c814b49193e2d85f63e7f35",
  "axadia-afnet-8": "87a411a07faa7798c4b82a4a237761422da0f7e54ded549ee72ab6b732b768bb",
  canvas: "7458829f0915fc5f00668fd2f291ac1cf0be97d826ea0b9fd8d4d1e56c54f79a",
  "alone-af": "26629b2d2dc980bd5693b8af0d23f2095a2b0c10b1ff302503485b57d370578c"
};
const SOURCES_SHA256 = {
  bridge: "60703ca5a30bb3df47251dfd7549d05d1f859b3ff9d51a643dfe049a0af61de0",
  pause: "abfbc39173e2017100e75f0c48cbd252df8021fda315f5eb044ccc9e86c0e366",
  periop2: "df22b5f01b90ca2c6c312995b3951a63aabc2eafec1efd873f815adc2eb95f24",
  timing: "c22582264bd3c02586a4ccb616b5a88889bb52aff7fe6bbf8d15befba2a74db9",
  "axadia-afnet-8": "838fb7f2ea7bfc5a40d081aeb578d504c5b3f9761f73789cc4ff8946765de113",
  canvas: "1e7e224c56cd4d5ed3fd99b7e881ebb2ed56c31470d15ec041d236244d4017ff",
  "alone-af": "f671c246ed2a5634af73aea35863039812fc7dc25a021ec41a22a286fa57cb5f"
};

function fail(msg) {
  console.error("ci-accept-batch4-detail: FAILED — " + msg);
  process.exit(1);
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
  const tSrc = readRev(rev, "js/data/trials.js");
  const dSrc = readRev(rev, "js/data/trial-details.js");
  if (tSrc == null || dSrc == null) fail(`cannot read trials or trial-details on ${rev || "working tree"}`);
  const trialsWin = evalWin(tSrc, (rev || "working") + ":js/data/trials.js");
  const detailsWin = evalWin(dSrc, (rev || "working") + ":js/data/trial-details.js");
  if (!Array.isArray(trialsWin.ANTICOAG_TRIALS)) fail("ANTICOAG_TRIALS missing");
  if (!detailsWin.ANTICOAG_TRIAL_DETAILS) fail("ANTICOAG_TRIAL_DETAILS missing");
  return {
    trials: trialsWin.ANTICOAG_TRIALS,
    ids: trialsWin.ANTICOAG_TRIAL_DETAIL_IDS,
    details: detailsWin.ANTICOAG_TRIAL_DETAILS
  };
}
function bytesEqual(a, b) {
  const left = path.join(root, a);
  const right = path.join(root, b);
  if (!fs.existsSync(left) || !fs.existsSync(right)) fail(`missing ${a} or ${b}`);
  if (!fs.readFileSync(left).equals(fs.readFileSync(right))) fail(`${b} is not byte-identical to ${a}`);
}
function guardLines(name) {
  const r = spawnSync(process.execPath, [path.join(root, "scripts", name + ".js"), "--base", base], {
    cwd: root,
    encoding: "utf8"
  });
  if (r.error) fail(name + " could not be started: " + r.error.message);
  if (r.status !== 2) fail(name + " exited " + r.status + ", not mismatch code 2");
  const lines = String(r.stdout || "").split("\n").filter((line) => line.length > 0);
  const summary = lines.filter((line) => line.startsWith(name + ":"));
  const body = lines.filter((line) => !line.startsWith(name + ":"));
  if (summary.length !== 1 || body.length === 0) fail(name + " did not print a mismatch summary");
  return body;
}
function assertDigitMismatches(lines) {
  const seen = new Set();
  for (const line of lines) {
    const split = line.indexOf(": ");
    const space = line.indexOf(" ");
    if (split < 0 || space < 0 || space > split) fail("unparsed digit mismatch: " + line);
    const id = line.slice(0, space);
    const msg = line.slice(split + 2);
    if (!NEW_IDS.includes(id)) fail("digit mismatch is outside the seven batch-4 cards: " + line);
    if (msg !== "field missing on " + base) fail("digit mismatch is not a new field: " + line);
    seen.add(id);
  }
  for (const id of NEW_IDS) if (!seen.has(id)) fail("no new fields on " + id);
}
function assertRenderMismatches(lines) {
  const expected = new Set();
  for (const id of NEW_IDS) {
    expected.add(id + " data: combined card JSON differs");
    expected.add(id + " text: rendered card text differs");
  }
  if (lines.length !== expected.size) fail("render diff count " + lines.length + ", expected " + expected.size);
  for (const line of lines) {
    if (!expected.has(line)) fail("render diff is outside the pinned batch-4 cards: " + line);
  }
}

if (guard !== "check-trial-digits" && guard !== "diff-card-render") fail("missing or unknown --guard");
if (!base) fail("missing --base");

bytesEqual("js/data/trials.js", "capacitor/www/js/data/trials.js");
bytesEqual("js/data/trial-details.js", "capacitor/www/js/data/trial-details.js");

const head = load(null);
const prev = load(base);
if (!Array.isArray(head.ids) || !Array.isArray(prev.ids)) fail("ANTICOAG_TRIAL_DETAIL_IDS missing");
if (!same(head.ids, prev.ids.concat(NEW_IDS))) fail("detail id list is not the base list plus the seven batch-4 ids");

const prevById = new Map(prev.trials.map((t) => [t.id, t]));
if (head.trials.length !== prev.trials.length) fail(`card count ${prev.trials.length} -> ${head.trials.length}`);
for (const t of head.trials) {
  const old = prevById.get(t.id);
  if (!old) fail(t.id + " is not on " + base);
  const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
  for (const k of keys) {
    if (NEW_IDS.includes(t.id) && k === "sources") continue;
    if (!same(t[k], old[k])) fail("existing field differs: " + t.id + "." + k);
  }
  if (!NEW_IDS.includes(t.id) && !same(t.sources, old.sources)) fail("sources differ on " + t.id);
}
for (const id of NEW_IDS) {
  const t = head.trials.find((card) => card.id === id);
  const old = prevById.get(id);
  if (!t || !old) fail(id + " card missing");
  if (Object.prototype.hasOwnProperty.call(old, "sources")) fail(id + ".sources already on " + base);
  if (sha256(t.sources) !== SOURCES_SHA256[id]) fail(id + ".sources is not the batch-4 patch record");
}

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
  if (!rec || !rec.detail || !Array.isArray(rec.sourceNotes)) fail(id + " detail record is missing");
  if (sha256(rec) !== RECORD_SHA256[id]) fail(id + " detail record is not the batch-4 patch record");
}

if (guard === "check-trial-digits") assertDigitMismatches(guardLines(guard));
else assertRenderMismatches(guardLines(guard));

console.log(`ci-accept-batch4-detail: OK — ${guard} mismatch code 2 is only the seven batch-4 cards, and the new records match batch4.patch sha1 ${PATCH_SHA1}`);
