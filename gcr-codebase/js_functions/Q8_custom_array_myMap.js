// Q8: Custom implementation of Array.prototype.map()

Array.prototype.myMap = function (callback, thisArg) {
    if (this == null) {
        throw new TypeError("myMap called on null or undefined");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const source = Object(this);
    const result = new Array(source.length);

    for (let index = 0; index < source.length; index++) {
        // Match map(): skip array holes and preserve their positions.
        if (index in source) {
            result[index] = callback.call(
                thisArg,
                source[index],
                index,
                source
            );
        }
    }

    return result;
};

const numbers = [1, 2, 3];
const doubledNumbers = numbers.myMap(number => number * 2);

console.log(doubledNumbers); // [2, 4, 6]
