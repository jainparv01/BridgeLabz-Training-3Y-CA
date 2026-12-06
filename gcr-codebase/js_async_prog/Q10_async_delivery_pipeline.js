// Q10 - The Final Delivery: Async Pipeline Debugger

// Each delivery step returns a Promise that settles after a random delay
// between 1 and 2 seconds. Each step also has a chance of failure.
function runDeliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`${stepName} failed.`));
                return;
            }

            resolve(successMessage);
        }, delay);
    });
}

function takeOrder() {
    return runDeliveryStep("Taking order", "Step 1: Order taken");
}

function prepare() {
    return runDeliveryStep("Preparing food", "Step 2: Food prepared");
}

function pack() {
    return runDeliveryStep("Packing food", "Step 3: Package ready");
}

function dispatch() {
    return runDeliveryStep("Dispatching order", "Step 4: Out for delivery");
}

function deliver() {
    return runDeliveryStep("Delivering order", "Delivery completed!");
}

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        // await pauses this async function until the current Promise settles.
        // The next step begins only after the previous step succeeds.
        console.log(await takeOrder());
        console.log(await prepare());
        console.log(await pack());
        console.log(await dispatch());
        console.log(await deliver());
    } catch (error) {
        // A rejected Promise throws at the await expression. Control moves
        // directly to this catch block, so later pipeline steps are skipped.
        console.error("Pipeline failed!", error.message);
    }
}

runPipeline();

// Async functions return Promises. While this function is waiting, JavaScript
// can continue processing other work; the event loop resumes this function
// when the awaited Promise settles.
