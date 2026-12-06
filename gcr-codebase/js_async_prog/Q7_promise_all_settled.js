// Q7 - The Lazy Loader: Promise Combinator Practice

function loadProfile(shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("Profile could not be loaded."));
            } else {
                resolve("Profile Loaded");
            }
        }, 2000);
    });
}

function loadPosts(shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("Posts could not be loaded."));
            } else {
                resolve("Posts Loaded");
            }
        }, 1500);
    });
}

function loadMessages(shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("Messages could not be loaded."));
            } else {
                resolve("Messages Loaded");
            }
        }, 1000);
    });
}

async function loadDashboardModules() {
    const startTime = Date.now();

    // Randomly choose exactly one module to reject.
    const failingModuleIndex = Math.floor(Math.random() * 3);

    const results = await Promise.allSettled([
        loadProfile(failingModuleIndex === 0),
        loadPosts(failingModuleIndex === 1),
        loadMessages(failingModuleIndex === 2)
    ]);

    const moduleNames = ["Profile", "Posts", "Messages"];

    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            console.log(`${moduleNames[index]}: Success - ${result.value}`);
        } else {
            console.error(`${moduleNames[index]}: Failed - ${result.reason.message}`);
        }
    });

    const totalTime = Date.now() - startTime;
    console.log(`Total time taken: ${totalTime} ms`);
}

loadDashboardModules().catch((error) => {
    console.error("Unexpected dashboard error:", error);
});
