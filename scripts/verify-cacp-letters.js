#!/usr/bin/env node
/* scripts/verify-cacp-letters.js — CACP explanation letters follow the on-screen choice order.
 * Usage: node scripts/verify-cacp-letters.js [repo-root]
 * For every question, every permutation of the four choices is rendered with
 * js/cacp-letters.js. Each letter reference in the rendered explanation must name
 * the choice whose text that letter named in bank order, and the rest of the
 * explanation must be unchanged. Patterns that look like letter references but
 * are not rewritten are errors. Exit 1 if any error.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : path.join(__dirname, ".."));
const errors = [];
function fail(where, msg) { errors.push({ where, msg }); }

const win = {};
vm.runInContext(fs.readFileSync(path.join(root, "js/cacp-letters.js"), "utf8"), vm.createContext({ window: win }), { filename: "js/cacp-letters.js" });
vm.runInContext(fs.readFileSync(path.join(root, "js/data/cacp.js"), "utf8"), vm.createContext({ window: win }), { filename: "js/data/cacp.js" });
const render = win.cacpExplanationForDisplay;
const refSource = win.CACP_LETTER_REF_SOURCE;
if (typeof render !== "function" || typeof refSource !== "string") fail("load", "cacp-letters.js did not export the renderer");

const capLetters = path.join(root, "capacitor/www/js/cacp-letters.js");
const rootLetters = path.join(root, "js/cacp-letters.js");
if (!fs.existsSync(capLetters) || !fs.readFileSync(rootLetters).equals(fs.readFileSync(capLetters))) {
  fail("mirror", "capacitor/www/js/cacp-letters.js is not byte-identical to js/cacp-letters.js");
}

function permutations(xs) {
  if (xs.length <= 1) return [xs.map(x => x)];
  const out = [];
  xs.forEach((x, i) => {
    permutations(xs.slice(0, i).concat(xs.slice(i + 1))).forEach(rest => out.push([x].concat(rest)));
  });
  return out;
}

function refSpans(text) {
  const spans = [];
  const re = new RegExp(refSource, "g");
  let m;
  while ((m = re.exec(text))) {
    spans.push([m.index, m.index + m[0].length, m[0]]);
    if (!m[0].length) re.lastIndex++;
  }
  return spans;
}
function covered(spans, index) {
  return spans.some(s => index >= s[0] && index < s[1]);
}

/* Independent of the renderer regex: Choice/Option/Answer lists, (A), and "A is incorrect". */
function findRefs(text) {
  const found = [];
  const labeled = /\b(Choices|Options|Answers|Choice|Option|Answer)\b/g;
  let m;
  while ((m = labeled.exec(text))) {
    let i = m.index + m[0].length;
    const head = text.slice(i).match(/^\s+([A-D])\b/);
    if (!head) continue;
    const letters = [{ letter: head[1], index: i + head[0].length - 1 }];
    i += head[0].length;
    for (;;) {
      const more = text.slice(i).match(/^(?:\s*,\s*|\s+)(?:and\s+|or\s+)?([A-D])\b/);
      if (!more) break;
      letters.push({ letter: more[1], index: i + more[0].length - 1 });
      i += more[0].length;
    }
    found.push({ start: m.index, end: i, letters, raw: text.slice(m.index, i) });
    labeled.lastIndex = i;
  }
  const paren = /\(([A-D])\)/g;
  while ((m = paren.exec(text))) {
    found.push({ start: m.index, end: m.index + m[0].length, letters: [{ letter: m[1], index: m.index + 1 }], raw: m[0] });
  }
  const bare = /(?:^|[^A-Za-z])([A-D])(?=\s+is\s+(?:incorrect|correct|wrong|right)\b)/g;
  while ((m = bare.exec(text))) {
    const index = m.index + m[0].length - 1;
    found.push({ start: index, end: index + 1, letters: [{ letter: m[1], index }], raw: m[1] });
  }
  found.sort((a, b) => a.start - b.start || a.end - b.end);
  const used = new Set();
  const refs = [];
  found.forEach(ref => {
    if (ref.letters.some(L => used.has(L.index))) return;
    ref.letters.forEach(L => used.add(L.index));
    refs.push(ref);
  });
  return refs;
}

