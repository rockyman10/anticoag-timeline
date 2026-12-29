#!/usr/bin/env node
/* scripts/ci-accept-existing-fixes-1.js
 * Existing-card corrections from deeper-detail batches 7-9 (13 pinned field changes
 * on 8 cards in js/data/trials.js; no Deeper detail record changes).
 *
 * Run check-trial-digits or diff-card-render. Exit 0 when the guard exits 0.
 * Exit 0 on the guard's mismatch exit only when all of these hold:
 *   - the guard exited 1 (its mismatch code), with no signal and empty stderr.
 *     A crash, a console.error path, or any other status is not accepted.
 *   - the guard's mismatch lines are exactly the pinned lines for these fixes
 *     (11 digit lines; 16 render lines on the 8 cards), nothing more, nothing less
 *   - the two trials.js copies and the two trial-details.js copies are byte-identical
 *   - trial-details.js is byte-identical to the base (no detail record touched)
 *   - ANTICOAG_TRIAL_DETAIL_IDS and the card list are unchanged
 *   - on the base, every pinned field holds its exact old value; on the head, every
 *     pinned field holds its exact new value; every other field of every card is
 *     identical to the base; reviewedBy is empty on every card
 * Stacking: this change sits on the Batch 9 branch (ee3288b3, PR #89), which sits on
 * Batch 8 (7dee645d, PR #88). The default base is origin/main.
 *   - Before #88 and #89 merge, origin/main (b4a9e273) lacks the Batch 8 and 9 detail
 *     records, so trial-details.js differs from the base and this script fails
 *     closed. That is expected; run it with --base ee3288b378322530ec0251392dc484f0bf245900
 *     (or the Batch 9 branch) until then.
 *   - Once #88 and #89 merge unchanged, origin/main holds the Batch 9 content and the
 *     old field values, and this script accepts exactly the pinned changes.
 *   - Once the base already holds all 13 new values, acceptance is skipped: this
 *     script runs the guard and returns the guard's own status, so Verify on main
 *     after the merge, and any later pull request, keeps the guard.
 *   - If the base holds only some of the new values, it fails closed.
 * Usage: node scripts/ci-accept-existing-fixes-1.js <check-trial-digits|diff-card-render> [--base origin/main]
 * It never edits files. Do not chain it with a shell or-operator.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync, spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const TRIALS = "js/data/trials.js";
const DETAILS = "js/data/trial-details.js";
const CAP_TRIALS = "capacitor/www/js/data/trials.js";
const CAP_DETAILS = "capacitor/www/js/data/trial-details.js";
const NAME = "ci-accept-existing-fixes-1";

/* The pinned changes. old === undefined means the field is absent on the base. */
const FIXES = [
  { id: "oceanic-stroke", field: "pmid", old: undefined, new: "41985132" },
  { id: "oceanic-stroke", field: "safety",
    old: "ISTH major bleeding 1.9% vs 1.7%. No significant overall increase. The U.S. label reports ISTH major bleeding within 90 days of starting of 4.5 vs 3.1 per 100 person-years (HR 1.46, 95% CI 0.99–2.16), and 2.6 vs 1.7 per 100 person-years in patients older than 75 and 2.9 vs 1.0 per 100 person-years in high-risk TIA (no confidence intervals given for these subgroups). It reports more GI bleeding (2.7 vs 2.1 per 100 patient-years; HR 1.3, 95% CI 1.0–1.6).",
    new: "In the trial publication, ISTH major bleeding was 1.9% vs 1.7%. No significant overall increase. The U.S. label reports ISTH major bleeding within 90 days of starting of 4.5 vs 3.1 per 100 person-years (HR 1.46, 95% CI 0.99–2.16), and 2.6 vs 1.7 per 100 person-years in patients older than 75 and 2.9 vs 1.0 per 100 person-years in high-risk TIA (no confidence intervals given for these subgroups). It reports more GI bleeding (2.7 vs 2.1 per 100 patient-years; HR 1.3, 95% CI 1.0–1.6)." },
  { id: "respect-esus", field: "population",
    old: "5,390 patients with embolic stroke of undetermined source, randomly assigned at 564 sites (dabigatran 2,695; aspirin 2,695). Median follow-up 19 months. The abstract does not print age or the share of women.",
    new: "5,390 patients with embolic stroke of undetermined source, randomly assigned at 564 sites (dabigatran 2,695; aspirin 2,695). Mean age 64.2 years; 36.9% women. Median follow-up 19 months." },
  { id: "respect-esus", field: "intervention",
    old: "Dabigatran 150 mg or 110 mg twice daily. The abstract does not print which patients received 110 mg.",
    new: "Dabigatran 150 mg twice daily, or 110 mg twice daily for patients aged ≥75 years or with estimated CrCl 30–50 mL/min." },
  { id: "respect-esus", field: "designNotes",
    old: "Randomized, multicenter, double-blind. Primary outcome was recurrent stroke. Primary safety outcome was major bleeding. ClinicalTrials.gov NCT02239120. The abstract prints both dabigatran doses and does not give the rule that assigned 110 mg versus 150 mg.",
    new: "Randomized, multicenter, double-blind. Primary outcome was recurrent stroke. Primary safety outcome was major bleeding. ClinicalTrials.gov NCT02239120. Dabigatran was given at 150 mg twice daily (2,084 assigned) or 110 mg twice daily for age ≥75 years or CrCl 30–50 mL/min (611 assigned)." },
  { id: "caravaggio", field: "designNotes",
    old: "Randomized trial of apixaban vs dalteparin in cancer-associated VTE (N≈1,155).",
    new: "Multinational, randomized, open-label, noninferiority trial of apixaban vs dalteparin in cancer-associated VTE, with blinded central outcome adjudication; 1170 randomized, 1155 in the modified intention-to-treat analysis." },
  { id: "caravaggio", field: "population",
    old: "1,155 patients with cancer-associated VTE.",
    new: "1,155 patients with cancer-associated VTE in the modified intention-to-treat analysis (1,170 randomized)." },
  { id: "optimas", field: "population",
    old: "Adults with atrial fibrillation and acute ischaemic stroke whose physician was uncertain about DOAC timing. 3,648 were randomized at 100 United Kingdom hospitals. 3,621 were in the modified intention-to-treat analysis (early 1,814, delayed 1,807; 1,981 men and 1,640 women).",
    new: "Adults with atrial fibrillation and acute ischaemic stroke whose physician was uncertain about DOAC timing. 3,648 were randomized; participants were enrolled at 96 of 100 activated United Kingdom hospitals. 3,621 were in the modified intention-to-treat analysis (early 1,814, delayed 1,807; 1,981 men and 1,640 women)." },
  { id: "envisage-tavi-af", field: "intervention",
    old: "Edoxaban. The trial registry (NCT02943785) describes 60 mg and 30 mg once daily, dosed according to the local label. The New England Journal of Medicine abstract does not print the milligram dose.",
    new: "Trial dosing: edoxaban 60 mg once daily, adjusted to 30 mg once daily for creatinine clearance 15 to 50 ml per minute, body weight 60 kg or less, or certain P-glycoprotein inhibitors (the weight and P-glycoprotein criteria were not used as indications in U.S. patients)." },
  { id: "peitho", field: "intervention",
    old: "Tenecteplase as a single intravenous bolus, plus heparin. The abstract and the cited registry record do not print a milligram dose.",
    new: "Trial dosing: tenecteplase as a single weight-based intravenous bolus (30 mg to 50 mg depending on body weight), plus unfractionated heparin." },
  { id: "prestige-af", field: "cite",
    old: "Veltkamp R, et al. Lancet. 2025.",
    new: "Veltkamp R, et al. Lancet. 2025;405:927-936." },
  { id: "annexa-i", field: "cite",
    old: "Connolly SJ, et al. N Engl J Med. 2024.",
    new: "Connolly SJ, et al. N Engl J Med. 2024;390(19):1745-1755." },
  { id: "annexa-i", field: "safety",
    old: "FDA advisory committee discussion (Day 30) reported thrombosis 14.6% vs 6.9% usual care. Thrombosis-related deaths 2.5% vs 0.9%. Published New England Journal of Medicine thrombotic events ~10.3% vs 5.6% (Connolly 2024). Figures differ from FDA advisory committee Day-30 rates used for U.S. withdrawal teaching. Site cites FDA advisory committee for that teaching. Both sources are part of the record. Excess TE without a clear early functional/mortality win was central to U.S. Andexxa withdrawal (Dec 22, 2025).",
    new: "FDA advisory committee discussion (Day 30) reported thrombosis 14.6% vs 6.9% usual care. Thrombosis-related deaths 2.5% vs 0.9%. Published New England Journal of Medicine thrombotic events 10.3% vs 5.6% (Connolly 2024). Figures differ from FDA advisory committee Day-30 rates used for U.S. withdrawal teaching. Site cites FDA advisory committee for that teaching. Both sources are part of the record. Excess TE without a clear early functional/mortality win was central to U.S. Andexxa withdrawal (Dec 22, 2025)." }
];

