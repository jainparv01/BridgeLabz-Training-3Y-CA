// Q6 - E-Commerce Dashboard: Product Card Fetcher

const PRODUCTS_API_URL = "https://fakestoreapi.com/products";

async function fetchAndDisplayProducts() {
    try {
        const response = await fetch(PRODUCTS_API_URL);

        // fetch() does not reject automatically for HTTP error status codes.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const products = await response.json();

        products.forEach((product) => {
            console.log(`Product: ${product.title}`);
            console.log(`Price: $${product.price}`);
            console.log(`Image: ${product.image}`);
            console.log("------------------------------");
        });
    } catch (error) {
        console.error("Failed to load products. Please try again.", error);
    }
}

fetchAndDisplayProducts();

// Run this file in a modern browser console or a Node.js version that supports
// the built-in fetch() function. An internet connection is required.
