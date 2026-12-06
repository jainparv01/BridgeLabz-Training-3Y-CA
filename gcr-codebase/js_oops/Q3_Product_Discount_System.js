// Q3. Product Discount System (Constructor Function + Prototype)
function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount must be between 0 and 100 percent.");
    }

    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Laptop", 50000),
    new Product("Headphones", 3000),
    new Product("Smartphone", 25000)
];

const discounts = [10, 20, 15];

products.forEach((product, index) => {
    const discountedPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: Original price = ₹${product.price}, ` +
        `Discount = ${discounts[index]}%, Final price = ₹${discountedPrice.toFixed(2)}`
    );
});

// Abstraction: callers use applyDiscount(percent) without needing to repeat
// the internal discount calculation each time.