/* Exact guard output lines, captured against the Batch 9 base ee3288b3. */
const DIGIT_LINES = [
  "caravaggio caravaggio.population: digits 1155 -> 11551170",
  "caravaggio caravaggio.designNotes: digits 1155 -> 11701155",
  "respect-esus respect-esus.population: digits 53905642695269519 -> 53905642695269564236919",
  "respect-esus respect-esus.intervention: digits 150110110 -> 150110753050",
  "respect-esus respect-esus.designNotes: digits 02239120110150 -> 022391201502084110753050611",
  "envisage-tavi-af envisage-tavi-af.intervention: digits 029437856030 -> 6030155060",
  "optimas optimas.population: digits 364810036211814180719811640 -> 36489610036211814180719811640",
  "prestige-af prestige-af.cite: digits 2025 -> 2025405927936",
  "annexa-i annexa-i.cite: digits 2024 -> 20243901917451755",
  "peitho peitho.intervention: digits  -> 3050",
  "oceanic-stroke oceanic-stroke.pmid: field missing on "
];
const RENDER_IDS = ["caravaggio", "respect-esus", "envisage-tavi-af", "optimas", "prestige-af", "annexa-i", "peitho", "oceanic-stroke"];

const GUARDS = { "check-trial-digits": "check-trial-digits.js", "diff-card-render": "diff-card-render.js" };

