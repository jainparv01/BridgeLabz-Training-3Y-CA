// Q7: Closure - a function remembers its lexical environment

function makeMultiplier(multiplier) {
    // The returned function retains access to `multiplier`.
    return function (number) {
        return number * multiplier;
    };
}

const triple = makeMultiplier(3);
console.log(triple(5)); // 15

const double = makeMultiplier(2);
console.log(double(5)); // 10

// Closure: even after makeMultiplier() has returned,
// each returned function can still access its own multiplier value.
