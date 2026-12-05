/* Map CACP explanation letters from bank order onto the shuffled on-screen order.
   Bank order is the original letter: choices[0] is A. Display order is the letter
   the learner sees. Clinical words that merely contain a letter (protein C,
   Patient A, Hemophilia A, SELECT-D, EINSTEIN CHOICE) are left unchanged. */
(function (root) {
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var LETTER = "[A-D]";
  var LIST = LETTER + "(?:\\s*,\\s*(?:and\\s+|or\\s+)?" + LETTER + "|\\s+(?:and|or)\\s+" + LETTER + ")+";
  var REF_SRC = [
    "\\b(?:Choices|Options|Answers)\\s+" + LIST + "\\b",
    "\\b(?:Choice|Option|Answer)\\s+" + LIST + "\\b",
    "\\b(?:Choice|Option|Answer)\\s+" + LETTER + "\\b",
    "\\(" + LETTER + "\\)",
    "(?:^|[^A-Za-z])" + LETTER + "(?=\\s+is\\s+(?:incorrect|correct|wrong|right)\\b)"
  ].join("|");

  function letterAt(i) {
    return i >= 0 && i < LETTERS.length ? LETTERS.charAt(i) : "";
  }

  function displayLetterMap(bankChoices, displayedChoices) {
    var indexById = Object.create(null);
    (bankChoices || []).forEach(function (c, i) {
      if (c && c.id != null) indexById[c.id] = i;
    });
    var map = Object.create(null);
    (displayedChoices || []).forEach(function (c, displayIdx) {
      if (!c || c.id == null || !Object.prototype.hasOwnProperty.call(indexById, c.id)) return;
      var from = letterAt(indexById[c.id]);
      var to = letterAt(displayIdx);
      if (from && to) map[from] = to;
    });
    return map;
  }

  function remapMatch(match, map) {
    return match.replace(/\b[A-D]\b/g, function (letter) {
      return Object.prototype.hasOwnProperty.call(map, letter) ? map[letter] : letter;
    });
  }

  function cacpExplanationForDisplay(explanation, bankChoices, displayedChoices) {
    var text = explanation == null ? "" : String(explanation);
    var map = displayLetterMap(bankChoices, displayedChoices);
    return text.replace(new RegExp(REF_SRC, "g"), function (match) {
      return remapMatch(match, map);
    });
  }

  root.cacpChoiceLetter = letterAt;
  root.cacpDisplayLetterMap = displayLetterMap;
  root.cacpExplanationForDisplay = cacpExplanationForDisplay;
  root.CACP_LETTER_REF_SOURCE = REF_SRC;
})(typeof window !== "undefined" ? window : globalThis);
