// Assignment 4: Theme Switcher Using Attribute Manipulation
// Required HTML: buttons with data-theme-choice="light", "dark", "blue".
// The current theme is saved in the body's data-current-theme attribute.

document.addEventListener("DOMContentLoaded", () => {
  const themeButtons = document.querySelectorAll("[data-theme-choice]");
  const body = document.body;

  function applyTheme(theme) {
    if (!["light", "dark", "blue"].includes(theme)) return;

    // setAttribute() is used for both the theme and the saved custom attribute.
    body.setAttribute("data-theme", theme);
    body.setAttribute("data-current-theme", theme);
    body.classList.remove("light-theme", "dark-theme", "blue-theme");
    body.classList.add(`${theme}-theme`);
  }

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(button.getAttribute("data-theme-choice"));
    });
  });

  applyTheme(body.getAttribute("data-current-theme") || "light");
});
