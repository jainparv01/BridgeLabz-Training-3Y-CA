// Q1. Scope Conflict Resolver
// Demonstrates global scope, function scope, and a local boolean condition.

// Global variable: available outside and inside functions.
let bonus = 5000;

function calculateSalary(isPermanent) {
    // Local variable: exists only inside calculateSalary().
    let salary = 40000;

    // Add the global bonus only when the local parameter is true.
    const totalSalary = isPermanent ? salary + bonus : salary;

    console.log(`Permanent employee: ${isPermanent}`);
    console.log(`Total salary: ₹${totalSalary}`);
    return totalSalary;
}

// Test both cases.
calculateSalary(true);
calculateSalary(false);

// Changing the local parameter does not change the global bonus.
console.log(`Global bonus after function calls: ₹${bonus}`);
bonus = 6000; // Explicitly change the global variable.
console.log(`Updated global bonus: ₹${bonus}`);
calculateSalary(true);
