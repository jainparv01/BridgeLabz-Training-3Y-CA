// Q1: E-Commerce Product Manager (Classes + Objects)
class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  applyDiscount(percent) {
    if (percent < 0 || percent > 100) {
      throw new Error("Discount must be between 0 and 100.");
    }
    this.price = Number((this.price * (1 - percent / 100)).toFixed(2));
  }

  getDetails() {
    return `ID: ${this.id} | Name: ${this.name} | Price: ₹${this.price.toFixed(2)} | Category: ${this.category}`;
  }
}

const products = [
  new Product(1, "Wireless Headphones", 2499, "Electronics"),
  new Product(2, "Notebook", 120, "Stationery"),
  new Product(3, "Smart Watch", 3999, "Electronics"),
  new Product(4, "Water Bottle", 650, "Accessories")
];

document.getElementById("show-products").addEventListener("click", () => {
  const expensiveProducts = products.filter(product => product.price > 1000);
  const result = expensiveProducts.map(product => product.getDetails()).join("\n");
  console.log("Products with price above ₹1,000:", expensiveProducts);
  document.getElementById("products-output").textContent =
    result || "No products priced above ₹1,000.";
});

// Example discount: uncomment to apply a 10% discount to the first product.
// products[0].applyDiscount(10);
