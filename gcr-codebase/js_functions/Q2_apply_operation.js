// Q2: Apply a callback operation to every number in an array

function applyOperation(numbers, operation) {
    return numbers.map(operation);
}

const numbers = [1, 2, 3, 4];

const doubledNumbers = applyOperation(numbers, number => number * 2);
console.log("Doubled:", doubledNumbers);

const squaredNumbers = applyOperation(numbers, number => number ** 2);
console.log("Squared:", squaredNumbers);