function unmappedPatterns(text) {
  const hits = [];
  const spans = refSpans(text);
  findRefs(text).forEach(ref => {
    ref.letters.forEach(L => {
      if (!covered(spans, L.index)) hits.push(text.slice(Math.max(0, L.index - 24), L.index + 24).replace(/\s+/g, " "));
    });
  });
  const extra = [
    /\b(?:choices|options|answers|choice|option|answer)\s+[A-Ea-e]\b/g,
    /\([A-Ea-e]\)/g,
    /(?:^|[^A-Za-z])[A-Ea-e](?=\s+is\s+(?:incorrect|correct|wrong|right)\b)/g,
    /(?:^|\s)[A-E]\)/g
  ];
  extra.forEach(re => {
    let m;
    while ((m = re.exec(text))) {
      const at = m.index;
      if (spans.some(s => at >= s[0] && at < s[1])) continue;
      hits.push(m[0]);
    }
  });
  return hits;
}

function blank(text, refs) {
  const chars = text.split("");
  refs.forEach(ref => ref.letters.forEach(L => { chars[L.index] = "#"; }));
  return chars.join("");
}

function checkText(where, text, bank, displayed) {
  const original = text == null ? "" : String(text);
  const rendered = render(original, bank, displayed);
  const origRefs = findRefs(original);
  const newRefs = findRefs(rendered);
  const unmapped = unmappedPatterns(original);
  unmapped.forEach(hit => fail(where, "unmapped letter reference: " + JSON.stringify(hit)));
  if (blank(original, origRefs) !== blank(rendered, newRefs)) {
    fail(where, "rendering changed something other than choice-letter references");
    return;
  }
  if (origRefs.length !== newRefs.length) {
    fail(where, "letter-reference count " + origRefs.length + " -> " + newRefs.length);
    return;
  }
  for (let r = 0; r < origRefs.length; r++) {
    const a = origRefs[r];
    const b = newRefs[r];
    if (a.letters.length !== b.letters.length) {
      fail(where, "reference shape changed: " + JSON.stringify(a.raw) + " -> " + JSON.stringify(b.raw));
      continue;
    }
    for (let k = 0; k < a.letters.length; k++) {
      const origLetter = a.letters[k].letter;
      const shownLetter = b.letters[k].letter;
      const origIdx = origLetter.charCodeAt(0) - 65;
      const choice = bank[origIdx];
      if (!choice) { fail(where, "letter " + origLetter + " has no choice"); continue; }
      const shownIdx = displayed.findIndex(c => c.id === choice.id);
      const expected = shownIdx >= 0 ? String.fromCharCode(65 + shownIdx) : "";
      if (shownLetter !== expected) {
        fail(where, origLetter + " -> " + shownLetter + " but " + JSON.stringify(choice.text.slice(0, 48)) + " is shown as " + expected);
      } else if (!displayed[shownLetter.charCodeAt(0) - 65] || displayed[shownLetter.charCodeAt(0) - 65].text !== choice.text) {
        fail(where, "rendered " + shownLetter + " does not point at the original " + origLetter + " text");
      }
    }
  }
}

const questions = (win.ANTICOAG_CACP && win.ANTICOAG_CACP.questions) || [];
if (questions.length !== 219) fail("bank", "expected 219 questions, found " + questions.length);

