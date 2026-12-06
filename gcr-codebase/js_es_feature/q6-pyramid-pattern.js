// Q6 – Pyramid Pattern Generator
"use strict";

const readline = require("node:readline");

function printPyramid(rows) {
  if (!Number.isInteger(rows) || rows < 1) {
    throw new RangeError("Rows must be a positive integer.");
  }

  console.log(`\nPyramid with ${rows} rows:`);
  for (let row = 1; row <= rows; row++) {
    let line = "";
    for (let column = 1; column <= row; column++) {
      line += "* ";
    }
    console.log(line.trimEnd());
  }
}

function run() {
  const rawInput = process.argv[2];

  // If no command-line value is supplied, ask in the terminal.
  if (rawInput !== undefined) {
    const rows = Number(rawInput);
    try {
      printPyramid(rows);
    } catch (error) {
      console.log(`${error.name}: ${error.message}`);
      process.exitCode = 1;
    }
    return;
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question("Enter number of pyramid rows (default 5): ", (answer) => {
    const rows = answer.trim() === "" ? 5 : Number(answer);
    try {
      printPyramid(rows);
    } catch (error) {
      console.log(`${error.name}: ${error.message}`);
      process.exitCode = 1;
    } finally {
      rl.close();
    }
  });
}

run();

// Debug exercise: place a breakpoint inside either loop and watch row/column.
// Replace let with var experimentally: var is function-scoped, so its final
// value is retained outside the loop; let is block-scoped to each iteration.
// Strict mode also throws if a loop variable is used without declaration.
