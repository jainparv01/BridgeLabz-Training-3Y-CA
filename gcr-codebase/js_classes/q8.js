// Q8: Dynamic Object Updater
const user = { name: "John", email: "john@mail.com", age: 21 };
const userForm = document.getElementById("user-form");
const userOutput = document.getElementById("user-output");

// Populate the form with the initial object values.
Object.entries(user).forEach(([key, value]) => {
  userForm.elements[key].value = value;
});

function displayUser() {
  userOutput.textContent = JSON.stringify(user, null, 2);
}

userForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(userForm);
  user.name = formData.get("name").trim();
  user.email = formData.get("email").trim();
  user.age = Number(formData.get("age"));

  if (!user.name || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(user.email)
      || !Number.isInteger(user.age) || user.age < 1) {
    userOutput.textContent = "Please enter a valid name, email, and positive whole-number age.";
    return;
  }
  displayUser();
});

displayUser();
