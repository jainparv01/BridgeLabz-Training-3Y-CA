// Q9 - Debugging the Event Loop

// Predicted output order:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");

// The synchronous statements execute first. Promise.then() schedules a
// microtask, while setTimeout() schedules a macrotask. After the synchronous
// script finishes, JavaScript drains the microtask queue before processing
// the timer macrotask. Therefore, the Promise callback appears first.
