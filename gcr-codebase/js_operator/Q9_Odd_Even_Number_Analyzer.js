// Q9. Odd-Even Number Analyzer

const numbers = [];
const results = [];

// Store numbers 1 through 30 in an array using a loop.
for (let number = 1; number <= 30; number++) {
    numbers.push(number);
}

// Classify each number and store the result in a new array.
for (const number of numbers) {
    let classification;

    if (number % 3 === 0 && number % 5 === 0) {
        classification = "FizzBuzz";
    } else if (number % 2 === 0) {
        classification = "Even";
    } else {
        classification = "Odd";
    }

    results.push({ number, classification });
}

// Display the complete result array.
console.log("Number classification results:");
console.table(results);
