// Q7: Login Form Validation using RegExp
document.getElementById("login-form").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const username = formData.get("username").trim();
  const password = formData.get("password");
  const errors = [];

  if (username.length < 5) errors.push("Username must be at least 5 characters long.");
  if (password.length < 8) errors.push("Password must be at least 8 characters long.");
  if (!/[0-9]/.test(password)) errors.push("Password must include at least one number.");
  if (!/[A-Z]/.test(password)) errors.push("Password must include at least one uppercase letter.");
  if (!/[a-z]/.test(password)) errors.push("Password must include at least one lowercase letter.");
  if (!/[^A-Za-z0-9]/.test(password)) errors.push("Password must include at least one special character.");

  const message = document.getElementById("login-message");
  message.textContent = errors.length ? errors.join(" ") : "Login details passed validation.";
  message.className = `message ${errors.length ? "error" : "success"}`;
});
