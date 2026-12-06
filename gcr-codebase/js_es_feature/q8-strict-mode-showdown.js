// Q8 – Strict Mode Showdown
// Run with: node q8-strict-mode-showdown.js
// The duplicate-parameter example is intentionally isolated in a separate
// file because it is a SyntaxError at parse time in strict mode.

function nonStrictDemo(a, a) {
  total = 10; // In a non-strict script, this creates/updates a global property.
  const deleteResult = delete total; // Usually false for a global binding/property.
  console.log("Non-strict duplicate parameters:", a); // The second argument wins.
  console.log("Non-strict delete result:", deleteResult);
  console.log("Non-strict total:", total);
}

console.log("Q8: STRICT MODE SHOWDOWN");
nonStrictDemo(5, 10);

// Correct ES6 version: unique parameters and explicit local declaration.
function strictCorrectDemo(first, second) {
  "use strict";
  const total = first + second;
  console.log(`Strict ES6 version: ${first} + ${second} = ${total}`);
}
strictCorrectDemo(5, 10);

// Strict-mode differences:
// - Duplicate parameter names are a SyntaxError.
// - Assigning to an undeclared identifier throws ReferenceError.
// - delete on an unqualified identifier is a SyntaxError.
