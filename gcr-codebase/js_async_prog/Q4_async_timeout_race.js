// Q4 - DevOps Delay: Async Timeout Race

function deployToServer(serverName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // A small random chance of a server deployment failure.
            if (Math.random() < 0.2) {
                reject(new Error(`${serverName} deployment failed.`));
                return;
            }

            resolve(`${serverName} deployment completed`);
        }, delay);
    });
}

// Create each server Promise once so Promise.all() and Promise.race()
// observe the same concurrent server operations.
const serverA = deployToServer("Server A", 2000);
const serverB = deployToServer("Server B", 3000);

// Promise.race() settles as soon as the first server Promise settles.
Promise.race([serverA, serverB])
    .then((firstResponse) => {
        console.log("Fastest response:", firstResponse);
    })
    .catch((error) => {
        console.error("Fastest response failed:", error.message);
    });

// Promise.all() resolves only when both deployments succeed.
// It rejects immediately if either deployment fails.
Promise.all([serverA, serverB])
    .then(() => {
        console.log("Deployment completed for all servers");
    })
    .catch((error) => {
        console.error("Deployment failed:", error.message);
    });
