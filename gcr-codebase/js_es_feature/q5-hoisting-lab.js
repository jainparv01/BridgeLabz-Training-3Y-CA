// Q5 – Hoisting Lab: The Sequence Trap
"use strict";

console.log("Q5: HOISTING LAB");

// Original sequence: var declaration is hoisted and initialized to undefined.
// Function declarations are hoisted with their function body.
console.log("score before assignment:", score);
announce();

var score = 50;
function announce() {
  console.log("Game started");
}

let status = "ready"; // let is hoisted but remains in the temporal dead zone until this line.
startGame();

function startGame() {
  console.log("Game status:", status);
}

console.log("score after assignment:", score);

// Fixed/reordered version using block-scoped declarations.
function runFixedVersion() {
  const fixedScore = 50;
  const fixedStatus = "ready";
  const fixedAnnounce = () => console.log("Game started (fixed version)");

  console.log("Fixed score:", fixedScore);
  fixedAnnounce();
  console.log("Fixed status:", fixedStatus);
}
runFixedVersion();

// Arrow-function comparison:
// A function expression assigned to const is not callable before initialization.
// Uncommenting the call before the const declaration would cause a ReferenceError.
//
// startWithArrow();
// const startWithArrow = () => console.log("Arrow function started");