function fail(msg) { console.error(NAME + ": FAILED — " + msg); process.exit(1); }

const args = process.argv.slice(2);
let base = "origin/main";
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--base") { base = args[++i]; if (!base) fail("missing --base value"); continue; }
  positional.push(args[i]);
}
if (positional.length !== 1 || !GUARDS[positional[0]]) fail("usage: node scripts/" + NAME + ".js <check-trial-digits|diff-card-render> [--base origin/main]");
const guardName = positional[0];
const guardScript = GUARDS[guardName];
const guardPath = path.join(root, "scripts", guardScript);

function readRev(rev, rel) {
  if (!rev) return fs.readFileSync(path.join(root, rel), "utf8");
  try {
    return execFileSync("git", ["show", rev + ":" + rel], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
  } catch (e) { return null; }
}
function evalWin(src, filename) { const win = {}; vm.runInNewContext(src, { window: win }, { filename }); return win; }
function canon(v) {
  if (Array.isArray(v)) return v.map(canon);
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v).sort()) o[k] = canon(v[k]); return o; }
  return v;
}
function same(a, b) { return JSON.stringify(canon(a)) === JSON.stringify(canon(b)); }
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
function cardOf(loaded, id, label) {
  const t = loaded.trials.find((x) => x && x.id === id);
  if (!t) fail(id + " is not on " + label);
  return t;
}
function has(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }
function runGuard(inherit) {
  return spawnSync(process.execPath, [guardPath, "--base", base], { cwd: root, encoding: "utf8", stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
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
function assertExactLines(body, expected, label) {
  const want = expected.slice().sort();
  const got = body.slice().sort();
  if (new Set(got).size !== got.length) fail(label + " output repeats a line");
  for (const line of got) if (!want.includes(line)) fail(label + " line is not one of the pinned existing-card fixes: " + line);
  for (const line of want) if (!got.includes(line)) fail(label + " is missing a pinned line: " + line);
  if (got.length !== want.length) fail(label + " line count " + got.length + ", expected " + want.length);
}
function assertDigitMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "digits");
  if (count !== body.length) fail("check-trial-digits summary count does not match the mismatch lines");
  const expected = DIGIT_LINES.map((l) => (l.endsWith("field missing on ") ? l + base : l));
  assertExactLines(body, expected, "check-trial-digits");
}
function assertRenderMismatches(stdout) {
  const { summary, body } = splitGuardOutput(stdout);
  const count = assertSummary(summary, "render");
  if (count !== body.length) fail("diff-card-render summary count does not match the difference lines");
  const expected = [];
  for (const id of RENDER_IDS) { expected.push(id + " data: combined card JSON differs"); expected.push(id + " text: rendered card text differs"); }
  assertExactLines(body, expected, "diff-card-render");
}
function assertPinned() {
  bytesEqual(TRIALS, CAP_TRIALS);
  bytesEqual(DETAILS, CAP_DETAILS);
  const headDetails = readRev(null, DETAILS);
  const baseDetails = readRev(base, DETAILS);
  if (baseDetails == null) fail("cannot read " + base + ":" + DETAILS);
  if (headDetails !== baseDetails) fail(DETAILS + " differs from " + base + " (detail records must not change; if " + base + " predates Batch 8/9, compare against the Batch 9 base instead)");
  const head = load(null);
  const prev = load(base);
  if (!same(head.ids, prev.ids)) fail("ANTICOAG_TRIAL_DETAIL_IDS differs from " + base);
  if (head.trials.length !== prev.trials.length) fail("card count " + prev.trials.length + " -> " + head.trials.length);
  if (!same(head.trials.map((t) => t.id), prev.trials.map((t) => t.id))) fail("card ids or card order differ from " + base);
  const pinned = new Map();
  for (const f of FIXES) pinned.set(f.id + "." + f.field, f);
  const prevById = new Map(prev.trials.map((t) => [t.id, t]));
  for (const t of head.trials) {
    const old = prevById.get(t.id);
    if (!old) fail(t.id + " is not on " + base);
    const keys = new Set([...Object.keys(t), ...Object.keys(old)]);
    for (const k of keys) {
      const f = pinned.get(t.id + "." + k);
      if (f) {
        if (f.old === undefined) { if (has(old, k)) fail(t.id + "." + k + " on " + base + " is not absent as expected"); }
        else if (old[k] !== f.old) fail(t.id + "." + k + " on " + base + " is not the pinned old value");
        if (t[k] !== f.new) fail(t.id + "." + k + " is not the pinned new value");
        continue;
      }
      if (has(t, k) !== has(old, k) || !same(t[k], old[k])) fail("unpinned field differs: " + t.id + "." + k);
    }
    if (t.reviewedBy) fail("reviewedBy is set on " + t.id);
  }
}

const prev = load(base);
let newCount = 0;
for (const f of FIXES) {
  const t = prev.trials.find((x) => x && x.id === f.id);
  if (t && t[f.field] === f.new) newCount++;
}
if (newCount === FIXES.length) {
  console.log(NAME + ": skipped — " + base + " already contains all " + FIXES.length + " existing-card fixes; " + guardName + " status stands");
  process.exit(guardStatus(runGuard(true)));
}
if (newCount !== 0) fail(base + " holds " + newCount + " of " + FIXES.length + " new values; a partial base is not accepted");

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

console.log(NAME + ": OK — sole " + guardName + " mismatch is the " + FIXES.length + " pinned existing-card field fixes on 8 cards, detail records unchanged, vs " + base);
