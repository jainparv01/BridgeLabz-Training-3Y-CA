// Q2: Student Form Validator (Forms + RegExp)
const studentForm = document.getElementById("student-form");
const studentMessage = document.getElementById("student-message");

const studentPatterns = {
  name: /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/,
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  phone: /^\d{10}$/,
  // At least one uppercase letter, one digit, and one special character.
  password: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/
};

studentForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(studentForm).entries());
  const errors = [];

  Object.entries(studentPatterns).forEach(([field, pattern]) => {
    const input = studentForm.elements[field];
    const isValid = pattern.test(data[field].trim());
    input.classList.toggle("valid", isValid);
    input.classList.toggle("invalid", !isValid);
    if (!isValid) errors.push(`${field[0].toUpperCase() + field.slice(1)} is invalid.`);
  });

  studentMessage.textContent = errors.length ? errors.join(" ") : "Student registration details are valid.";
  studentMessage.className = `message ${errors.length ? "error" : "success"}`;
});
