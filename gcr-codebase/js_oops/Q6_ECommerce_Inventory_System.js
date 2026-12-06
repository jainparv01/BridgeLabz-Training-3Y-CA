// Q6. E-Commerce Inventory System (filter + sort + reduce)
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 4 },
    { id: 2, name: "Phone", category: "Electronics", price: 25000, stock: 12 },
    { id: 3, name: "Notebook", category: "Stationery", price: 60, stock: 3 },
    { id: 4, name: "Pen", category: "Stationery", price: 20, stock: 50 },
    { id: 5, name: "Chair", category: "Furniture", price: 3000, stock: 6 },
    { id: 6, name: "Desk", category: "Furniture", price: 7000, stock: 2 }
];

function getLowStockProducts(productList, threshold = 5) {
    return productList.filter(product => product.stock <= threshold);
}

function sortProductsByPrice(productList) {
    return [...productList].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue(productList) {
    return productList.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory(productList) {
    return productList.reduce((groups, product) => {
        if (!groups[product.category]) {
            groups[product.category] = [];
        }
        groups[product.category].push(product);
        return groups;
    }, {});
}

console.log("Low stock products:", getLowStockProducts(products));
console.log("Products sorted by price:", sortProductsByPrice(products));
console.log("Total inventory value: ₹" + calculateTotalInventoryValue(products));
console.log("Products grouped by category:", groupByCategory(products));
