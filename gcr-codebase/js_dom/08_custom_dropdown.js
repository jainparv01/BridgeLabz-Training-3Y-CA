// Assignment 8: Custom Dropdown (without a select element)
// Required HTML: #customDropdown containing button#dropdownButton and
// div#dropdownOptions. Each option is a button.dropdown-option with a value in data-value.

document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.getElementById("customDropdown");
  const toggleButton = document.getElementById("dropdownButton");
  const optionsContainer = document.getElementById("dropdownOptions");

  if (!dropdown || !toggleButton || !optionsContainer) {
    console.error("Required elements: #customDropdown, #dropdownButton, #dropdownOptions");
    return;
  }

  function closeDropdown() {
    optionsContainer.hidden = true;
    toggleButton.setAttribute("aria-expanded", "false");
  }

  toggleButton.setAttribute("aria-haspopup", "true");
  toggleButton.setAttribute("aria-expanded", "false");
  closeDropdown();

  toggleButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = optionsContainer.hidden;
    optionsContainer.hidden = !willOpen;
    toggleButton.setAttribute("aria-expanded", String(willOpen));
  });

  optionsContainer.addEventListener("click", (event) => {
    const option = event.target.closest(".dropdown-option");
    if (!option) return;

    toggleButton.textContent = option.textContent.trim();
    toggleButton.dataset.value = option.dataset.value || option.textContent.trim();
    closeDropdown();
  });

  // Capturing phase: document sees the click before it reaches inner elements.
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) closeDropdown();
  }, true);
});
