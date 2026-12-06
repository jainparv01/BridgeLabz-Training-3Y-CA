$(function () {
  // Choose a greeting from the visitor's local time.
  const hour = new Date().getHours();
  let greeting = "Good Evening";
  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";
  $("#greeting").text(greeting + "!");

  const quotes = [
    "Small steps every day lead to big results.",
    "Your effort today builds your success tomorrow.",
    "Stay curious, keep learning, and keep moving.",
    "Progress matters more than perfection.",
    "Believe in your ability to improve."
  ];
  let quoteIndex = 0;

  $("#changeGreeting").on("click", function () {
    $("#greeting").text(quotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });

  // Toggle the welcome paragraph without removing it from the page.
  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  $("#greeting").on("click", function () {
    alert("You clicked the greeting. Have a wonderful day!");
  });
});