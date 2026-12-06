// Q5. Boolean Logic Access System

let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

function checkSecurity() {
    // All required conditions must be true for the home to be secure.
    const isSecure =
        isAlarmOn &&
        isDoorLocked &&
        isWindowClosed &&
        isOwnerInside;

    // || and ! are also demonstrated to identify unsafe conditions.
    const isUnsafe = !isAlarmOn || !isDoorLocked ||
        !isWindowClosed || !isOwnerInside;

    console.log(
        `Door locked: ${isDoorLocked}, Window closed: ${isWindowClosed}, ` +
        `Alarm on: ${isAlarmOn}, Owner inside: ${isOwnerInside}`
    );
    console.log(isSecure && !isUnsafe ? "Secure" : "Unsafe");
}

// Test 1: all conditions satisfied.
console.log("Test 1:");
checkSecurity();

// Test 2: window is open.
console.log("\\nTest 2:");
isWindowClosed = false;
checkSecurity();

// Test 3: restore window, but turn alarm off.
console.log("\\nTest 3:");
isWindowClosed = true;
isAlarmOn = false;
checkSecurity();

// Test 4: restore alarm, owner is outside.
console.log("\\nTest 4:");
isAlarmOn = true;
isOwnerInside = false;
checkSecurity();
