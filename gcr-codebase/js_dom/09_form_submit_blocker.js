// Assignment 9: Form Submit Blocker with Live Errors
// Required HTML: form#validationForm, input#fullName, input#email,
// input#password, and elements #nameError, #emailError, #passwordError,
// plus #successMessage.

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("validationForm");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const successMessage = document.getElementById("successMessage");

  if (![form, nameInput, emailInput, passwordInput, nameError, emailError, passwordError, successMessage].every(Boolean)) {
    console.error("One or more required form elements are missing. Check this file's comments.");
    return;
  }

  function validateName() {
    const valid = nameInput.value.trim().length > 0;
    nameError.textContent = valid ? "" : "Name is required.";
    return valid;
  }

  function validateEmail() {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    emailError.textContent = valid ? "" : "Enter a valid email address containing @.";
    return valid;
  }

  function validatePassword() {
    const valid = passwordInput.value.length >= 6;
    passwordError.textContent = valid ? "" : "Password must be at least 6 characters.";
    return valid;
  }

  nameInput.addEventListener("input", validateName);
  emailInput.addEventListener("input", validateEmail);
  passwordInput.addEventListener("input", validatePassword);

  form.addEventListener("submit", (event) => {
    // Stop normal submission until all fields pass validation.
    event.preventDefault();
    successMessage.textContent = "";
    const isValid = [validateName(), validateEmail(), validatePassword()].every(Boolean);

    if (isValid) {
      successMessage.textContent = "Form Submitted Successfully";
      form.reset();
      nameError.textContent = "";
      emailError.textContent = "";
      passwordError.textContent = "";
    }
  });
});
