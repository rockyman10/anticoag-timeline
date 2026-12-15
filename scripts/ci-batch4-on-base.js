#!/usr/bin/env node
/* scripts/ci-batch4-on-base.js
 * Exit 0 when --base already has Deeper detail for all seven batch-4 cards.
 * Exit 10 when any of those records is absent. Exit 1 when the base cannot
 * be read. Verify uses 0 to skip the accept path and 10 to allow it.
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
const IDS = ["bridge", "pause", "periop2", "timing", "axadia-afnet-8", "canvas", "alone-af"];

function readRev(rev, rel) {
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

try {
  if (!base) {
    console.error("ci-batch4-on-base: FAILED — missing --base");
    process.exit(1);
  }
  const trialsSrc = readRev(base, "js/data/trials.js");
  const detailsSrc = readRev(base, "js/data/trial-details.js");
  if (trialsSrc == null || detailsSrc == null) {
    console.error(`ci-batch4-on-base: FAILED — cannot read trials or trial-details on ${base}`);
    process.exit(1);
  }
  const trials = evalWin(trialsSrc, base + ":js/data/trials.js");
  const details = evalWin(detailsSrc, base + ":js/data/trial-details.js");
  const idList = Array.isArray(trials.ANTICOAG_TRIAL_DETAIL_IDS) ? trials.ANTICOAG_TRIAL_DETAIL_IDS : [];
  const map = details.ANTICOAG_TRIAL_DETAILS;
  if (!map || typeof map !== "object") {
    console.error(`ci-batch4-on-base: FAILED — ANTICOAG_TRIAL_DETAILS missing on ${base}`);
    process.exit(1);
  }
  const present = IDS.every((id) => {
    const rec = map[id];
    return idList.includes(id) && rec && rec.detail && Array.isArray(rec.sourceNotes) && rec.sourceNotes.length > 0;
  });
  if (present) {
    console.log(`ci-batch4-on-base: present on ${base}`);
    process.exit(0);
  }
  console.log(`ci-batch4-on-base: absent on ${base}`);
  process.exit(10);
} catch (e) {
  console.error("ci-batch4-on-base: FAILED — " + (e && e.message ? e.message : e));
  process.exit(1);
}
