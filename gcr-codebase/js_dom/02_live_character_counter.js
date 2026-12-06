// Assignment 2: Live Character Counter
// Required HTML: textarea#message, span#charCounter, button#resetButton.
// The maximum length is 100 characters.

document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.getElementById("message");
  const counter = document.getElementById("charCounter");
  const resetButton = document.getElementById("resetButton");
  const MAX_LENGTH = 100;

  if (!textarea || !counter || !resetButton) {
    console.error("Required elements: #message, #charCounter, #resetButton");
    return;
  }

  textarea.maxLength = MAX_LENGTH;

  function updateCounter() {
    const remaining = MAX_LENGTH - textarea.value.length;
    counter.textContent = `${remaining} characters remaining`;
    counter.style.color = remaining === 0 ? "red" : remaining <= 20 ? "goldenrod" : "inherit";
  }

  // preventDefault() blocks any character beyond the maximum.
  textarea.addEventListener("beforeinput", (event) => {
    if (event.inputType.startsWith("insert") &&
        textarea.value.length >= MAX_LENGTH &&
        textarea.selectionStart === textarea.selectionEnd) {
      event.preventDefault();
    }
  });

  textarea.addEventListener("input", updateCounter);
  resetButton.addEventListener("click", () => {
    textarea.value = "";
    updateCounter();
    textarea.focus();
  });

  updateCounter();
});
