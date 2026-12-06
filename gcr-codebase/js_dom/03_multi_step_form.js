// Assignment 3: Three-Step Form with Next/Back and Validation
// Required HTML:
// #step1 contains input#nameInput and button#next1
// #step2 contains input#emailInput, button#back2 and button#next2
// #step3 contains input#passwordInput, button#back3 and button#submitSteps
// #formSummary is the summary area. Steps should initially be hidden except #step1.

document.addEventListener("DOMContentLoaded", () => {
  const steps = [1, 2, 3].map((number) => document.getElementById(`step${number}`));
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const summary = document.getElementById("formSummary");

  if (steps.some((step) => !step) || !nameInput || !emailInput || !passwordInput || !summary) {
    console.error("Missing multi-step form elements. Check the IDs listed in this file's comments.");
    return;
  }

  let currentStep = 0;

  function showStep(index) {
    currentStep = index;
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== currentStep;
    });
    summary.hidden = true;
  }

  function showError(input, message) {
    let error = input.parentElement.querySelector(".field-error");
    if (!error) {
      error = document.createElement("small");
      error.className = "field-error";
      error.style.color = "red";
      input.insertAdjacentElement("afterend", error);
    }
    error.textContent = message;
  }

  function clearError(input) {
    input.parentElement.querySelector(".field-error")?.remove();
  }

  function validateName() {
    const valid = nameInput.value.trim().length > 0;
    valid ? clearError(nameInput) : showError(nameInput, "Name is required.");
    return valid;
  }

  function validateEmail() {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    valid ? clearError(emailInput) : showError(emailInput, "Enter a valid email address.");
    return valid;
  }

  function validatePassword() {
    const valid = passwordInput.value.length >= 6;
    valid ? clearError(passwordInput) : showError(passwordInput, "Password must be at least 6 characters.");
    return valid;
  }

  document.getElementById("next1")?.addEventListener("click", () => {
    if (validateName()) showStep(1);
  });
  document.getElementById("back2")?.addEventListener("click", () => showStep(0));
  document.getElementById("next2")?.addEventListener("click", () => {
    if (validateEmail()) showStep(2);
  });
  document.getElementById("back3")?.addEventListener("click", () => showStep(1));
  document.getElementById("submitSteps")?.addEventListener("click", () => {
    if (!validatePassword()) return;

    summary.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "Form Summary";
    const details = document.createElement("p");
    details.textContent = `Name: ${nameInput.value.trim()} | Email: ${emailInput.value.trim()} | Password: ${"*".repeat(passwordInput.value.length)}`;
    summary.append(heading, details);
    summary.hidden = false;
    steps.forEach((step) => { step.hidden = true; });
  });

  showStep(0);
});
