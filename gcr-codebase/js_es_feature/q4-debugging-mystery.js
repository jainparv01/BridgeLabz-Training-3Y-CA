// Q4 – Debugging Mystery
"use strict";

function showMessageBroken() {
  try {
    greeting = "Welcome"; // ReferenceError: greeting was never declared.
    console.log(greeting);
  } catch (error) {
    console.log(`Expected strict-mode error: ${error.name}: ${error.message}`);
  }
}

function showMessageFixed() {
  const greeting = "Welcome"; // Explicit local declaration.
  console.log("Fixed output:", greeting);
}

console.log("Q4: DEBUGGING MYSTERY");
showMessageBroken();
showMessageFixed();

// Debugger exercise:
// 1. Put a breakpoint on the greeting assignment inside showMessageBroken.
// 2. Start Run and Debug (F5), then inspect the Locals and Watch panels.
// 3. Add "greeting" to Watch. It is not declared in the function scope.
// 4. Step over the assignment: strict mode throws ReferenceError.
// 5. Inspect the Call Stack: showMessageBroken is the active function.
