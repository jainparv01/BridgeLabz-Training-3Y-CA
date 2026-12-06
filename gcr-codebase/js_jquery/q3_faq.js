$(function () {
  // Clicking a question opens or closes only its own answer.
  $(".question").on("click", function () {
    $(this).next(".answer").stop(true, true).slideToggle();
  });

  // Double-clicking any question collapses every answer.
  $(".question").on("dblclick", function () {
    $(".answer").stop(true, true).slideUp();
  });

  // Focus and blur events visually connect each input to its parent question.
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "#fff1b8");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "");
  });
});