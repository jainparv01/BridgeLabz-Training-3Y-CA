// Q6. Event-Based Counter Simulation

let count = 0;

function increment() {
    count++;
    console.log(`Increment click: count = ${count}`);

    // Nested function reads the count variable from its outer function scope.
    function showUpdatedCount() {
        console.log(`Nested function sees count = ${count}`);
    }

    showUpdatedCount();
}

function decrement() {
    count--;
    console.log(`Decrement click: count = ${count}`);

    // Nested function also has access to the outer-scope count variable.
    function showUpdatedCount() {
        console.log(`Nested function sees count = ${count}`);
    }

    showUpdatedCount();
}

// Simulate button clicks by calling the functions.
increment();
increment();
decrement();
increment();
decrement();

console.log(`Final count: ${count}`);
