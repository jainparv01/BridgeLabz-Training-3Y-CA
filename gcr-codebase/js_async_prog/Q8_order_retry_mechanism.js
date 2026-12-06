// Q8 - Order Processing Flow: Async Retry Mechanism

// The order submission request has a 50% chance of failure.
function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                reject(new Error("Order submission failed."));
            } else {
                resolve("Order submitted successfully.");
            }
        }, 1000);
    });
}

async function processOrder() {
    const maximumAttempts = 3;

    for (let attempt = 1; attempt <= maximumAttempts; attempt++) {
        try {
            const result = await submitOrder();
            console.log(`Attempt ${attempt}: Success`);
            console.log(result);
            return;
        } catch (error) {
            console.log(`Attempt ${attempt}: Failed`);

            if (attempt === maximumAttempts) {
                throw new Error("Order could not be processed");
            }
        }
    }
}

processOrder().catch((error) => {
    console.error(error.message);
});
