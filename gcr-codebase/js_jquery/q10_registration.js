$(function () {
  // Store registered addresses in localStorage so duplicate checks persist in this browser.
  const storageKey = "jqueryAssignmentRegisteredEmails";
  const registeredEmails = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));

  function setInvalid($field, invalid) {
    // The assignment asks for dynamic red-border styling using .css().
    $field.css("border", invalid ? "2px solid red" : "1px solid #bbb");
  }

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const $name = $("#name");
    const $email = $("#email");
    const $password = $("#password");
    const name = $name.val().trim();
    const email = $email.val().trim().toLowerCase();
    const password = $password.val();

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const errors = [];
    setInvalid($name, !name);
    setInvalid($email, !validEmail || registeredEmails.has(email));
    setInvalid($password, password.length < 8);

    if (!name) errors.push("Name cannot be empty.");
    if (!validEmail) errors.push("Enter a valid email address.");
    else if (registeredEmails.has(email)) errors.push("This email is already registered.");
    if (password.length < 8) errors.push("Password must contain at least 8 characters.");

    if (errors.length) {
      $("#message").addClass("error").text(errors.join(" "));
      return;
    }

    registeredEmails.add(email);
    localStorage.setItem(storageKey, JSON.stringify([...registeredEmails]));
    $("#message").removeClass("error").css("color", "#16743b").text("Registration successful!");
    this.reset();
    setInvalid($name, false); setInvalid($email, false); setInvalid($password, false);
  });
});