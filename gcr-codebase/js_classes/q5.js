// Q5: Movie Ticket Booking (Objects + RegExp)
const movieForm = document.getElementById("movie-form");

movieForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(movieForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const seats = Number(formData.get("seats"));
  const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
  const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const errors = [];

  if (!namePattern.test(name)) errors.push("Name must contain alphabets only.");
  if (!emailPattern.test(email)) errors.push("Enter a valid email address.");
  if (!Number.isInteger(seats) || seats < 1 || seats > 10) errors.push("Seats must be a whole number from 1 to 10.");

  const message = document.getElementById("movie-message");
  const ticket = document.getElementById("ticket-details");

  if (errors.length) {
    message.textContent = errors.join(" ");
    message.className = "message error";
    ticket.textContent = "";
    return;
  }

  const booking = { name, email, seats };
  message.textContent = "Booking successful!";
  message.className = "message success";
  ticket.textContent = `MOVIE TICKET BOOKING\nName: ${booking.name}\nEmail: ${booking.email}\nSeats: ${booking.seats}\nBooking status: Confirmed`;
  console.log("Booking object:", booking);
});
