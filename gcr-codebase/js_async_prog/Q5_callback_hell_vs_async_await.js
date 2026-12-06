// Q5 - Frontend Rush: Avoiding Callback Hell

// Version 1: Nested callbacks (callback hell).
function runCallbackPipeline() {
    console.log("Callback pipeline started.");

    setTimeout(() => {
        console.log("Design completed.");

        setTimeout(() => {
            console.log("Build completed.");

            setTimeout(() => {
                console.log("Tests completed.");

                setTimeout(() => {
                    console.log("Deployment completed.");

                    setTimeout(() => {
                        console.log("Celebration time!");
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}

// Version 2: The same pipeline using async/await.
function runStage(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${stageName} completed.`);
            resolve();
        }, 1000);
    });
}

async function runAsyncPipeline() {
    console.log("Async/await pipeline started.");

    await runStage("Design");
    await runStage("Build");
    await runStage("Test");
    await runStage("Deploy");
    await runStage("Celebrate");

    console.log("Async/await pipeline finished.");
}

// Run the callback example first, then the async/await example.
// Each pipeline takes approximately five seconds.
runCallbackPipeline();

setTimeout(() => {
    runAsyncPipeline();
}, 5500);

// async/await makes asynchronous code read in a top-to-bottom sequence.
// It avoids deeply nested callbacks, making the flow easier to understand,
// maintain, and handle with ordinary try/catch blocks.
