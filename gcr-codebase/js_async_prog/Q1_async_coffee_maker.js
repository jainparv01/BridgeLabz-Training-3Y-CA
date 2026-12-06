// Q1 - The Startup Morning: Async Coffee Maker

// Returns a Promise that completes after a random delay of 1-2 seconds.
function boilWater() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error("Failed to boil water."));
                return;
            }

            console.log("Water boiled.");
            resolve("Hot water");
        }, delay);
    });
}

function brewCoffee(water) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error("Coffee brewing failed."));
                return;
            }

            console.log("Coffee brewed.");
            resolve("Fresh coffee");
        }, delay);
    });
}

function pourCoffee(coffee) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error("Could not pour the coffee."));
                return;
            }

            console.log("Coffee poured into the cup.");
            resolve();
        }, delay);
    });
}

// Promise chaining ensures each step starts after the previous step succeeds.
boilWater()
    .then((water) => brewCoffee(water))
    .then((coffee) => pourCoffee(coffee))
    .then(() => console.log("Coffee ready for the team!"))
    .catch((error) => console.error("Coffee process failed:", error.message));
