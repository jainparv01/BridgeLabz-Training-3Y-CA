// Q1 – Dynamic Data Parser
"use strict";

const apiData = ["25", "true", "false", "NaN", "                     ", "100px", "3.14", null, undefined];

const validNumbers = [];
const invalidNumbers = [];

console.log("Q1: DYNAMIC DATA PARSER");
console.log("Original data:", apiData);

for (let index = 0; index < apiData.length; index++) {
  const value = apiData[index];
  const numberValue = Number(value);
  const booleanValue = Boolean(value);
  const stringValue = String(value);

  console.log(`\nItem ${index + 1}`);
  console.log(`  Original: ${String(value)} (${value === null ? "null" : typeof value})`);
  console.log(`  Number: ${numberValue}`);
  console.log(`  Boolean: ${booleanValue}`);
  console.log(`  String: "${stringValue}"`);

  // Blank strings and null are converted to 0 by Number(); the assignment
  // explicitly treats whitespace-only strings as invalid, while null is
  // accepted as numeric zero. undefined and "NaN" become NaN.
  const isWhitespaceOnly = typeof value === "string" && value.trim() === "";
  const isInvalid = Number.isNaN(numberValue) || isWhitespaceOnly ||
    (typeof value === "string" && value.trim() === "100px");

  if (isInvalid) {
    invalidNumbers.push({ index, value, reason: isWhitespaceOnly ? "Whitespace-only string" : "Not a valid numeric value" });
    console.log("  Status: INVALID");
  } else {
    validNumbers.push(numberValue);
    console.log("  Status: VALID");
  }
}

console.log("\n--- FINAL REPORT ---");
console.log("Valid numeric values:", validNumbers);
console.log("Invalid values:", invalidNumbers);
console.log(`Valid count: ${validNumbers.length}`);
console.log(`Invalid count: ${invalidNumbers.length}`);
