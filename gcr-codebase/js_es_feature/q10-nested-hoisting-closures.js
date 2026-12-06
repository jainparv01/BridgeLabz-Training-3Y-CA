// Q10 – Nested Hoisting and Closures
"use strict";

function outer() {
  console.log("Outer count before assignment:", count); // undefined
  var count = 5;

  function inner() {
    console.log("Inner count before assignment:", count); // undefined
    var count = 10; // This local var shadows outer count and is hoisted locally.
    console.log("Inner count after assignment:", count); // 10
  }

  inner();
  console.log("Outer count after inner():", count); // 5
}

console.log("Q10: NESTED HOISTING AND CLOSURES");
outer();

// Arrow-function version. Arrow functions do not create a new `this` or
// `arguments` binding, but they still have their own function scope for var.
// Therefore the local `var count` is still hoisted and shadows outer count.
function outerWithArrow() {
  console.log("Arrow outer count before assignment:", count); // undefined
  var count = 5;

  const inner = () => {
    console.log("Arrow inner count before assignment:", count); // undefined
    var count = 10;
    console.log("Arrow inner count after assignment:", count); // 10
  };

  inner();
  console.log("Arrow outer count after inner():", count); // 5
}
outerWithArrow();

// Debug session:
// Break at the first console.log in outer(), then step into inner().
// The Call Stack shows inner above outer. Inspect each function's Local scope:
// both functions have a separate `count` binding due to var hoisting.
