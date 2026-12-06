// Q8 – Intentionally invalid strict-mode example.
// Run separately to observe the expected SyntaxError. Do not combine this
// with other examples: parsing fails before any line can execute.
"use strict";

function invalidStrictDemo(a, a) {
  total = 10;
  delete total;
}

invalidStrictDemo(5, 10);
