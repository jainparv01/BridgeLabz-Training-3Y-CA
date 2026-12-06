// Q9 – JSON Audit
"use strict";

const rawData = [
  '{"user":"Alex","age":25}',
  '{"id":2}',
  '{invalid}',
  '{"user":"Mina","age":"22"}'
];

const cleanData = [];
const errors = [];
const under18Users = [];

console.log("Q9: JSON AUDIT");

for (let index = 0; index < rawData.length; index++) {
  const lineNumber = index + 1;
  try {
    // Put a breakpoint here to follow parse -> validation -> cleanData.
    const parsed = JSON.parse(rawData[index]);

    if (!Object.prototype.hasOwnProperty.call(parsed, "user")) {
      throw new Error('Missing required key "user".');
    }
    if (!Object.prototype.hasOwnProperty.call(parsed, "age")) {
      throw new Error('Missing required key "age".');
    }

    const age = Number(parsed.age);
    if (!Number.isFinite(age)) {
      throw new TypeError('The "age" value must be numeric.');
    }

    const record = { ...parsed, age };
    cleanData.push(record);
    if (age < 18) under18Users.push(record);
    console.log(`Line ${lineNumber}: VALID`, record);
  } catch (error) {
    errors.push({ line: lineNumber, message: error.message });
    console.log(`Line ${lineNumber}: ERROR - ${error.message}`);
  }
}

console.log("\n--- JSON AUDIT REPORT ---");
console.log("Clean data:", cleanData);
console.log("Errors:", errors);
console.log("Under-18 users:", under18Users);
console.log(`Valid records: ${cleanData.length}`);
console.log(`Invalid records: ${errors.length}`);