const clinical = "Patient A is stable. Patient B is not. Protein C falls before prothrombin. Hemophilia A is a factor VIII defect. SELECT-D stopped enrollment. EINSTEIN CHOICE found rivaroxaban superior to aspirin. A low serum creatinine is why clearance is high. A chart labeled COMPASS is the opposite error.";
const sampleBank = [
  { id: "a", text: "alpha" },
  { id: "b", text: "beta" },
  { id: "c", text: "gamma" },
  { id: "d", text: "delta" }
];
const sampleShown = [sampleBank[2], sampleBank[0], sampleBank[3], sampleBank[1]];
if (render(clinical, sampleBank, sampleShown) !== clinical) fail("fixture", "clinical lookalikes were rewritten");
const sampleSrc = "Choice C is correct. Choice A is incorrect. Choices B and D miss. Choice B or D fails. Option A is wrong. (B) is not it. A is incorrect here.";
const sampleExpected = "Choice A is correct. Choice B is incorrect. Choices D and C miss. Choice D or C fails. Option B is wrong. (D) is not it. B is incorrect here.";
const sampleGot = render(sampleSrc, sampleBank, sampleShown);
if (sampleGot !== sampleExpected) fail("fixture", "sample remap\n  got: " + sampleGot + "\n  exp: " + sampleExpected);

let refCount = 0;
questions.forEach(q => {
  const bank = q.choices || [];
  if (bank.length !== 4 || bank.map(c => c.id).join("") !== "abcd") fail(q.id, "choices are not a,b,c,d in bank order");
  const orders = permutations(bank);
  if (orders.length !== 24) fail(q.id, "expected 24 shuffles, got " + orders.length);
  const explanation = q.explanation || "";
  if (!findRefs(explanation).length) fail(q.id, "explanation has no letter reference");
  refCount += findRefs(explanation).reduce((n, r) => n + r.letters.length, 0);
  orders.forEach((shown, si) => {
    const where = q.id + " shuffle " + shown.map(c => c.id).join("");
    checkText(where + " explanation", explanation, bank, shown);
    if (shown.map(c => c.id).join("") === "abcd" && render(explanation, bank, shown) !== explanation) {
      fail(where, "identity order changed the explanation");
    }
    (q.teachingPoints || []).forEach((t, ti) => checkText(where + " teaching " + ti, t, bank, shown));
  });
  ["stem"].forEach(field => {
    const hits = unmappedPatterns(q[field] || "").concat(findRefs(q[field] || "").map(r => r.raw));
    if (hits.length) fail(q.id + " " + field, "letter reference outside the explanation: " + hits.join(" | "));
  });
  (q.choices || []).forEach(c => {
    const hits = findRefs(c.text || "");
    if (hits.length) fail(q.id + " choice " + c.id, "choice text contains a letter reference");
  });
});

for (const file of ["index.html", "capacitor/www/index.html"]) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  if (!html.includes('src="js/cacp-letters.js"')) fail(file, "missing cacp-letters.js script");
  const explains = (html.match(/cacpExplanationForDisplay\(q\.explanation/g) || []).length;
  const points = (html.match(/cacpExplanationForDisplay\(t, q\.choices/g) || []).length;
  const faces = (html.match(/cacpChoiceInner\(/g) || []).length;
  if (explains < 2) fail(file, "explanation renderer used " + explains + " times (quiz and review)");
  if (points < 2) fail(file, "teaching-point renderer used " + points + " times");
  if (faces < 3) fail(file, "choice letters used " + faces + " times (exam, review, quiz)");
  if (/esc\(q\.explanation/.test(html)) fail(file, "an explanation is still rendered without letter mapping");
}

if (errors.length) {
  errors.slice(0, 40).forEach(e => console.log(e.where + ": " + e.msg));
  if (errors.length > 40) console.log("... " + (errors.length - 40) + " more");
  console.log("\nverify-cacp-letters: FAILED — " + errors.length + " error(s)");
  process.exit(1);
}
console.log("verify-cacp-letters: OK — " + questions.length + " questions, 24 shuffles each, " + refCount + " letter references, 0 unmapped, 0 errors");
