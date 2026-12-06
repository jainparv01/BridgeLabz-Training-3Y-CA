// Q8. Dynamic Discount Evaluator

const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

// Calculate the cart value before discounts using reduce().
const originalTotal = cart.reduce((sum, product) => sum + product.price, 0);

let discountedSubtotal = 0;

console.log("Item-wise discount details:");

// Apply category-specific discounts using a loop and conditionals.
for (const product of cart) {
    let discountRate = 0;

    if (product.category === "electronics") {
        discountRate = 0.10;
    } else if (product.category === "fashion") {
        discountRate = 0.05;
    }

    const discountAmount = product.price * discountRate;
    const finalItemPrice = product.price - discountAmount;
    discountedSubtotal += finalItemPrice;

    console.log(
        `${product.item}: Original ₹${product.price}, ` +
        `Discount ${discountRate * 100}%, Final ₹${finalItemPrice.toFixed(2)}`
    );
}

// Extra 5% discount applies to the discounted subtotal when original cart
// value is greater than ₹50,000.
const extraDiscountRate = originalTotal > 50000 ? 0.05 : 0;
const extraDiscountAmount = discountedSubtotal * extraDiscountRate;
const finalTotal = discountedSubtotal - extraDiscountAmount;

console.log(`
Cart Summary
------------
Original cart value: ₹${originalTotal.toFixed(2)}
After category discounts: ₹${discountedSubtotal.toFixed(2)}
Extra cart discount: ${extraDiscountRate * 100}%
Extra discount amount: ₹${extraDiscountAmount.toFixed(2)}
Final amount to pay: ₹${finalTotal.toFixed(2)}
`);
