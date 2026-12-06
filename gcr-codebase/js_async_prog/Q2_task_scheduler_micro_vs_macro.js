// Q2 - Task Scheduler: Micro vs Macro Challenge

console.log("Start");

setTimeout(() => {
    console.log("setTimeout callback (macrotask)");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback (microtask)");
});

console.log("Synchronous log");
console.log("End");

// Expected order:
// Start
// Synchronous log
// End
// Promise callback (microtask)
// setTimeout callback (macrotask)
//
// JavaScript runs the current synchronous script first. Once the call stack is
// empty, it drains the microtask queue (including Promise.then callbacks)
// before taking the next macrotask (the setTimeout callback).
