// Q9: Shopping Cart Total (Classes + RegExp for Coupon)
class Cart {
  constructor() {
    this.items = [];
    this.discountPercent = 0;
  }

  addItem(name, price, quantity) {
    this.items.push({ name, price, quantity });
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  applyCoupon(code) {
    // Accepted examples: DISC10 and SAVE20. The number represents the discount percentage.
    const match = code.trim().toUpperCase().match(/^(?:DISC|SAVE)(10|20)$/);
    if (!match) return false;
    this.discountPercent = Number(match[1]);
    return true;
  }

  getFinalTotal() {
    return this.getTotal() * (1 - this.discountPercent / 100);
  }
}

const cart = new Cart();
const cartForm = document.getElementById("cart-form");
const couponForm = document.getElementById("coupon-form");

function renderCart() {
  const list = document.getElementById("cart-items");
  list.replaceChildren();
  cart.items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name}: ₹${item.price.toFixed(2)} × ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`;
    list.appendChild(li);
  });
  const total = cart.getTotal();
  const finalTotal = cart.getFinalTotal();
  document.getElementById("cart-total").textContent =
    `Subtotal: ₹${total.toFixed(2)}\nDiscount: ${cart.discountPercent}%\nFinal total: ₹${finalTotal.toFixed(2)}`;
}

cartForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(cartForm);
  const name = data.get("name").trim();
  const price = Number(data.get("price"));
  const quantity = Number(data.get("quantity"));

  if (!name || !Number.isFinite(price) || price <= 0 ||
      !Number.isInteger(quantity) || quantity < 1) return;

  cart.addItem(name, price, quantity);
  cartForm.reset();
  document.getElementById("cart-message").textContent = "Item added to cart.";
  document.getElementById("cart-message").className = "message success";
  renderCart();
});

couponForm.addEventListener("submit", event => {
  event.preventDefault();
  const code = new FormData(couponForm).get("coupon");
  const message = document.getElementById("cart-message");
  if (cart.applyCoupon(code)) {
    message.textContent = `Coupon applied: ${cart.discountPercent}% discount.`;
    message.className = "message success";
  } else {
    cart.discountPercent = 0;
    message.textContent = "Invalid coupon. Use DISC10 or SAVE20.";
    message.className = "message error";
  }
  renderCart();
});

renderCart();
