$(function () {
  const $banners = $(".banner");
  let current = 0;

  $("#hide").on("click", function () { $banners.eq(0).hide(); });
  $("#show").on("click", function () { $banners.show(); });
  $("#slideUp").on("click", function () { $banners.eq(0).slideUp(); });
  $("#slideDown").on("click", function () { $banners.eq(0).slideDown(); });
  $("#fadeOut").on("click", function () { $banners.eq(0).fadeOut(); });
  $("#fadeIn").on("click", function () { $banners.eq(0).fadeIn(); });

  // Rotate the visible promotion every five seconds using fade effects.
  $banners.hide().eq(0).show();
  setInterval(function () {
    $banners.eq(current).fadeOut(400, function () {
      current = (current + 1) % $banners.length;
      $banners.eq(current).fadeIn(400);
      $("#rotationStatus").text("Showing offer " + (current + 1) + " of " + $banners.length);
    });
  }, 5000);
});